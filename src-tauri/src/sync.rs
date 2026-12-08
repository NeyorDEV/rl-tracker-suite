//! Synchronisation du MMR de la session depuis Tracker Network.

use crate::session::now_ms;
use crate::{publish, trn_web, Ctx};
use serde_json::{json, Value};
use std::sync::atomic::Ordering;
use std::time::Duration;
use tauri::{AppHandle, Manager};

/// Encode un pseudo pour un segment d'URL : tout ce qui n'est pas une lettre, un chiffre ou
/// `- _ . ~` est écrit en `%XX` (octets UTF-8), sinon `/`, `?`, `%`, `&` cassent l'adresse.
pub(crate) fn encode_path_segment(raw: &str) -> String {
    raw.bytes()
        .map(|b| match b {
            b'A'..=b'Z' | b'a'..=b'z' | b'0'..=b'9' | b'-' | b'_' | b'.' | b'~' => (b as char).to_string(),
            _ => format!("%{b:02X}"),
        })
        .collect()
}

/// Pourquoi une synchronisation du MMR est lancée.
#[derive(Clone, Copy, PartialEq, Eq)]
pub(crate) enum SyncKind {
    /// Clic sur « Synchroniser » : jamais retardée par la pause après un 429.
    Manual,
    /// Lancement du jeu ou changement de compte : réessayée si Tracker Network est occupé.
    Launch,
    /// Fin d'un match : ignorée si une synchronisation vient d'avoir lieu.
    AfterMatch,
}

/// Heure Unix de la dernière synchronisation réussie.
static LAST_SYNC_OK: std::sync::atomic::AtomicI64 = std::sync::atomic::AtomicI64::new(0);
/// Après un match, pas de nouvelle synchronisation si la précédente date de moins de ça.
const AFTER_MATCH_MIN_GAP_SECS: i64 = 45;

/// Synchronisation « au lancement » : si Tracker Network est momentanément indisponible (429,
/// délai dépassé), on réessaie quelques fois au lieu d'abandonner, pour que le MMR affiché finisse
/// toujours par être le vrai (sinon un compte neuf reste sur la valeur de départ de 855).
pub(crate) async fn sync_with_retry(app: AppHandle) {
    const DELAYS_SECS: [u64; 3] = [30, 60, 120];
    let mut attempt = 0;
    loop {
        let err = match perform_tracker_sync(app.clone(), SyncKind::Launch).await {
            Ok(_) => return,
            Err(e) => e,
        };
        let retryable = err.contains("429") || err.contains("Délai");
        match DELAYS_SECS.get(attempt) {
            Some(delay) if retryable => {
                app.state::<Ctx>().core.lock().unwrap().log(&format!(
                    "Synchronisation du MMR impossible pour l'instant, nouvel essai dans {delay} s."
                ));
                tokio::time::sleep(Duration::from_secs(*delay)).await;
                attempt += 1;
            }
            _ => {
                app.state::<Ctx>().core.lock().unwrap().log(&format!("Synchronisation du MMR abandonnée : {err}"));
                return;
            }
        }
    }
}

pub(crate) async fn perform_tracker_sync(app: AppHandle, kind: SyncKind) -> Result<Value, String> {
    let now = now_ms() / 1000;
    if kind == SyncKind::AfterMatch && now - LAST_SYNC_OK.load(Ordering::SeqCst) < AFTER_MATCH_MIN_GAP_SECS {
        return Err("Synchronisation déjà faite il y a moins d'une minute.".into());
    }
    let (platform, username, focus) = {
        let ctx = app.state::<Ctx>();
        let c = ctx.core.lock().unwrap();
        let p = &c.store.data.player;
        let mut user = p.custom_name.trim().to_string();
        if user.is_empty() {
            user = p.primary_id.trim().to_string();
        }
        if user.is_empty() {
            user = p.detected_name.trim().to_string();
        }
        let mut plat = p.platform.trim().to_lowercase();
        if plat.is_empty() {
            plat = "epic".to_string();
        }
        // Tracker Network identifie les comptes Steam par leur identifiant numérique Steam64 (17 chiffres commençant par 7656)
        // ou leur URL personnalisée. Les pseudos d'affichage Steam peuvent contenir des espaces et ne sont pas uniques sur TRN.
        let identifier = if plat == "steam" {
            if p.detected_id.len() == 17 && p.detected_id.starts_with("7656") && p.detected_id.chars().all(|c| c.is_ascii_digit()) {
                p.detected_id.clone()
            } else if p.primary_id.len() == 17 && p.primary_id.starts_with("7656") && p.primary_id.chars().all(|c| c.is_ascii_digit()) {
                p.primary_id.clone()
            } else {
                user
            }
        } else {
            user
        };
        (plat, identifier, c.tracker.session.focused_playlist.clone())
    };

    if username.is_empty() {
        return Err("Veuillez d'abord renseigner votre pseudo dans l'onglet Joueur.".into());
    }

    let encoded_user = encode_path_segment(&username);

    let api_url = format!("https://api.tracker.gg/api/v2/rocket-league/standard/profile/{platform}/{encoded_user}");
    let json = if kind == SyncKind::Manual {
        trn_web::fetch_json_manual(&app, &api_url).await?
    } else {
        trn_web::fetch_json(&app, &api_url).await?
    };
    let Some(segments) = json["data"]["segments"].as_array().cloned() else {
        return Err("Profil Tracker Network inattendu : aucune statistique.".into());
    };
    LAST_SYNC_OK.store(now, Ordering::SeqCst);

    let target_playlist = match focus.as_str() {
        "1v1" => "playlist-10",
        "3v3" => "playlist-13",
        _ => "playlist-11",
    };

    let mut found_segment = None;
    for seg in &segments {
        if seg["attributes"]["playlist"].as_str() == Some(target_playlist) {
            found_segment = Some(seg.clone());
            break;
        }
    }

    if found_segment.is_none() {
        let name_target = match focus.as_str() {
            "1v1" => "Ranked Duel 1v1",
            "3v3" => "Ranked Standard 3v3",
            _ => "Ranked Doubles 2v2",
        };
        for seg in &segments {
            if let Some(name) = seg["metadata"]["name"].as_str() {
                if name.contains(name_target) {
                    found_segment = Some(seg.clone());
                    break;
                }
            }
        }
    }

    let Some(seg) = found_segment else {
        return Err(format!("Aucune statistique classée trouvée pour le mode {focus} sur votre profil."));
    };

    let rating = seg["stats"]["rating"]["value"].as_f64().unwrap_or(0.0);
    let rank_name = seg["stats"]["tier"]["metadata"]["name"].as_str().unwrap_or("Unranked");
    let division_name = seg["stats"]["division"]["metadata"]["name"].as_str().unwrap_or("Division I");

    // Extraction et mise en cache des MMR pour chaque playlist classée disponible sur le profil
    let mode_mappings = [
        ("playlist-10", "Ranked Duel 1v1", "1v1"),
        ("playlist-11", "Ranked Doubles 2v2", "2v2"),
        ("playlist-13", "Ranked Standard 3v3", "3v3"),
        ("playlist-27", "Hoops", "hoops"),
        ("playlist-28", "Rumble", "rumble"),
        ("playlist-29", "Dropshot", "dropshot"),
        ("playlist-30", "Snowday", "snowday"),
        ("playlist-34", "Tournament", "tournaments"),
    ];

    let mut all_ratings = std::collections::BTreeMap::new();
    for s in &segments {
        let seg_attr = s["attributes"]["playlist"].as_str().unwrap_or("");
        let seg_n = s["metadata"]["name"].as_str().unwrap_or("");
        let r = s["stats"]["rating"]["value"].as_f64().unwrap_or(0.0);
        if r > 0.0 {
            for (attr, name_hint, mode) in &mode_mappings {
                if seg_attr == *attr || seg_n.contains(name_hint) {
                    all_ratings.insert(mode.to_string(), r);
                }
            }
        }
    }

    if rating > 0.0 {
        {
            let ctx = app.state::<Ctx>();
            let mut c = ctx.core.lock().unwrap();
            for (m, r) in all_ratings {
                c.tracker.store_rating(&m, r);
            }
            let is_fresh_session = c.tracker.session.games == 0;
            c.tracker.apply_synced_mmr(rating, &focus);
            let start_mmr = if is_fresh_session { rating } else { c.store.data.overlay.starting_mmr };
            c.store.update(json!({ "overlay": { "startingMmr": start_mmr } }));
            c.persist_session();
            c.log(&format!("MMR synchronisé en direct depuis Tracker Network : {:.1} ({} {})", rating, rank_name, division_name));
        }
        publish(&app);
    }

    Ok(json!({
        "success": true,
        "mmr": rating,
        "rank": rank_name,
        "division": division_name,
        "playlist": focus
    }))
}

#[tauri::command]
pub(crate) async fn sync_tracker_mmr(app: AppHandle) -> Result<Value, String> {
    perform_tracker_sync(app, SyncKind::Manual).await
}

# RL Tracker Suite

[English](README.md) | **Français**

<p align="center">
  <img src="ui/icon.png" width="96" height="96" alt="RL Tracker Suite Logo">
</p>

<p align="center">
  <strong>Statistiques de session et radar de lobby avant match pour Rocket League, en une seule appli. Passive, personnalisable, conçue pour l’ère Easy Anti-Cheat.</strong>
</p>

<p align="center">
  <a href="https://github.com/NeyorDEV/rl-tracker-suite/releases/latest">
    <img src="https://img.shields.io/github/v/release/NeyorDEV/rl-tracker-suite?logo=github&color=blue" alt="Latest Release">
  </a>
  <a href="https://github.com/NeyorDEV/rl-tracker-suite/actions/workflows/build.yml">
    <img src="https://github.com/NeyorDEV/rl-tracker-suite/actions/workflows/build.yml/badge.svg" alt="Build Status">
  </a>
  <a href="LICENSE">
    <img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="License: MIT">
  </a>
  <a href="https://tauri.app/">
    <img src="https://img.shields.io/badge/Tauri-v2-24C8D8.svg?logo=tauri&logoColor=white" alt="Tauri 2">
  </a>
  <img src="https://img.shields.io/badge/Easy_Anti--Cheat-100%25_Safe_(No_Injection)-brightgreen.svg" alt="EAC Safe">
  <img src="https://img.shields.io/badge/Platform-Windows-0078D6.svg?logo=windows&logoColor=white" alt="Platform: Windows">
</p>

---

## Deux projets, une seule appli

RL Tracker Suite réunit deux projets qui lisent tous deux la Stats API officielle de Rocket League :

| Projet | Rôle | Dépôt |
|---|---|---|
| **RL Session Stats** | Suivi de session : MMR, victoires / défaites / série, historique, objectifs, HUD en jeu, OBS | [NeyorDEV/rl-session-stats](https://github.com/NeyorDEV/rl-session-stats) |
| **LobbyTracker** | Radar avant match : rangs réels du lobby, détection des smurfs, badges, overlay du lobby | [NeyorDEV/lobbytracker](https://github.com/NeyorDEV/lobbytracker) |

Ils partageaient l'essentiel de leur plomberie (connexion à la Stats API, détection du jeu et du compte, accès à Tracker Network, fenêtres d'overlay, serveur OBS, réglages). La fusion garde donc **une seule** implémentation de chacun. L'appli a deux onglets, **Session Stats** et **LobbyTracker** ; voir [Organisation du projet](#organisation-du-projet) pour le code partagé.

Les deux dépôts d'origine restent disponibles comme historique de chaque projet. Les nouveautés se font ici.

---

## 100 % compatible Easy Anti-Cheat

Depuis l'arrivée d'**Easy Anti-Cheat (EAC)** dans Rocket League, les plugins BakkesMod et les injecteurs mémoire sont bloqués ou risquent un bannissement définitif.

**RL Tracker Suite ne fait AUCUNE injection, AUCUN hook de DLL et AUCUNE lecture mémoire.**
Elle communique uniquement par la **Stats API locale officielle** de Rocket League (`TAGame.MatchStatsExporter_TA`), via un socket TCP sur `127.0.0.1:49123`, et lit le fichier `Launch.log` du jeu en lecture seule. Les overlays sont des fenêtres transparentes séparées : rien n'est dessiné dans le jeu. Vous pouvez jouer en classé normalement avec EAC activé.

> Aucun outil ne peut promettre un risque nul, et Epic ne donne aucune garantie. La conception évite simplement toutes les techniques visées par les anti-triche.

---

## Fonctionnalités

L'appli existe en **anglais** (par défaut) et en **français** : utilisez le sélecteur en haut à droite des paramètres. Il s'applique aux paramètres, aux overlays, aux pages OBS et au menu de l'icône, sans redémarrage. L'installateur et le journal sont en français.

### Onglet 1 - Session Stats

* **Plusieurs styles de HUD** : carte horizontale, colonne, carte verticale et ligne simple, avec badges de rang en haute résolution, MMR, écart du match et compteurs victoires / défaites / série.
* **MMR et synchronisation en direct** :
  * Synchronisation automatique du MMR via Rocket League Tracker Network (fenêtre invisible, aucune saisie).
  * Paliers officiels exacts en 1v1, 2v2 et 3v3, barre de progression de division et MMR exact pour monter.
  * Badges d'écart de MMR (`+11.2` / `-8.9`) et bannières à chaque montée de rang ou de division.
  * Choix du mode affiché (1v1, 2v2, 3v3) avec bascule automatique selon la partie.
  * Synchronisation automatique optionnelle après chaque match terminé.
* **Historique multi-sessions** : navigation jour par jour, courbe de MMR interactive, détail match par match, statistiques par mode et cartes de résumé (bilan, MMR net, winrate, série).
* **Objectif de session** avec barre de progression.
* **Personnalisation poussée** : toutes les couleurs de l'overlay, opacité (20-100 %), taille (60-200 %), grille de 6 positions avec marges ou glisser-déposer libre, choix des statistiques par catégorie.
* **Surveillance du jeu et démarrage automatique** : l'overlay se met en veille quand Rocket League est fermé ou en arrière-plan, démarrage silencieux dans la zone de notification, remise à zéro optionnelle à la fermeture.
* **Multi-comptes** : le compte est détecté à chaque lancement du jeu (Epic ou Steam) et chacun garde sa session.

### Onglet 2 - LobbyTracker

* **Analyse du lobby en direct** : chaque joueur du match est recherché sur Tracker Network (adversaires d'abord). Seuls les rangs utiles sont affichés : celui du mode joué (2v2 dans un 2v2), plus le rang 1v1 d'un spécialiste du 1v1, le meilleur rang d'un smurf, et les rangs actuel et maximum d'un ancien haut niveau. Les profils sont mis en cache dans SQLite (24 h par défaut) pour que les joueurs connus apparaissent immédiatement.
* **Joueurs déjà croisés** : chaque match terminé est mémorisé localement (`encounters.json`, sans réseau). Quand un joueur déjà rencontré revient dans un lobby, l'overlay ajoute « Déjà croisé · contre lui 2V-1D · avec lui 1V-0D · il y a 3 j ». Les matchs abandonnés ne comptent pas.
* **Badges, tous désactivables** (un badge désactivé n'est ni calculé ni envoyé à l'overlay) :

  | Badge | Règle par défaut |
  |---|---|
  | **Potentiel smurf** | moins de 250 victoires au total et rang Champion 2 au minimum (seuils réglables), ou compte jeune qui monte vite (au moins 15 matchs classés récents, 70 % de victoires et +150 MMR), avec un *Smurf Index* de 0 à 100 |
  | **Joueur 1v1** | rang 1v1 au moins 2 tiers au-dessus de la médiane 2v2 / 3v3 du lobby (10 duels ou plus) |
  | **Gardien** | au moins 1,6 arrêt par match et au moins 2,5 fois plus d'arrêts que de buts |
  | **Lose streak : N** | 3 défaites consécutives ou plus, avec leur nombre |
  | **Ancien haut rang** | maximum au moins Champion 2 et rang actuel au moins 2 tiers en dessous |
  | *Adversaires uniquement* | masque les coéquipiers |

* **Son propre overlay** : quatre dispositions (cartes horizontales, colonne, cartes verticales, ligne), position ou glisser libre, marges, taille (50-200 %), opacité, 11 couleurs réglables, aperçu en direct.
* **Masquage automatique** : jamais, **à la fin du décompte 3-2-1** (événement `RoundStarted` de la Stats API) ou après un délai.
* **Raccourci** : <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>L</kbd> (aussi dans le menu de l'icône).
* **OBS** : le même overlay en source navigateur, avec la même disposition, les mêmes couleurs et la même échelle.

---

## Téléchargement et démarrage rapide

Les binaires Windows sont publiés sur la page **[Dernière version](https://github.com/NeyorDEV/rl-tracker-suite/releases/latest)** :

* **RL Tracker Suite (portable).exe** : exécutable autonome, sans installation.
* **RL Tracker Suite Setup (.exe)** : installateur classique avec raccourcis bureau et menu Démarrer.

> *Windows SmartScreen peut avertir au premier lancement d'un binaire open source non signé. Cliquez sur **Informations complémentaires** -> **Exécuter quand même**.*

1. **Fermez Rocket League** avant d'activer l'API *(le jeu écrase ses fichiers de configuration en quittant)*.
2. **Lancez RL Tracker Suite**. Dans l'onglet **Session Stats**, section **Stats API de Rocket League**, cliquez sur **Activer la Stats API**. L'appli trouve votre installation Epic Games ou Steam et règle `PacketSendRate` dans `DefaultStatsAPI.ini` (une sauvegarde `.bak` est conservée). La Stats API sert aux deux onglets.
3. **Compte** : il est détecté automatiquement au démarrage du jeu. Vous pouvez aussi saisir votre pseudo et choisir un mode dans **Joueur & Compte**, puis synchroniser votre MMR.
4. **Dans Rocket League**, réglez **Options -> Vidéo -> Mode d'affichage : Fenêtré sans bordure** pour que les overlays transparents s'affichent par-dessus le jeu.
5. **Jouez.** Les statistiques se mettent à jour après chaque match ; l'overlay du lobby apparaît quand les joueurs arrivent.

> **Astuce** : appuyez sur <kbd>Win</kbd> + <kbd>R</kbd>, tapez `shell:startup` et collez un raccourci vers le `.exe` portable. L'appli démarre en silence dans la zone de notification (~0 % de CPU), toujours prête.

### Depuis les anciennes applis

Au premier lancement, si le nouveau dossier de données est vide, les réglages, l'historique et les sessions de l'ancienne appli RL Session Stats (`%APPDATA%\fr.rlsessionstats.app`) sont importés automatiquement. L'ancienne appli n'est pas modifiée. LobbyTracker avait son propre fichier de réglages et repart avec les valeurs par défaut.

---

## Commandes et raccourcis

* <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>O</kbd> : afficher / masquer l'overlay de session.
* <kbd>Ctrl</kbd> + <kbd>Maj</kbd> + <kbd>L</kbd> : afficher / masquer l'overlay du lobby.
* **Icône près de l'horloge** : ouvrir les paramètres, afficher ou masquer un overlay, réinitialiser la session, quitter.

---

## Configuration OBS Studio / Streamlabs

* **Overlay de session** : source Navigateur, URL `http://localhost:5177/overlay`, largeur `750`, hauteur `180`.
* **Overlay du lobby** : source Navigateur, URL `http://localhost:5177/lobby` (même port).
* **Fichiers texte** (session) : cliquez sur **Ouvrir le dossier** dans les paramètres pour obtenir `mmr.txt`, `mmr_change.txt`, `rank_full.txt`, `wins.txt`, `losses.txt`, `streak.txt`, `winrate.txt`, etc.

Le port se change dans la section OBS de l'onglet Session Stats.

---

## Organisation du projet

```
src-tauri/            l'application Tauri : Session Stats + le raccord LobbyTracker (lobby.rs, trn_web.rs)
crates/
  tracker-core        types partagés, réglages LobbyTracker
  tracker-parser      événements Stats API -> joueurs / coup d'envoi
  tracker-cache       cache SQLite des profils Tracker Network
  tracker-heuristics  Smurf Index et badges
  tracker-scraper     lecture de Tracker Network, file à priorité, repli par jeton API
  tracker-engine      état du lobby, liaison entre les crates
ui/                   settings.html (onglets) + settings.js (Session Stats) + lt.js (LobbyTracker)
                      overlay.html (session) / lobby-overlay.html (lobby, en jeu et OBS)
                      i18n.js (français / anglais)
```

Ce que les deux onglets partagent au lieu de dupliquer :

| Besoin | Code partagé |
|---|---|
| Connexion à la Stats API et décodage du flux JSON | `stats_client.rs` (les événements vont aussi au moteur du lobby) |
| Activation de la Stats API, détection Epic / Steam et du lancement | `rl_config.rs` et la section « Stats API » |
| Détection du compte à chaque lancement | la surveillance du jeu dans `main.rs` |
| Accès à Tracker Network par WebView2 masquée (Cloudflare) | `trn_web.rs`, utilisé par la synchro MMR et par le lobby |
| Serveur OBS local | `web_server.rs` (deux canaux d'événements) |
| Fichier de réglages | `settings.rs` (LobbyTracker est dans la section `lobbytracker`) |
| Placement et déplacement des overlays | `show_overlay_window`, `overlay_origin`, `drag_window_by` dans `main.rs` |
| Composants de la page de réglages | les mêmes classes CSS (cartes de thème, grille d'écran, curseurs, couleurs) |

**Contournement Cloudflare** : Tracker Network répond 403 aux clients HTTP nus. Les profils sont donc lus depuis une fenêtre WebView2 masquée, comme par un vrai navigateur. Un jeton officiel de l'API TRN peut servir de repli. L'usage des données de Tracker Network reste soumis à leurs conditions d'utilisation.

---

## Limites connues

* Le lobby a besoin de la Stats API (`PacketSendRate` supérieur à 0). Sans elle, l'onglet Session Stats n'a rien à compter et LobbyTracker n'affiche aucun joueur.
* Les comptes Epic, Xbox et PSN sont recherchés **par pseudo** : un joueur dont le pseudo n'est pas encore connu reste en « chargement ». Les comptes Steam sont recherchés par identifiant.
* Tracker Network ne donne ni l'âge du compte ni les démolitions : aucun des deux n'est utilisé.
* Tracker Network bloque les clients trop bavards (HTTP 429). L'appli ne l'appelle qu'au besoin : au démarrage du jeu (votre MMR), une fois par joueur d'un lobby (puis cache de 24 h), au clic sur **Synchroniser** et après chaque match terminé si la synchronisation automatique est activée. Les recherches se font une par une, les noms anonymes (« Player 3 ») sont ignorés, et après un 429 les recherches automatiques attendent (30 s, puis 1, 2, 4, 5 min si cela continue). Le bouton réessaie toujours tout de suite.
* Le format de Tracker Network est lu de façon tolérante, mais rien ne garantit sa stabilité.
* L'événement `RoundStarted` suit la documentation de la Stats API ; il a été testé avec une Stats API simulée, pas encore sur un vrai match complet.

---

## Compiler depuis les sources

Prérequis : [Node.js](https://nodejs.org/) (v18+), [Rust](https://rustup.rs/) (stable), Build Tools C++ de Windows.

```powershell
git clone https://github.com/NeyorDEV/rl-tracker-suite.git
cd rl-tracker-suite

npm install                  # CLI Tauri
cargo test --workspace       # application + crates LobbyTracker
npx @tauri-apps/cli dev      # mode développement
npm run build                # version finale, .exe copiés dans build-output/
```

---

## Confidentialité

RL Tracker Suite respecte votre vie privée : aucune télémétrie, aucune collecte, tout reste sur votre machine. Les joueurs de votre lobby sont recherchés sur Tracker Network depuis une fenêtre masquée. Voir [PRIVACY.fr.md](PRIVACY.fr.md).

---

## Licence et crédits

Publié sous [licence MIT](LICENSE).

Construit à partir de [RL Session Stats](https://github.com/NeyorDEV/rl-session-stats) et [LobbyTracker](https://github.com/NeyorDEV/lobbytracker) par [NeyorDEV](https://github.com/NeyorDEV).

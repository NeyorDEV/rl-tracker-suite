// Français / anglais pour toutes les pages. Les textes sont écrits en français dans le code ;
// en anglais, ils sont remplacés à l'affichage (y compris les messages venant du programme).
(function () {
  // Texte entier (espaces normalisés) -> anglais.
  const EXACT = {
    // Fenêtre des paramètres
    "Sections de l'application": 'Application sections',
    'En attente de Rocket League': 'Waiting for Rocket League',
    'La Stats API de Rocket League est désactivée : aucune partie ne sera comptée.': 'The Rocket League Stats API is disabled: no match will be counted.',
    "L'activer": 'Enable it',
    'streak en cours': 'current streak',
    'victoires': 'wins',
    'défaites': 'losses',
    'Dernières parties': 'Recent matches',
    'Réinitialiser la session': 'Reset session',
    'Mise à jour disponible :': 'Update available:',
    'Télécharger la mise à jour': 'Download update',
    "Masquer l'alerte": 'Hide this alert',
    'Plus tard': 'Later',
    'Téléchargement…': 'Downloading…',
    'Installation…': 'Installing…',
    'Overlay en jeu': 'In-game overlay',
    'Affichage transparent par-dessus Rocket League en temps réel (EAC compliant, zero injection).': 'Real-time transparent display on top of Rocket League (EAC compliant, zero injection).',
    'Affichage & Thème': 'Display & Theme',
    'Raccourci :': 'Shortcut:',
    'Maj': 'Shift',
    "Activer l'overlay par-dessus Rocket League": 'Show the overlay on top of Rocket League',
    'Le jeu doit être configuré en mode « Fenêtré sans bordure » (Borderless).': 'The game must run in "Borderless" window mode.',
    'Afficher uniquement quand Rocket League est au premier plan (masquage automatique au Alt-Tab)': 'Show only when Rocket League is in the foreground (hides on Alt-Tab)',
    'Prévisualisation en direct': 'Live preview',
    "Affichez temporairement l'overlay sur votre écran pour régler la position, la taille et le thème sans devoir lancer le jeu.": 'Temporarily show the overlay on your screen to set position, size and theme without starting the game.',
    "Prévisualiser l'overlay": 'Preview overlay',
    "Arrêter l'aperçu": 'Stop preview',
    'Arrêter la prévisualisation': 'Stop preview',
    "Thème visuel de l'overlay": 'Overlay theme',
    'Carte Horizontale': 'Horizontal Card',
    'Carte horizontale': 'Horizontal card',
    'Disposition horizontale avec bandeau translucide': 'Horizontal layout with a translucent banner',
    'Colonne': 'Column',
    'Cellules modulaires avec séparateurs fins': 'Modular cells with thin separators',
    'Carte Verticale': 'Vertical Card',
    'Carte verticale': 'Vertical card',
    'Widget vertical compact haute densité': 'Compact high-density vertical widget',
    'Ligne': 'Line',
    'Texte discret avec ombre portée sans cadre': 'Discreet text with a drop shadow, no frame',
    'Position & Dimensions': 'Position & Size',
    "Emplacement sur l'écran": 'Screen position',
    'En haut à gauche': 'Top left',
    'En haut au centre': 'Top center',
    'En haut à droite': 'Top right',
    'En bas à gauche': 'Bottom left',
    'En bas au centre': 'Bottom center',
    'En bas à droite': 'Bottom right',
    'Position libre (glisser-déposer)': 'Free position (drag and drop)',
    'Marge X': 'Margin X',
    'Marge Y': 'Margin Y',
    'Taille (Échelle)': 'Size (scale)',
    'Opacité du fond': 'Background opacity',
    'Couleurs personnalisées': 'Custom colors',
    'Réinitialiser les couleurs': 'Reset colors',
    "Fond de l'overlay": 'Overlay background',
    'Texte principal': 'Main text',
    'Texte secondaire': 'Secondary text',
    'Victoire / MMR positif': 'Win / MMR gain',
    'Défaite / MMR négatif': 'Loss / MMR drop',
    'Accentuation (Tag / Bordures)': 'Accent (tag / borders)',
    'Série & Objectif MMR': 'Streak & MMR goal',
    'Statistiques affichées': 'Displayed stats',
    'Tout afficher': 'Show all',
    'Par défaut': 'Default',
    'Tout masquer': 'Hide all',
    'Objectif de Session': 'Session goal',
    'MMR cible souhaité': 'Target MMR',
    "Afficher la jauge d'objectif dorée sur l'overlay": 'Show the golden goal bar on the overlay',
    'ATTEINT !': 'REACHED!',
    'Parties comptées & Démarrage': 'Counted matches & Startup',
    'Toutes': 'All',
    'Ranked uniquement': 'Ranked only',
    'Au choix': 'Custom',
    'Basculer automatiquement de mode selon la playlist jouée (1v1, 2v2, 3v3…)': 'Switch mode automatically to the playlist being played (1v1, 2v2, 3v3…)',
    "Ignorer les parties hors ligne (entraînement, parties contre l'IA)": 'Ignore offline matches (training, matches against bots)',
    'Compter une partie quittée avant la fin comme une défaite': 'Count a match left before the end as a loss',
    "Repartir de zéro à chaque lancement de l'application": 'Start from zero every time the app starts',
    "Remettre la session à zéro à la fermeture de l'application": 'Reset the session when the app closes',
    'Démarrer automatiquement avec Windows (en veille silencieuse dans le systray)': 'Start with Windows (silently in the system tray)',
    'Stats API de Rocket League': 'Rocket League Stats API',
    'Détection automatique (style BakkesMod)': 'Automatic detection (BakkesMod style)',
    'En attente du lancement de Rocket League…': 'Waiting for Rocket League to start…',
    'Auto-adaptatif': 'Auto-adaptive',
    "L'overlay détecte automatiquement d'où Rocket League est lancé (Steam ou Epic Games) et applique les réglages correspondants en direct.": 'The overlay detects where Rocket League is launched from (Steam or Epic Games) and applies the matching settings.',
    'Recherche…': 'Searching…',
    'Dossier personnalisé sélectionné :': 'Custom folder selected:',
    'Rafraîchir la détection': 'Detect again',
    'Choisir un autre dossier…': 'Choose another folder…',
    "Fréquence d'envoi": 'Send rate',
    '10 / s (recommandé)': '10 / s (recommended)',
    'Pour des stats de session, 10 suffit : les fins de match sont transmises instantanément quoi qu\'il arrive.': 'For session stats, 10 is enough: match ends are sent instantly anyway.',
    'Activer la Stats API (Epic & Steam)': 'Enable the Stats API (Epic & Steam)',
    'Activer la Stats API': 'Enable the Stats API',
    'Réappliquer le réglage': 'Apply the setting again',
    'Joueur & Compte': 'Player & Account',
    'Détection automatique du profil': 'Automatic profile detection',
    "Votre pseudo et plateforme s'adaptent automatiquement au lancement de Rocket League.": 'Your name and platform update automatically when Rocket League starts.',
    'Synchronisé automatiquement avec le client Rocket League.': 'Automatically synced with the Rocket League client.',
    'Détecter maintenant': 'Detect now',
    'Détection…': 'Detecting…',
    'Mode affiché par défaut (au menu)': 'Default mode (in menus)',
    'BASCULE AUTOMATIQUE ACTIVE EN MATCH': 'AUTO SWITCH ACTIVE IN MATCH',
    "Affiché sur l'overlay hors match. Dès qu'un match classé démarre, l'overlay s'adapte automatiquement au mode joué (1v1, 2v2, 3v3...).": 'Shown on the overlay outside matches. When a ranked match starts, the overlay switches to the mode being played (1v1, 2v2, 3v3...).',
    'Pseudo en jeu': 'In-game name',
    'Détecté automatiquement ou saisissez votre pseudo...': 'Detected automatically, or type your name...',
    'Plateforme': 'Platform',
    'Détection auto': 'Auto detect',
    'Ouvrir mon profil Tracker': 'Open my Tracker profile',
    'Synchroniser le vrai MMR en direct': 'Sync real MMR now',
    'Synchroniser automatiquement le vrai MMR après chaque match terminé': 'Sync real MMR automatically after each finished match',
    'Votre Joueur': 'Your player',
    'Joueur Rocket League': 'Rocket League player',
    'Division max': 'Max division',
    'Historique Multi-Sessions': 'Session history',
    'Consultez vos sessions passées jour par jour et l\'évolution de votre MMR.': 'Browse past sessions day by day and see how your MMR evolved.',
    'Tous les comptes': 'All accounts',
    'Session en cours': 'Current session',
    'Supprimer': 'Delete',
    "Supprimer cette session de l'historique": 'Delete this session from history',
    'BILAN DU JOUR': 'RECORD',
    'MEILLEURE SÉRIE': 'BEST STREAK',
    "COURBE D'ÉVOLUTION DU MMR": 'MMR CURVE',
    "COURBE D'ÉVOLUTION DU MMR (SESSION EN COURS)": 'MMR CURVE (CURRENT SESSION)',
    'Matchs de la session': 'Session matches',
    'Tous les modes': 'All modes',
    "Jouez quelques parties pour afficher la courbe d'évolution du MMR": 'Play a few matches to see the MMR curve',
    "Aucun match joué dans cette session pour l'instant.": 'No match played in this session yet.',
    'VICTOIRE': 'WIN',
    'DÉFAITE': 'LOSS',
    'ABANDON': 'LEFT',
    'Source navigateur': 'Browser source',
    'Copier': 'Copy',
    'Ajoute une source « Navigateur » avec cette adresse (largeur 700, hauteur 150). Elle suit les stats affichées ci-dessus.': 'Add a "Browser" source with this address (width 700, height 150). It follows the stats selected above.',
    'Fichiers texte': 'Text files',
    'Comme RocketStats : un fichier par stat (wins.txt, losses.txt, streak.txt…), à utiliser en source « Texte ».': 'Like RocketStats: one file per stat (wins.txt, losses.txt, streak.txt…), to use as a "Text" source.',
    'Ouvrir le dossier': 'Open folder',
    'Port local': 'Local port',
    "À ne changer qu'en cas de conflit. Pris en compte au prochain lancement.": 'Change only if there is a conflict. Applies at the next start.',
    "Fermer cette fenêtre laisse l'overlay actif. L'icône près de l'horloge permet de la rouvrir.": 'Closing this window keeps the overlay running. Reopen it from the tray icon.',
    'Vérifier les mises à jour': 'Check for updates',
    "Quitter l'application": 'Quit app',
    'Vérification en cours...': 'Checking...',
    'Impossible de vérifier (hors ligne)': 'Cannot check (offline)',
    'Une nouvelle mise à jour est disponible sur GitHub.': 'A new update is available on GitHub.',
    'Enregistré': 'Saved',
    'Copié': 'Copied',
    'Couleurs réinitialisées': 'Colors reset',
    'Session remise à zéro': 'Session reset',
    'Démarrage Windows mis à jour': 'Windows startup updated',
    "Session supprimée de l'historique": 'Session deleted from history',
    'Cliquer à nouveau pour confirmer': 'Click again to confirm',
    'Match en cours': 'Match in progress',
    'Connecté à Rocket League': 'Connected to Rocket League',
    'Parties': 'Matches',
    'MMR session': 'Session MMR',
    'Buts': 'Goals',
    'Passes décisives': 'Assists',
    'Passes': 'Assists',
    'Arrêts': 'Saves',
    'Tirs': 'Shots',
    'Démolitions': 'Demolitions',
    'Démos': 'Demos',
    'Morts': 'Deaths',
    'Morts subies': 'Times demolished',
    'Meilleure streak': 'Best streak',
    'Pire série': 'Worst streak',
    'Rang & MMR': 'Rank & MMR',
    'Rang & Division': 'Rank & Division',
    'Rang': 'Rank',
    'MMR Actuel': 'Current MMR',
    'MMR (Dernier match)': 'MMR (last match)',
    'Mode de jeu': 'Game mode',
    'Bilan de Session': 'Session record',
    'Victoires': 'Wins',
    'Défaites': 'Losses',
    'Série (Streak)': 'Streak',
    'Parties jouées': 'Matches played',
    'Meilleure série': 'Best streak',
    'Événements en Match': 'Match events',
    'COMPÉTITIF': 'COMPETITIVE',
    // Stats API et erreurs du programme
    'Dossier de Rocket League introuvable': 'Rocket League folder not found',
    'Désactivée': 'Disabled',
    'Aucun dossier sélectionné': 'No folder selected',
    "Rocket League en cours d'exécution": 'Rocket League is running',
    "L'overlay est connecté et synchronise les données en direct.": 'The overlay is connected and syncing live.',
    "L'overlay détectera automatiquement si vous lancez Rocket League depuis Epic Games ou Steam.": 'The overlay will detect whether you start Rocket League from Epic Games or Steam.',
    'Non détecté sur cette machine': 'Not detected on this computer',
    'Non détecté': 'Not detected',
    'Prêt': 'Ready',
    "Rocket League n'a pas été trouvé automatiquement. Utilise « Choisir le dossier… ».": 'Rocket League was not found automatically. Use "Choose another folder…".',
    "Rocket League est ouvert : ferme-le avant d'activer la Stats API.": 'Rocket League is open: close it before enabling the Stats API.',
    "Veuillez d'abord saisir votre pseudo dans le champ 'Pseudo en jeu'.": 'Please type your name in the "In-game name" field first.',
    'Connexion à Rocket League Tracker en arrière-plan (analyse en cours, ~3s)...': 'Connecting to Rocket League Tracker in the background (~3s)...',
    'Erreur lors de la synchronisation.': 'Sync failed.',
    'Aucun profil trouvé dans les logs du jeu.': 'No profile found in the game logs.',
    'Aucun profil trouvé dans les fichiers de log (Launch.log). Lancez Rocket League au moins une fois.': 'No profile found in the log files (Launch.log). Start Rocket League at least once.',
    'Ce dossier ne contient pas Rocket League (il faut le dossier qui contient « TAGame »).': 'This folder does not contain Rocket League (pick the folder that contains "TAGame").',
    'Dossier de Rocket League introuvable. Utilise « Détecter » ou « Choisir le dossier ».': 'Rocket League folder not found. Use "Detect again" or "Choose another folder".',
    'Ferme complètement Rocket League, puis réessaie : le jeu écrase ce réglage en quittant.': 'Close Rocket League completely and try again: the game overwrites this setting when it quits.',
    'Stats API activée. Lance Rocket League : le réglage est lu au démarrage du jeu.': 'Stats API enabled. Start Rocket League: the setting is read at game start.',
    "Windows refuse l'écriture dans le dossier du jeu. Quitte l'appli, fais un clic droit dessus > « Exécuter en tant qu'administrateur », puis réessaie.": 'Windows refuses to write to the game folder. Quit the app, right-click it > "Run as administrator", then try again.',
    "Veuillez d'abord renseigner votre pseudo dans l'onglet Joueur.": 'Please set your name in the Player section first.',
    'Profil Tracker Network inattendu : aucune statistique.': 'Unexpected Tracker Network profile: no stats.',
    'Synchronisation déjà faite il y a moins d\'une minute.': 'Already synced less than a minute ago.',
    'Profil introuvable sur Rocket League Tracker': 'Profile not found on Rocket League Tracker',
    'Délai de synchronisation dépassé ou profil inaccessible.': 'Sync timed out or profile unavailable.',
    'Partie privée': 'Private match',
    'Playlist inconnue': 'Unknown playlist',
    // LobbyTracker
    "Rang réel, smurfs, joueurs en lose streak : sachez à qui vous avez affaire pendant le décompte. Les joueurs viennent de la Stats API (réglage dans l'onglet Session Stats).": 'Real rank, smurfs, players on a losing streak: know who you are facing during the countdown. Players come from the Stats API (set up in the Session Stats tab).',
    'Lobby en direct': 'Live lobby',
    'Compte : en attente du jeu': 'Account: waiting for the game',
    'Badges et alertes': 'Badges and alerts',
    'Overlay du lobby': 'Lobby overlay',
    "Afficher l'overlay du lobby par-dessus Rocket League": 'Show the lobby overlay on top of Rocket League',
    "Il apparaît quand les joueurs du lobby arrivent (Stats API), au même titre que l'overlay de session.": 'It appears when lobby players join (Stats API), like the session overlay.',
    'Affiche un lobby fictif 30 secondes ; vous pouvez le déplacer à la souris.': 'Shows a fake lobby for 30 seconds; you can drag it with the mouse.',
    'Disposition': 'Layout',
    'Cartes côte à côte avec bandeau translucide': 'Cards side by side with a translucent banner',
    'Lignes compactes avec séparateurs fins': 'Compact rows with thin separators',
    'Cartes empilées, détail complet par joueur': 'Stacked cards, full detail per player',
    'Bande horizontale discrète, une ligne par lobby': 'Discreet horizontal strip, one line per lobby',
    'Masquage automatique': 'Auto hide',
    'Ne pas masquer': 'Never hide',
    "L'overlay reste affiché tant que le lobby est rempli.": 'The overlay stays while the lobby has players.',
    'À la fin du décompte 3-2-1': 'At the end of the 3-2-1 countdown',
    "Il disparaît au coup d'envoi (Stats API activée).": 'It disappears at kickoff (Stats API enabled).',
    'Après un délai': 'After a delay',
    'Il disparaît après la durée choisie.': 'It disappears after the chosen time.',
    "Durée d'affichage": 'Display time',
    'Fond': 'Background',
    'Texte': 'Text',
    'Adversaire': 'Opponent',
    'Coéquipier': 'Teammate',
    'Équipe inconnue': 'Unknown team',
    'Badge potentiel smurf': 'Possible smurf badge',
    'Badge joueur 1v1': '1v1 player badge',
    'Badge gardien': 'Goalkeeper badge',
    'Badge lose streak': 'Losing streak badge',
    'Badge ancien haut rang': 'Former high rank badge',
    'Potentiel smurf': 'Possible smurf',
    'Joueur 1v1': '1v1 player',
    'Gardien': 'Goalkeeper',
    'Ancien haut rang': 'Former high rank',
    'Compte à peu de victoires à haut rang (Champion 2+), ou récent et en montée rapide.': 'High rank (Champion 2+) with few wins, or a new account climbing fast.',
    'Rang 1v1 anormalement élevé par rapport au lobby.': '1v1 rank unusually high for this lobby.',
    "Beaucoup d'arrêts, peu de buts.": 'Many saves, few goals.',
    'Affiche le nombre de défaites consécutives, à partir de 3.': 'Shows consecutive losses, from 3.',
    'A atteint Champion 2 ou plus, et son rang actuel est au moins 2 tiers en dessous.': 'Reached Champion 2 or higher, and is now at least 2 tiers below.',
    'Afficher uniquement les adversaires': 'Show opponents only',
    'Masque le profilage des coéquipiers.': 'Hides teammate profiling.',
    'Sources et seuils': 'Sources and thresholds',
    'Scraper WebView2 invisible (contourne Cloudflare)': 'Hidden WebView2 scraper (gets past Cloudflare)',
    'Récupère les profils sur Tracker Network, comme la synchronisation du MMR.': 'Fetches profiles from Tracker Network, like the MMR sync.',
    'Jeton API Tracker Network (optionnel, repli)': 'Tracker Network API key (optional, fallback)',
    'optionnel': 'optional',
    'Durée du cache (heures)': 'Cache duration (hours)',
    'Smurf : victoires maximum': 'Smurf: maximum wins',
    "Smurf : rang minimum pour l'alerte": 'Smurf: minimum rank for the alert',
    'Source OBS': 'OBS source',
    "Source navigateur OBS : mêmes disposition, couleurs et échelle que l'overlay en jeu. Le port est celui de la section OBS de l'onglet Session Stats.": 'OBS browser source: same layout, colors and scale as the in-game overlay. The port is the one in the OBS section of the Session Stats tab.',
    "En attente d'un lobby (il se remplit pendant le décompte d'un match).": 'Waiting for a lobby (it fills during the match countdown).',
    'chargement…': 'loading…',
    'indisponible': 'unavailable',
    'profil indisponible': 'profile unavailable',
    'Actuel': 'Current',
    'Pic': 'Peak',
    'Tournoi': 'Tournament',
    'Joueur en chargement': 'Loading player',
  };

  // Morceaux de textes composés (nombres, noms), appliqués dans l'ordre.
  const RULES = [
    [/\(actuelle : /g, '(current: '],
    [/^Mise à jour disponible \(/, 'Update available ('],
    [/^Vous êtes à jour/, 'You are up to date'],
    [/^Téléchargement : /, 'Downloading: '],
    [/^Session commencée le (.+) à /, 'Session started on $1 at '],
    [/^Profil actif : /, 'Active profile: '],
    [/^Joueur actif : /, 'Active player: '],
    [/^Session en cours(.*)\(Aujourd'hui\)/, 'Current session$1(Today)'],
    [/ à (\d{1,2}:\d{2})/, ' at $1'],
    [/^COURBE DE LA SESSION DU /, 'SESSION CURVE OF '],
    [/^Matchs de la session en cours/, 'Current session matches'],
    [/^Matchs enregistrés/, 'Recorded matches'],
    [/^(\d+) match(s?) en (.+?) • Net : /, '$1 match$2 in $3 • Net: '],
    [/^(\d+) match(s?) joué(s?)$/, '$1 match$2 played'],
    [/^(\d+) matchs? • Net : /, (m, n) => `${n} match${n > 1 ? 'es' : ''} • Net: `],
    [/^(\d+) matchs$/, '$1 matches'],
    [/(\d+)V( ?[-–] ?)(\d+)D/g, '$1W$2$3L'],
    [/^Victoire - /, 'Win - '],
    [/^Défaite - /, 'Loss - '],
    [/^Abandon - /, 'Left - '],
    [/^OBJECTIF : /, 'GOAL: '],
    [/MMR restant \((\d+)% accompli\)/, 'MMR to go ($1% done)'],
    [/MMR restant$/, 'MMR to go'],
    [/^([\d.]+) restant$/, '$1 to go'],
    [/% de la division$/, '% of the division'],
    [/MMR pour monter$/, 'MMR to rank up'],
    [/MMR pour la div suivante$/, 'MMR to next division'],
    [/^Activée \((\d+) envois par seconde\)/, 'Enabled ($1 messages per second)'],
    [/^Rocket League actif via Processus$/, 'Rocket League running (process)'],
    [/^Rocket League actif via /, 'Rocket League running via '],
    [/^Emplacement détecté : /, 'Detected location: '],
    [/^Succès : MMR officiel synchronisé : /, 'Success: official MMR synced: '],
    [/^MMR synchronisé : /, 'MMR synced: '],
    [/^Échec : (.*)$/s, (m, e) => `Failed: ${tr(e)}`],
    [/^Impossible de modifier le fichier : /, 'Cannot edit the file: '],
    [/^Impossible d'ouvrir le navigateur en arrière-plan : /, 'Cannot open the background browser: '],
    [/^Aucune statistique classée trouvée pour le mode (.+) sur votre profil\.$/, 'No ranked stats found for $1 on your profile.'],
    [/^Tracker Network limite les requêtes \(erreur 429\) : nouvel essai automatique dans (\d+) s\..*$/, 'Tracker Network is rate limiting (error 429): automatic retry in $1 s. The sync button retries right away.'],
    [/^Le port (\d+) est déjà utilisé\..*$/, 'Port $1 is already in use. Change it in the OBS section, then restart the app.'],
    [/^Serveur local indisponible : /, 'Local server unavailable: '],
    [/^Compte : /, 'Account: '],
    [/^(\d+) secondes$/, '$1 seconds'],
    [/^Lose streak : /, 'Lose streak: '],
    [/^Déjà croisé · /, 'Met before · '],
    [/contre lui /g, 'against '],
    [/avec lui /g, 'with '],
    [/il y a (\d+) (min|h)\b/, '$1 $2 ago'],
    [/il y a (\d+) j\b/, '$1 d ago'],
    [/^Non classé$/, 'Unranked'],
    [/^Argent (\d)$/, 'Silver $1'],
    [/^Or (\d)$/, 'Gold $1'],
    [/^Platine (\d)$/, 'Platinum $1'],
    [/^Diamant (\d)$/, 'Diamond $1'],
  ];

  // Certains libellés sont mis en majuscules par le code.
  const UPPER = Object.fromEntries(Object.entries(EXACT).map(([fr, en]) => [fr.toUpperCase(), en.toUpperCase()]));

  let lang = 'en';

  function tr(text) {
    if (lang === 'fr') return text;
    const norm = text.replace(/\s+/g, ' ').trim();
    if (!norm) return text;
    let out = Object.hasOwn(EXACT, norm) ? EXACT[norm] : Object.hasOwn(UPPER, norm) ? UPPER[norm] : RULES.reduce((s, [re, to]) => s.replace(re, to), norm);
    if (out === norm) return text;
    return text.match(/^\s*/)[0] + out + text.match(/\s*$/)[0];
  }

  if (typeof module !== 'undefined') {
    module.exports = { tr, set: (l) => { lang = l; } };
    return;
  }

  const ATTRS = ['title', 'placeholder', 'aria-label'];
  // Pour chaque nœud : le texte français d'origine et ce qui a été affiché à sa place.
  const seen = new WeakMap();

  function swap(node, key, current, write) {
    let entry = seen.get(node);
    if (!entry) seen.set(node, (entry = {}));
    const known = entry[key];
    const source = known && known.shown === current ? known.source : current;
    const shown = tr(source);
    entry[key] = { source, shown };
    if (shown !== current) write(shown);
  }

  function translate(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      // Les pseudos et les scripts ne sont jamais traduits.
      if (node.parentElement?.closest('script, style, .name, [translate="no"]')) return;
      swap(node, 'text', node.nodeValue, (v) => { node.nodeValue = v; });
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      for (const a of ATTRS) {
        if (node.hasAttribute(a)) swap(node, a, node.getAttribute(a), (v) => node.setAttribute(a, v));
      }
      node.childNodes.forEach(translate);
    }
  }

  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'childList') r.addedNodes.forEach(translate);
      else translate(r.target);
    }
  }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });

  function set(next) {
    const value = next === 'fr' ? 'fr' : 'en';
    const changed = value !== lang;
    lang = value;
    document.documentElement.lang = lang;
    if (changed) translate(document.documentElement);
  }

  const nativeAlert = window.alert.bind(window);
  window.alert = (message) => nativeAlert(tr(String(message)));
  window.I18N = { set, tr, get locale() { return lang === 'fr' ? 'fr-FR' : 'en-GB'; } };

  document.documentElement.lang = lang;
  translate(document.documentElement);
  document.addEventListener('DOMContentLoaded', () => translate(document.documentElement));

  // La langue choisie arrive avec l'état de l'overlay de session, dans l'appli comme dans OBS.
  const apply = (state) => {
    set(state.language);
    document.dispatchEvent(new CustomEvent('language', { detail: lang }));
  };
  const tauri = window.__TAURI__;
  if (tauri) {
    tauri.core.invoke('overlay_state').then(apply);
    tauri.event.listen('overlay', (e) => apply(e.payload));
  } else {
    new EventSource('/events').onmessage = (e) => apply(JSON.parse(e.data));
  }
})();

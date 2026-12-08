# Politique de confidentialité de RL Tracker Suite

[English](PRIVACY.md) | **Français**

**RL Tracker Suite** respecte votre vie privée. Voici comment l'application traite les données :

1. **Aucune collecte de données personnelles** : RL Tracker Suite ne collecte, n'enregistre, ne suit et ne partage aucune information permettant de vous identifier.
2. **Traitement local** : les statistiques de match, le suivi de session et la télémétrie du jeu viennent directement du port TCP local de Rocket League (`127.0.0.1:49123`). Ils sont traités uniquement en mémoire et dans des fichiers de configuration sur votre machine.
3. **Aucune télémétrie tierce** : le logiciel ne contient ni outil d'analyse, ni traqueur publicitaire, ni envoi de rapports de plantage.
4. **Recherches chez des tiers** : avec la synchronisation du MMR (optionnelle), les rangs publics sont récupérés directement chez des fournisseurs publics de statistiques (comme Rocket League Tracker Network), avec l'identifiant de joueur que vous indiquez. Aucune donnée de session ni information système n'est transmise.
5. **Contact** : pour toute question sur la confidentialité ou l'intégrité du code source, ouvrez une issue sur le [dépôt GitHub](https://github.com/NeyorDEV/rl-session-stats) officiel.

## Onglet LobbyTracker

Les joueurs de votre lobby actuel (leur pseudo ou identifiant public de plateforme, tiré de la Stats API locale) sont recherchés sur Tracker Network depuis une fenêtre de navigateur masquée, comme la synchronisation de votre propre MMR. Les résultats sont mis en cache localement dans `lobby_cache.db`. Rien n'est envoyé ailleurs, et rien n'est lu ni écrit dans le processus du jeu.

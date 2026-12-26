# NEON DEFENDER — Prototype v0.9

Jeu de survie roguelite top-down, jouable directement dans un navigateur.

## Lancer le jeu
1. Extraire l'archive ZIP.
2. Ouvrir `index.html` avec Chrome, Edge ou Firefox.
3. Cliquer sur **Lancer une partie**.

Aucun serveur, installation, compte ou connexion Internet n'est nécessaire.

## Commandes
- PC : WASD, ZQSD ou flèches.
- Mobile : maintenir et déplacer le doigt sur le canvas pour utiliser le joystick virtuel.
- Échap : pause.

## Fonctionnalités
- Monde procédural de 6 400 × 6 400 unités, régénéré à chaque nouvelle partie (biomes, rochers, cristaux, ruines et points remarquables). avec caméra fluide qui suit le joueur.
- Déplacement accéléré et arène explorable dans toutes les directions.
- Trois archétypes ennemis : **Flèche** (rapide et fragile), **Robuste** (lent et résistant) et **Tireur** (combat à distance et projectiles).
- Difficulté évolutive en continu : les ennemis gagnent progressivement en PV, vitesse et dégâts, tandis que leur fréquence et leur nombre augmentent avec le temps.
- Attaques automatiques avec projectiles, lames orbitantes, éclairs et nova animés.
- Projectiles ennemis, effets d'impact, traînées, éclairs et explosions.
- Modules bonus à ramasser : soin, surcharge de vitesse, aimant à cristaux, bouclier temporaire et impulsion explosive.
- Cristaux d'expérience, montée de niveau et trois choix d'améliorations.
- Armes : Pulse Orb, Plasma Blades, Chain Lightning, Nova Burst.
- Apparition de boss toutes les deux minutes.
- Partie de 15 minutes, crédits, records et améliorations permanentes sauvegardés dans `localStorage`.
- Interface responsive et effets visuels néon.

- Événements dynamiques : Horde à éliminer et Balise à charger sous pression. Chaque événement réussi fait apparaître un coffre donnant un bonus, un soin et des crédits.

## Architecture
- `index.html` : structure et chargement.
- `src/style.css` : interface.
- `src/data.js` : données d'équilibrage, ennemis et bonus.
- `src/storage.js` : sauvegarde locale.
- `src/entities.js` : création des entités.
- `src/systems.js` : règles et améliorations.
- `src/ui.js` : interface et menus.
- `src/game.js` : boucle de jeu, caméra, rendu et interactions.

## À tester / prochaine étape
Tester le nouvel équilibre sur plusieurs parties : fréquence des Tireurs, puissance des bonus, densité des vagues et difficulté des boss. Les valeurs sont prévues pour être ajustées après retour de jeu.


## Version 0.4 — Arsenal, événements et boss
- Arsenal limité à 5 armes simultanées, Pulse Orb comprise.
- Trois nouvelles armes : Railgun perforant, Drone sentinelle et Mines à impulsion.
- Améliorations spécialisées cumulables par arme ; Chain Lightning peut gagner des cibles supplémentaires ou une portée de rebond.
- Infobulles sur chaque arme dans le HUD : description, niveau et améliorations acquises.
- Événements alternés : Horde garantie en premier, puis Balise, avec objectifs de Horde reliés aux ennemis réellement générés par l'événement.
- Boss toutes les 2 minutes.
- Décors moins lumineux et moins denses pour mieux lire les ennemis et les projectiles.


## Version 0.6 — Faisceau Railgun et contenu permanent
- Railgun retravaillé : faisceau instantané visible partant du joueur, dégâts en ligne et perforation réglable par amélioration.
- Trois armes avancées à débloquer durablement dans le centre de recherche : Railgun, Drone sentinelle et Mines à impulsion.
- Trois apparences permanentes : Crimson, Solaris et Spectre, avec possibilité de les équiper depuis le centre de recherche.
- Les armes verrouillées ne sont plus proposées lors des montées de niveau. Le plafond de cinq armes équipées reste appliqué, Pulse Orb comprise.
- Les sauvegardes existantes de la v0.4 sont conservées et enrichies automatiquement.


## Version 0.6
- Les armes non achetées au centre de recherche peuvent désormais être proposées pendant les montées de niveau.
- Le centre de recherche est séparé en catégories Statistiques, Attaques et Cosmétiques.
- Ajout d'un éditeur intégré pour modifier les valeurs numériques des armes, ennemis et paramètres du monde, avec sauvegarde locale, import et export JSON.
- L'éditeur ajuste les contenus existants ; ajouter un nouveau comportement d'arme ou un nouveau type d'ennemi nécessite encore du code.


## Version 0.7 — Progression et lisibilité
- Suppression complète de l'éditeur intégré, de son écran, de son entrée de menu, de son script et de ses styles.
- Les armes achetables au centre de recherche sont indisponibles en partie tant qu'elles n'ont pas été débloquées. La vérification est aussi faite au moment de l'application du choix de niveau.
- Les armes déverrouillées peuvent apparaître dans les choix de niveau ; tant qu'un emplacement d'arsenal est libre, une nouvelle arme déverrouillée est régulièrement proposée.
- Les choix sont étiquetés explicitement « NOUVELLE ARME » ou « AMÉLIORATION ».
- Infobulles d'armes enrichies : dégâts estimés, cadence/recharge, portée, projectiles, cibles, rayon, perforation et améliorations spécialisées selon l'arme.
- Bannière Horde/Balise déplacée en bas de l'écran pour ne plus recouvrir le panneau central du niveau.
- Le plafond de cinq armes équipées, arme de départ comprise, est conservé.


## Version 0.8 — arsenal et cosmétiques

- Refonte des cartes de montée de niveau : type de choix clairement séparé du nom et de la description, avec une hiérarchie visuelle plus lisible sur ordinateur et mobile.
- Le bonus **Aimant** attire désormais tous les cristaux d'expérience du monde, quelle que soit leur distance.
- Trois nouvelles armes déblocables au centre de recherche : **Cryo-Sphère** (onde de ralentissement), **Missiles Faucheurs** (projectiles à tête chercheuse) et **Prisme Photonique** (rayon traversant avec brûlure). Chacune dispose de ses propres effets visuels et améliorations spécialisées.
- Quatre nouvelles apparences : **Émeraude**, **Arctique**, **Inferno** et **Aurore**, avec silhouettes distinctes en jeu.
- La limite de cinq armes équipées et le déblocage permanent restent appliqués.


## Version 0.9 — Clarification de l’aimant et du ramassage

- **Aimant (bonus temporaire)** : attire tous les cristaux d’expérience présents sur la carte, sans limite de distance, pendant sa durée d’activation.
- **Collecteur de proximité (amélioration en partie et recherche permanente)** : augmente uniquement le rayon de ramassage automatique autour du joueur. Il n’attire pas les cristaux éloignés et ne déclenche jamais l’effet global de l’Aimant.
- Les descriptions du centre de recherche et des choix de montée de niveau distinguent désormais explicitement ces deux effets.


## Version 1.0
- Sons synthétisés (bouton ou touche M pour couper).
- Surcharge de vitesse : joueur et ennemis changent de couleur.
- Premier niveau plus rapide et message d’aide au départ.
- Début / pause du jeu signalés au SDK CrazyGames.
- Ancien éditeur supprimé.


## Version 1.1
- Musique de fond synthétisée pendant la partie (bouton SON / touche M).
- Français et anglais, choix de la langue sur le menu (textes dans src/i18n.js).


## Version 1.2
- Trois améliorations permanentes de balise : taille de zone, vitesse de chargement, déchargement ralenti.


## Version 1.3
- Le son de tir ne se déclenche plus quand aucun ennemi n’est à portée.


## Version 1.4
- Correction du plantage du drone sentinelle.


## Version 1.5
- Une couleur par attaque, reprise sur ses améliorations.
- Plus de cercle pendant la horde.


## Version 1.6
- Dash (Espace, Maj ou bouton).
- Skins en forme de vaisseaux.
- Rendu des projectiles allégé.
- Volumes séparés : musique, tirs, effets.


## Version 1.7
- Nouveaux skins « Gardien » : noyau et croissants-boucliers.


## Version 1.8
- Skins plus futuristes ; aperçus en boutique nets, plus petits et orientés vers le haut.


## Version 1.9
- Armes et améliorations limitées au niveau 5.
- Choix GOLD (3 variantes) quand une arme atteint le niveau 5.


## Version 2.0
- Décor « cité cybernétique » et nouvelles silhouettes d’ennemis.


## Version 2.1
- Plus de limite de temps.
- 4 boss en rotation (2 min 30, puis toutes les 3 min 30).
- 8 objets passifs (5 par partie), onglet OBJETS en boutique.
- Effets réduits automatiquement en cas de ralentissement.


## Version 2.2
- Fluidité : sol et ennemis pré-dessinés, halos réduits, résolution de rendu à 1x.


## Version 2.3
- Correction des ralentissements pendant la surcharge.


## Version 2.4
- Niveau maximum 10 (armes, améliorations, objets, améliorations permanentes).
- Objets proposés dès le début.


## Version 2.5
- Bouclier : plus d’effets de blessure, ennemis repoussés.
- Prisme : rayon réfracté en trois. Railgun : s’arrête au dernier ennemi touché.
- 3 relances par partie sur le choix d’amélioration.


## Version 2.6
- 12 succès avec récompenses en crédits et tutoriel à la première partie.


## Version 2.7
- Décor plus net. Nouveau rayon photonique.
- 4 armes, 5 objets, 4 améliorations permanentes.
- Wiki sur le menu.


## Version 2.8
- Menus habillés et fond animé simulant une partie.


## Version 2.9
- Le fond animé des menus tourne en continu.
- Écrans Succès et Wiki refaits.

window.I18n=(()=>{
  let lang;try{lang=localStorage.getItem("neon-lang");}catch{}
  lang=lang||((navigator.language||"").startsWith("fr")?"fr":"en");
  const D=`PROTOCOLE DE SURVIE // SECTEUR 07|SURVIVAL PROTOCOL // SECTOR 07
La dernière ligne de défense commence ici.|The last line of defence starts here.
CRÉDITS|CREDITS
MEILLEUR TEMPS|BEST TIME
RECORD ÉLIMINATIONS|MOST KILLS
LANCER UNE PARTIE|START GAME
AMÉLIORATIONS PERMANENTES|PERMANENT UPGRADES
COMMANDES|CONTROLS
WASD / ZQSD / FLÈCHES • Attaque automatique • Pause : Échap|WASD / ZQSD / ARROWS • Auto attack • Pause: Esc
SURVIE|SURVIVAL
NIVEAU|LEVEL
Niveau|Level
Niv.|Lv.
ÉLIMINATIONS|KILLS
VIE|HP
EXP|XP
MENACE DÉTECTÉE|THREAT DETECTED
ÉVOLUTION DU COMBATTANT|FIGHTER EVOLUTION
NIVEAU SUPÉRIEUR|LEVEL UP
Choisissez une amélioration pour continuer.|Choose an upgrade to continue.
SYSTÈME SUSPENDU|SYSTEM SUSPENDED
REPRENDRE|RESUME
ABANDONNER LA PARTIE|QUIT RUN
RAPPORT DE MISSION|MISSION REPORT
MISSION TERMINÉE|MISSION COMPLETE
TEMPS SURVÉCU|TIME SURVIVED
NIVEAU ATTEINT|LEVEL REACHED
CRÉDITS GAGNÉS|CREDITS EARNED
RETOURNER AU MENU|BACK TO MENU
CENTRE DE RECHERCHE|RESEARCH CENTRE
ARSENAL & RECHERCHE|ARSENAL & RESEARCH
Améliorez votre pilote, débloquez des armes et équipez des apparences permanentes.|Upgrade your pilot, unlock weapons and equip permanent skins.
STATISTIQUES|STATS
ATTAQUES|ATTACKS
COSMÉTIQUES|COSMETICS
RETOUR|BACK
MANUEL DU COMBATTANT|FIGHTER MANUAL
PC :|PC:
WASD, ZQSD ou flèches pour se déplacer.|WASD, ZQSD or arrows to move.
Mobile :|Mobile:
joystick virtuel en maintenant le doigt dans la zone gauche.|virtual joystick: hold your finger on the left side.
Les armes ciblent automatiquement les ennemis proches. Ramassez les cristaux et les modules bonus.|Weapons target nearby enemies automatically. Collect crystals and bonus modules.
La zone de combat est vaste : la caméra suit automatiquement vos déplacements.|The arena is huge: the camera follows you.
À chaque niveau, choisissez une amélioration parmi trois propositions.|At each level, pick one of three upgrades.
Maintenez et déplacez votre doigt à gauche pour bouger|Hold and drag on the left to move
SON : NON (M)|SOUND: OFF (M)
SON : OUI (M)|SOUND: ON (M)
SECTEUR SÉCURISÉ|SECTOR SECURED
SIGNAL PERDU|SIGNAL LOST
STATISTIQUES PERMANENTES|PERMANENT STATS
ARMES À DÉBLOQUER|UNLOCKABLE WEAPONS
APPARENCES|SKINS
MAXIMUM|MAXED
Acheter|Buy
crédits|credits
ÉQUIPÉ|EQUIPPED
ÉQUIPER|EQUIP
DÉBLOQUÉ|UNLOCKED
Débloquer|Unlock
Rang|Rank
rang|rank
NOUVELLE ARME|NEW WEAPON
AMÉLIORATION|UPGRADE
Ajout à votre arsenal|Added to your arsenal
Amélioration spécialisée|Specialised upgrade
Amélioration permanente|Permanent upgrade
ÉVOLUTION|EVOLUTION
AIMANT|MAGNET
BOUCLIER|SHIELD
Dégâts :|Damage:
par contact|per contact
par impact|per hit
Recharge :|Cooldown:
attaque/s|attacks/s
Rayon orbital :|Orbit radius:
Portée :|Range:
Rayon d'explosion :|Blast radius:
Projectiles par salve :|Projectiles per volley:
Lames orbitales :|Orbiting blades:
Dégâts de contact continus|Continuous contact damage
Cibles par chaîne :|Targets per chain:
Portée des rebonds :|Bounce range:
Ennemis traversés :|Enemies pierced:
Drones actifs :|Active drones:
Vitesse projectile :|Projectile speed:
Mines par déploiement :|Mines per drop:
Rayon cryogénique :|Cryo radius:
Ralentissement :|Slow:
Durée :|Duration:
Missiles par salve :|Missiles per volley:
Vitesse :|Speed:
Guidage automatique|Auto guidance
Brûlure :|Burn:
Puissance|Power
Recharge|Cooldown
Portée / rayon|Range / radius
Cibles|Targets
Unités|Units
Perforation|Piercing
Rayon|Radius
Améliorations spécialisées :|Specialised upgrades:
Aucune|None
Les statistiques incluent les bonus permanents et les rangs de l'arme.|Stats include permanent bonuses and weapon ranks.
Projectile énergétique ciblant l'ennemi le plus proche.|Energy projectile aimed at the closest enemy.
Des lames orbitent autour du combattant et blessent au contact.|Orbiting blades damage on contact.
Un éclair rebondit de cible en cible.|Lightning jumps from target to target.
Une onde de choc repousse les ennemis proches.|A shockwave pushes back nearby enemies.
Un tir perforant traverse plusieurs ennemis en ligne droite.|A piercing shot goes through several enemies.
Drone sentinelle|Sentry Drone
Un drone orbital tire automatiquement sur les menaces proches.|An orbiting drone shoots nearby threats.
Mines à impulsion|Pulse Mines
Dépose des mines qui explosent au contact des ennemis.|Drops mines that explode on contact.
Cryo-Sphère|Cryo Sphere
Libère une onde cryogénique qui blesse et ralentit tous les ennemis proches.|Releases a cryo wave that damages and slows nearby enemies.
Missiles Faucheurs|Reaper Missiles
Lance des missiles à tête chercheuse qui poursuivent les ennemis jusqu'à l'impact.|Fires homing missiles that chase enemies.
Prisme Photonique|Photon Prism
Concentre un rayon photonique qui traverse une ligne d'ennemis et laisse une brûlure lumineuse.|A photon beam pierces a line of enemies and burns them.
Noyau amplifié|Amplified Core
+12 % de dégâts pour toutes les armes.|+12% damage for all weapons.
Propulseurs|Thrusters
+14 % de vitesse de déplacement.|+14% movement speed.
Surcharge|Overdrive
Attaques 12 % plus rapides.|12% faster attacks.
Blindage régénérant|Regen Armour
+25 points de vie maximum et soin.|+25 max HP and heal.
Collecteur de proximité|Proximity Collector
Augmente de 35 % le rayon de ramassage automatique des cristaux d'expérience. N'attire pas les cristaux éloignés.|+35% XP pickup radius. Does not pull distant crystals.
Débloque Pulse Orb.|Unlocks Pulse Orb.
Débloque Plasma Blades.|Unlocks Plasma Blades.
Débloque Chain Lightning.|Unlocks Chain Lightning.
Débloque Nova Burst.|Unlocks Nova Burst.
Débloque le tir perforant du Railgun.|Unlocks the Railgun's piercing shot.
Débloque un drone de combat orbital.|Unlocks an orbiting combat drone.
Débloque les mines explosives.|Unlocks explosive mines.
Débloque une onde qui ralentit les ennemis.|Unlocks a wave that slows enemies.
Débloque des missiles à tête chercheuse.|Unlocks homing missiles.
Débloque un rayon traversant à haute énergie.|Unlocks a high-energy piercing beam.
Débloque le faisceau perforant longue portée.|Unlocks the long-range piercing beam.
Débloque un drone orbital autonome.|Unlocks an autonomous drone.
Débloque des charges explosives automatiques.|Unlocks automatic explosive charges.
Une onde glaciale ralentit les menaces proches.|An icy wave slows nearby threats.
Des missiles guidés poursuivent leurs cibles.|Guided missiles chase their targets.
Un rayon traverse les ennemis alignés.|A beam pierces lined-up enemies.
Condensateur renforcé|Reinforced Capacitor
Double impulsion|Double Pulse
Guidage longue portée|Long-range Guidance
Lames supplémentaires|Extra Blades
Tranchant énergétique|Energy Edge
Orbite étendue|Wider Orbit
Arcs démultipliés|Forked Arcs
Conductivité étendue|Extended Conductivity
Surtension électrique|Power Surge
Onde amplifiée|Amplified Wave
Cœur explosif|Explosive Core
Recharge condensée|Condensed Charge
Projectile traversant|Piercing Round
Noyau perforant|Piercing Core
Rechargement magnétique|Magnetic Reload
Escadron|Squadron
Munitions intelligentes|Smart Ammo
Cadence autonome|Autonomous Fire Rate
Déploiement multiple|Multi Drop
Charge étendue|Wide Charge
Charge renforcée|Heavy Charge
Front glaciaire|Glacial Front
Zéro absolu|Absolute Zero
Cristaux perforants|Piercing Crystals
Salve élargie|Bigger Volley
Charge thermite|Thermite Charge
Propulsion vectorielle|Vector Thrust
Réfraction multiple|Multi Refraction
Spectre concentré|Focused Spectrum
Cadence photonique|Photon Fire Rate
dégâts +25 %.|damage +25%.
dégâts +22 %.|damage +22%.
+1 projectile par salve.|+1 projectile per volley.
portée +30 %.|range +30%.
+1 lame orbitale.|+1 orbiting blade.
rayon orbital +18.|orbit radius +18.
+2 cibles touchées par chaîne.|+2 targets per chain.
portée initiale et rebonds +30 %.|initial and bounce range +30%.
rayon +28 %.|radius +28%.
rayon +25 %.|radius +25%.
recharge -18 %.|cooldown -18%.
recharge -15 %.|cooldown -15%.
traverse +2 ennemis.|pierces +2 enemies.
+1 drone orbital.|+1 drone.
+1 mine par déploiement.|+1 mine per drop.
rayon d'explosion +25 %.|blast radius +25%.
ralentissement renforcé.|stronger slow.
+1 missile par salve.|+1 missile per volley.
vitesse +20 %.|speed +20%.
Prisme|Prism
Une coque rouge écarlate.|A scarlet hull.
Une coque dorée lumineuse.|A shining golden hull.
Une coque violette spectrale.|A spectral purple hull.
Émeraude|Emerald
Une coque cristalline vert néon.|A neon green crystal hull.
Arctique|Arctic
Une coque polaire aux reflets glacés.|An icy polar hull.
Une coque incandescente rouge et orange.|A blazing red and orange hull.
Aurore|Aurora
Une coque irisée aux lueurs cosmiques.|An iridescent cosmic hull.
Réserve vitale|Vital Reserve
+5 PV maximum par rang.|+5 max HP per rank.
Cellules offensives|Offensive Cells
+4 % de dégâts par rang.|+4% damage per rank.
+8 % de rayon de ramassage automatique de l'expérience par rang. N'a aucun effet à distance.|+8% XP pickup radius per rank. No long-range effect.
Récupération|Salvage
+5 % de crédits gagnés par rang.|+5% credits earned per rank.
Réparation|Repair
Aimant — attraction globale|Magnet — global pull
Bouclier|Shield
Impulsion|Blast
DÉPLACE-TOI : TES ARMES TIRENT SEULES|MOVE: YOUR WEAPONS FIRE ON THEIR OWN
ÉVÉNEMENT : HORDE !|EVENT: HORDE!
ÉVÉNEMENT : BALISE À CHARGER !|EVENT: CHARGE THE BEACON!
ÉVÉNEMENT TERMINÉ — COFFRE DISPONIBLE|EVENT COMPLETE — CHEST AVAILABLE
ÉVÉNEMENT ÉCHOUÉ|EVENT FAILED
COFFRE OUVERT : + BONUS + SOIN + 25 CRÉDITS|CHEST OPENED: + BONUS + HEAL + 25 CREDITS
BONUS :|BONUS:
HORDE :|HORDE:
BALISE :|BEACON:
BALISE|BEACON
Flèche|Dart
Obsidienne|Obsidian
Toxique|Toxic
Une coque sombre aux arêtes d'argent.|A dark hull with silver edges.
Une coque vert acide.|An acid green hull.
Une coque rose pâle.|A pale pink hull.
Une coque lourde aux ailes larges.|A heavy hull with wide wings.
Orbes explosifs|Explosive Orbs
Les orbes explosent à l'impact, avec une zone plus large à chaque rang.|Orbs explode on impact, wider at each rank.
Double orbite|Double Orbit
Un second anneau de lames tourne en sens inverse, plus loin.|A second, wider ring of blades spins the other way.
Arc paralysant|Stunning Arc
Les ennemis foudroyés sont ralentis de 30 % par rang.|Struck enemies are slowed by 30% per rank.
Onde ardente|Burning Wave
L'onde enflamme les ennemis, plus fort à chaque rang.|The wave sets enemies on fire, hotter at each rank.
Canons multiples|Multi Cannons
Rang 1 : tir arrière. Rang 2 : tirs sur les côtés.|Rank 1: rear shot. Rank 2: side shots.
Tirs guidés|Guided Shots
Les tirs des drones suivent leur cible.|Drone shots home in on their target.
Fragmentation|Fragmentation
Chaque explosion projette 4 éclats par rang.|Each explosion throws 4 shards per rank.
Brisure|Shatter
Les ennemis ralentis subissent +25 % de dégâts par rang.|Slowed enemies take +25% damage per rank.
Ogives explosives|Warheads
Les missiles explosent à l'impact, avec une zone plus large à chaque rang.|Missiles explode on impact, wider at each rank.
Étoiles perforantes|Piercing Stars
Chaque étoile traverse 2 ennemis de plus par rang.|Each star pierces 2 more enemies per rank.
Aura vampirique|Vampiric Aura
Rend 0,4 PV par rang à chaque impulsion qui touche.|Restores 0.4 HP per rank on each pulse that hits.
Choc sismique|Seismic Shock
Les ennemis frappés sont ralentis de 30 % par rang.|Struck enemies are slowed by 30% per rank.
Éclats traqueurs|Hunting Shards
Les éclats poursuivent les ennemis.|Shards chase enemies.
Voir les détails ›|View details ›
Boutique :|Shop:
STATISTIQUES DE BASE (niveau 1)|BASE STATS (level 1)
AMÉLIORATIONS EN PARTIE|IN-RUN UPGRADES
GOLD : un seul choix au niveau 10|GOLD: pick one at level 10
Rangs maximum :|Max ranks:
Recharge|Cooldown
Portée|Range
Projectiles par salve|Projectiles per volley
Missiles par salve|Missiles per volley
Tirs par salve|Shots per volley
Cibles par chaîne|Targets per chain
Lames orbitales|Orbiting blades
Drones|Drones
Mines par déploiement|Mines per drop
Rayon d'explosion|Blast radius
Rayon orbital|Orbit radius
Ennemis traversés|Enemies pierced
Vitesse projectile|Projectile speed
Les deux|Both
Améliorations|Upgrades
Aucune|None
Stats|Stats
VOIR MON BUILD|VIEW MY BUILD
MON BUILD|MY BUILD
Tirs par salve :|Shots per volley:
MON BUILD (I)|MY BUILD (I)
STATISTIQUES|STATS
AMÉLIORATIONS|UPGRADES
Dégâts|Damage
Vitesse|Speed
PV max|Max HP
Régénération|Regeneration
PV/s|HP/s
Réduction des dégâts|Damage reduction
Ramassage|Pickup
Expérience|Experience
Critique|Critical
Éventails en cascade|Cascading Fans
+1 éventail : les rayons qui touchent se redivisent en 3.|+1 fan: rays that hit split into 3 again.
+180 de portée.|+180 range.
+30 de rayon d'orbite.|+30 orbit radius.
-35 % de recharge.|-35% cooldown.
ralentissement +8 points.|slow +8 points.
+1 étoile par salve.|+1 star per volley.
+1 impact par salve.|+1 strike per volley.
+1 éclat par salve.|+1 shard per volley.
+4 étoiles par salve.|+4 stars per volley.
+4 impacts par salve.|+4 strikes per volley.
+4 éclats par salve.|+4 shards per volley.
Essaim|Swarmling
Soldat|Soldier
Diviseur|Splitter
Petit et nombreux, fragile.|Small, numerous and fragile.
L'ennemi équilibré : vitesse et résistance moyennes.|The balanced enemy: average speed and toughness.
Libère deux Essaims quand il est détruit.|Releases two Swarmlings when destroyed.
Gerbe stellaire|Star Burst
Tire des étoiles dans toutes les directions.|Fires stars in every direction.
Aura corrosive|Corrosive Aura
Brûle en continu les ennemis tout autour du vaisseau.|Constantly burns enemies around the ship.
Frappe orbitale|Orbital Strike
Des impacts explosifs tombent sur des ennemis au hasard.|Explosive strikes hit random enemies.
Lance-éclats|Shard Launcher
Tire une gerbe d'éclats en cône vers l'ennemi proche.|Fires a cone of shards at the closest enemy.
Cadence|Fire Rate
Dégâts +25 %.|Damage +25%.
Recharge -15 %.|Cooldown -15%.
Zone élargie|Wider Area
Quantité|Quantity
Rayon +15 %.|Radius +15%.
Tirs supplémentaires.|Extra shots.
Beaucoup plus de tirs.|Many more shots.
Cœur renforcé|Reinforced Heart
+12 PV maximum par niveau.|+12 max HP per level.
Noyau de puissance|Power Core
+5 % de dégâts par niveau.|+5% damage per level.
Bobine magnétique|Magnetic Coil
+10 % de rayon de ramassage par niveau.|+10% pickup radius per level.
Horloge accélérée|Overclock
+4 % de cadence par niveau.|+4% fire rate per level.
Champ d'épines|Thorn Field
Blesse les ennemis proches quand tu es touché.|Damages nearby enemies when you are hit.
Apprentissage|Learning
+5 % d'expérience par rang.|+5% XP per rank.
Relances|Rerolls
+1 relance par partie tous les 2 rangs.|+1 reroll per run every 2 ranks.
Coque blindée|Armoured Hull
-2 % de dégâts subis par rang.|-2% damage taken per rank.
Autoréparation|Self Repair
+0,2 PV par seconde par rang.|+0.2 HP per second per rank.
ARMES|WEAPONS
ENNEMIS|ENEMIES
Rapide|Runner
Fragile mais très mobile : il fonce sur toi.|Fragile but fast: it rushes you.
Lent et résistant, il encaisse beaucoup.|Slow and tough.
Garde ses distances et tire des projectiles.|Keeps its distance and shoots.
Charge à intervalles réguliers : esquive avec le dash.|Charges regularly: dodge with the dash.
Tire des salves circulaires.|Fires circular volleys.
Invoque des ennemis autour de lui.|Summons enemies around it.
Très résistant, lance de grandes ondes de tirs.|Very tough, fires large waves of shots.
SUCCÈS DÉBLOQUÉ|ACHIEVEMENT UNLOCKED
SUCCÈS|ACHIEVEMENTS
Premier nettoyage|First Cleanup
Éliminer 100 ennemis en une partie.|Kill 100 enemies in one run.
Purge|Purge
Éliminer 1000 ennemis en une partie.|Kill 1000 enemies in one run.
Tenace|Tenacious
Survivre 5 minutes.|Survive 5 minutes.
Inarrêtable|Unstoppable
Survivre 10 minutes.|Survive 10 minutes.
Légende|Legend
Survivre 20 minutes.|Survive 20 minutes.
Vétéran|Veteran
Atteindre le niveau 20.|Reach level 20.
Arme en or|Golden Weapon
Obtenir une amélioration GOLD.|Get a GOLD upgrade.
Ingénieur|Engineer
Réussir un événement.|Complete an event.
Briseur de charge|Charge Breaker
Battre le Ravageur.|Defeat the Ravager.
Contre-batterie|Counter Battery
Battre l'Artilleur.|Defeat the Gunner.
Essaim brisé|Broken Swarm
Battre l'Essaimeur.|Defeat the Swarmer.
Tueur de géant|Giant Slayer
Battre le Colosse.|Defeat the Colossus.
Déplace-toi : WASD, ZQSD, flèches ou doigt à gauche.|Move: WASD, ZQSD, arrows or drag on the left.
Fais un dash : Espace ou bouton DASH.|Dash: Space or the DASH button.
Balise : reste dans son cercle pour la charger et gagner un coffre.|Beacon: stay inside its circle to charge it and win a chest.
RELANCER|REROLL
Un rayon frappe une cible, puis se divise en trois rayons colorés qui brûlent les ennemis.|A beam hits a target, then splits into three coloured rays that burn enemies.
Plaque réactive|Reactive Plating
-6 % de dégâts subis par niveau.|-6% damage taken per level.
Nano-réparateur|Nano Repairer
+0,6 PV par seconde par niveau.|+0.6 HP per second per level.
Module d'apprentissage|Learning Module
+8 % d'expérience par niveau.|+8% XP per level.
Semelles ioniques|Ion Treads
+4 % de vitesse par niveau.|+4% speed per level.
Condensateur de dash|Dash Capacitor
-5 % de recharge du dash par niveau.|-5% dash cooldown per level.
Processeur critique|Critical Processor
+6 % de chance de dégâts doublés par niveau.|+6% double damage chance per level.
Siphon vital|Life Siphon
+0,2 PV par élimination par niveau.|+0.2 HP per kill per level.
Extracteur de crédits|Credit Extractor
+8 % de crédits par niveau.|+8% credits per level.
OBJETS À DÉBLOQUER|UNLOCKABLE ITEMS
OBJETS|ITEMS
BOSS :|BOSS:
RAVAGEUR|RAVAGER
ARTILLEUR|GUNNER
ESSAIMEUR|SWARMER
COLOSSE|COLOSSUS
+2 projectiles par salve.|+2 projectiles per volley.
Portée fortement augmentée.|Much longer range.
+2 lames orbitales.|+2 orbiting blades.
Orbite bien plus large.|Much wider orbit.
+4 ennemis touchés par chaîne.|+4 enemies per chain.
+50 % de portée et de rebond.|+50% range and bounce range.
Ondes bien plus fréquentes.|Far more frequent waves.
+40 % de rayon.|+40% radius.
Traverse 8 ennemis de plus.|Pierces 8 more enemies.
Tirs bien plus fréquents.|Far more frequent shots.
+2 drones.|+2 drones.
+2 mines par déploiement.|+2 mines per drop.
+50 % de rayon d'explosion.|+50% blast radius.
+3 missiles par salve.|+3 missiles per volley.
Rayons bien plus fréquents.|Far more frequent beams.
+60 % de dégâts.|+60% damage.
Or : Puissance|Gold: Power
Or : Portée|Gold: Range
Or : Cadence|Gold: Fire Rate
Or : Multiplication|Gold: Multiply
Réparation d'urgence|Emergency Repair
Rend 35 PV.|Restores 35 HP.
DASH (Espace)|DASH (Space)
Musique|Music
Tirs|Shots
Effets|Effects
Antenne élargie|Wide Antenna
+12 % de taille de la zone des balises par rang.|+12% beacon zone size per rank.
Chargement rapide|Fast Charging
+10 % de vitesse de chargement des balises par rang.|+10% beacon charge speed per rank.
Condensateur stable|Stable Capacitor
-8 % de vitesse de déchargement des balises par rang.|-8% beacon drain speed per rank.
Robuste|Brute
Tireur|Shooter
Attire immédiatement tous les cristaux d'expérience présents sur la carte, quelle que soit la distance, pendant 10 secondes.|Instantly pulls every XP crystal on the map for 10 seconds.`;
  const map=new Map();
  for(const l of D.split("\n")){const [f,e]=l.split("|");map.set(f.toUpperCase(),e.toUpperCase());}
  for(const l of D.split("\n")){const [f,e]=l.split("|");map.set(f,e);}
  const esc=s=>s.replace(/[.*+?^${}()|[\]\\\/]/g,"\\$&");
  const re=new RegExp("(?<!\\p{L})(?:"+[...map.keys()].sort((a,b)=>b.length-a.length).map(esc).join("|")+")(?!\\p{L})","gu");
  const cache=new Map();
  const t=s=>{if(lang==="fr")return s;let v=cache.get(s);if(v===undefined){v=String(s).replace(/’/g,"'").replace(re,m=>map.get(m));if(cache.size>2000)cache.clear();cache.set(s,v);}return v;};
  function init(){
    document.documentElement.lang=lang;
    const sel=document.createElement("select");sel.setAttribute("aria-label","Language / Langue");
    sel.style.cssText="margin-top:10px;padding:6px 10px;background:#0b1422;color:#eaffff;border:1px solid #35eaff;border-radius:8px";
    sel.innerHTML='<option value="fr">Français</option><option value="en">English</option>';sel.value=lang;
    sel.onchange=()=>{try{localStorage.setItem("neon-lang",sel.value);}catch{}location.reload();};
    document.querySelector(".title-panel").appendChild(sel);
    if(lang==="fr")return;
    const C=CanvasRenderingContext2D.prototype,fill=C.fillText;C.fillText=function(s,...a){return fill.call(this,t(s),...a);};
    const set=(o,k,v)=>{if(o[k]!==v)o[k]=v;};
    function walk(n){
      if(n.nodeType===3){set(n,"nodeValue",t(n.nodeValue));return;}
      if(n.nodeType!==1||n.tagName==="SCRIPT")return;
      for(const a of ["data-tooltip","aria-label"]){const v=n.getAttribute(a);if(v&&t(v)!==v)n.setAttribute(a,t(v));}
      n.childNodes.forEach(walk);
    }
    walk(document.body);
    new MutationObserver(ms=>ms.forEach(m=>m.type==="characterData"?walk(m.target):m.addedNodes.forEach(walk))).observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  return {init,t};
})();

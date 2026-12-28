window.GameData = {
  runDuration: 15 * 60,
  world: { width: 6400, height: 6400, grid: 80, chunk: 320 },
  player: { speed: 285, maxHp: 100, pickupRange: 125 },
  weapons: {
    pulse: {name:"Pulse Orb", icon:"◉", description:"Projectile énergétique ciblant l'ennemi le plus proche.", damage:12, cooldown:.88, speed:560, count:1, color:"#35eaff",range:680},
    blades: {name:"Plasma Blades", icon:"✦", description:"Des lames orbitent autour du combattant et blessent au contact.", damage:16, cooldown:.82, count:2, color:"#ff55cf",range:59},
    lightning: {name:"Chain Lightning", icon:"ϟ", description:"Un éclair rebondit de cible en cible.", damage:19, cooldown:1.38, count:2, color:"#4d8dff",range:360,chainRange:190},
    nova: {name:"Nova Burst", icon:"✺", description:"Une onde de choc repousse les ennemis proches.", damage:27, cooldown:3.1, count:1, color:"#ff9f1c",range:155},
    railgun: {name:"Railgun",icon:"➤",description:"Un tir perforant traverse plusieurs ennemis en ligne droite.",damage:34,cooldown:2.25,speed:760,pierce:3,color:"#ffffff",range:820},
    drone: {name:"Drone sentinelle",icon:"⬡",description:"Un drone orbital tire automatiquement sur les menaces proches.",damage:11,cooldown:1.45,speed:490,count:1,color:"#7dff5c",range:520},
    mine: {name:"Mines à impulsion",icon:"✹",description:"Dépose des mines qui explosent au contact des ennemis.",damage:48,cooldown:4.2,radius:105,count:1,color:"#ff4d4d",range:480},
    cryo: {name:"Cryo-Sphère",icon:"❄",description:"Libère une onde cryogénique qui blesse et ralentit tous les ennemis proches.",damage:22,cooldown:2.7,radius:215,count:1,color:"#2ee6b0",range:215,slow:0.48},
    seeker: {name:"Missiles Faucheurs",icon:"➶",description:"Lance des missiles à tête chercheuse qui poursuivent les ennemis jusqu'à l'impact.",damage:31,cooldown:2.05,speed:390,count:2,color:"#b266ff",range:720},
    prism: {name:"Prisme Photonique",icon:"✧",description:"Un rayon frappe une cible, puis se divise en trois rayons colorés qui brûlent les ennemis.",damage:25,cooldown:1.75,count:1,color:"#ffe83d",range:760,pierce:5}
  },
  upgrades: [
    {id:"damage",name:"Noyau amplifié",icon:"✹",desc:"+12 % de dégâts pour toutes les armes.",type:"stat"},
    {id:"speed",name:"Propulseurs",icon:"➤",desc:"+14 % de vitesse de déplacement.",type:"stat"},
    {id:"rate",name:"Surcharge",icon:"ϟ",desc:"Attaques 12 % plus rapides.",type:"stat"},
    {id:"hp",name:"Blindage régénérant",icon:"⬡",desc:"+25 points de vie maximum et soin.",type:"stat"},
    {id:"magnet",name:"Collecteur de proximité",icon:"◎",desc:"Augmente de 35 % le rayon de ramassage automatique des cristaux d’expérience. N’attire pas les cristaux éloignés.",type:"stat"},
    {id:"pulse",name:"Pulse Orb",icon:"◉",desc:"Débloque Pulse Orb.",type:"weapon"},
    {id:"blades",name:"Plasma Blades",icon:"✦",desc:"Débloque Plasma Blades.",type:"weapon"},
    {id:"lightning",name:"Chain Lightning",icon:"ϟ",desc:"Débloque Chain Lightning.",type:"weapon"},
    {id:"nova",name:"Nova Burst",icon:"✺",desc:"Débloque Nova Burst.",type:"weapon"},
    {id:"railgun",name:"Railgun",icon:"➤",desc:"Débloque le tir perforant du Railgun.",type:"weapon"},
    {id:"drone",name:"Drone sentinelle",icon:"⬡",desc:"Débloque un drone de combat orbital.",type:"weapon"},
    {id:"mine",name:"Mines à impulsion",icon:"✹",desc:"Débloque les mines explosives.",type:"weapon"},
    {id:"cryo",name:"Cryo-Sphère",icon:"❄",desc:"Débloque une onde qui ralentit les ennemis.",type:"weapon"},
    {id:"seeker",name:"Missiles Faucheurs",icon:"➶",desc:"Débloque des missiles à tête chercheuse.",type:"weapon"},
    {id:"prism",name:"Prisme Photonique",icon:"✧",desc:"Débloque un rayon traversant à haute énergie.",type:"weapon"}
  ],
  weaponBranches: {
    pulse:[{id:"pulse_power",name:"Condensateur renforcé",desc:"Pulse Orb : dégâts +25 %.",stat:"damage",value:.25},{id:"pulse_double",name:"Double impulsion",desc:"Pulse Orb : +1 projectile par salve.",stat:"shots",value:1},{id:"pulse_range",name:"Guidage longue portée",desc:"Pulse Orb : portée +30 %.",stat:"range",value:.30}],
    blades:[{id:"blade_count",name:"Lames supplémentaires",desc:"Plasma Blades : +1 lame orbitale.",stat:"count",value:1},{id:"blade_damage",name:"Tranchant énergétique",desc:"Plasma Blades : dégâts +25 %.",stat:"damage",value:.25},{id:"blade_orbit",name:"Orbite étendue",desc:"Plasma Blades : rayon orbital +18.",stat:"range",value:18}],
    lightning:[{id:"lightning_targets",name:"Arcs démultipliés",desc:"Chain Lightning : +2 cibles touchées par chaîne.",stat:"targets",value:2},{id:"lightning_range",name:"Conductivité étendue",desc:"Chain Lightning : portée initiale et rebonds +30 %.",stat:"range",value:.30},{id:"lightning_power",name:"Surtension électrique",desc:"Chain Lightning : dégâts +22 %.",stat:"damage",value:.22}],
    nova:[{id:"nova_radius",name:"Onde amplifiée",desc:"Nova Burst : rayon +28 %.",stat:"radius",value:.28},{id:"nova_damage",name:"Cœur explosif",desc:"Nova Burst : dégâts +25 %.",stat:"damage",value:.25},{id:"nova_cooldown",name:"Recharge condensée",desc:"Nova Burst : recharge -18 %.",stat:"cooldown",value:.18}],
    railgun:[{id:"railgun_pierce",name:"Projectile traversant",desc:"Railgun : traverse +2 ennemis.",stat:"pierce",value:2},{id:"railgun_damage",name:"Noyau perforant",desc:"Railgun : dégâts +25 %.",stat:"damage",value:.25},{id:"railgun_rate",name:"Rechargement magnétique",desc:"Railgun : recharge -15 %.",stat:"cooldown",value:.15}],
    drone:[{id:"drone_count",name:"Escadron",desc:"Drone sentinelle : +1 drone orbital.",stat:"count",value:1},{id:"drone_damage",name:"Munitions intelligentes",desc:"Drone sentinelle : dégâts +25 %.",stat:"damage",value:.25},{id:"drone_rate",name:"Cadence autonome",desc:"Drone sentinelle : recharge -18 %.",stat:"cooldown",value:.18}],
    mine:[{id:"mine_count",name:"Déploiement multiple",desc:"Mines : +1 mine par déploiement.",stat:"count",value:1},{id:"mine_radius",name:"Charge étendue",desc:"Mines : rayon d'explosion +25 %.",stat:"radius",value:.25},{id:"mine_damage",name:"Charge renforcée",desc:"Mines : dégâts +25 %.",stat:"damage",value:.25}],
    cryo:[{id:"cryo_radius",name:"Front glaciaire",desc:"Cryo-Sphère : rayon +25 %.",stat:"radius",value:.25},{id:"cryo_slow",name:"Zéro absolu",desc:"Cryo-Sphère : ralentissement +8 points.",stat:"slow",value:.08},{id:"cryo_damage",name:"Cristaux perforants",desc:"Cryo-Sphère : dégâts +25 %.",stat:"damage",value:.25}],
    seeker:[{id:"seeker_count",name:"Salve élargie",desc:"Missiles : +1 missile par salve.",stat:"count",value:1},{id:"seeker_damage",name:"Charge thermite",desc:"Missiles : dégâts +25 %.",stat:"damage",value:.25},{id:"seeker_speed",name:"Propulsion vectorielle",desc:"Missiles : vitesse +20 %.",stat:"speed",value:.20}],
    prism:[{id:"prism_pierce",name:"Réfraction multiple",desc:"Prisme : traverse +2 ennemis.",stat:"pierce",value:2},{id:"prism_damage",name:"Spectre concentré",desc:"Prisme : dégâts +25 %.",stat:"damage",value:.25},{id:"prism_rate",name:"Cadence photonique",desc:"Prisme : recharge -18 %.",stat:"cooldown",value:.18}]
  },
  unlockables: [
    {id:"railgun",kind:"weapon",name:"Railgun",icon:"➤",desc:"Débloque le faisceau perforant longue portée.",cost:180},
    {id:"drone",kind:"weapon",name:"Drone sentinelle",icon:"⬡",desc:"Débloque un drone orbital autonome.",cost:260},
    {id:"mine",kind:"weapon",name:"Mines à impulsion",icon:"✹",desc:"Débloque des charges explosives automatiques.",cost:320},
    {id:"cryo",kind:"weapon",name:"Cryo-Sphère",icon:"❄",desc:"Une onde glaciale ralentit les menaces proches.",cost:390},
    {id:"seeker",kind:"weapon",name:"Missiles Faucheurs",icon:"➶",desc:"Des missiles guidés poursuivent leurs cibles.",cost:460},
    {id:"prism",kind:"weapon",name:"Prisme Photonique",icon:"✧",desc:"Un rayon traverse les ennemis alignés.",cost:520},
    {id:"skin_crimson",kind:"skin",skin:"crimson",name:"Crimson",icon:"◆",desc:"Une coque rouge écarlate.",cost:120},
    {id:"skin_solaris",kind:"skin",skin:"solaris",name:"Solaris",icon:"✦",desc:"Une coque dorée lumineuse.",cost:220},
    {id:"skin_spectre",kind:"skin",skin:"spectre",name:"Spectre",icon:"◇",desc:"Une coque violette spectrale.",cost:300},
    {id:"skin_emerald",kind:"skin",skin:"emerald",name:"Émeraude",icon:"◆",desc:"Une coque cristalline vert néon.",cost:340},
    {id:"skin_arctic",kind:"skin",skin:"arctic",name:"Arctique",icon:"❄",desc:"Une coque polaire aux reflets glacés.",cost:390},
    {id:"skin_inferno",kind:"skin",skin:"inferno",name:"Inferno",icon:"✹",desc:"Une coque incandescente rouge et orange.",cost:440},
    {id:"skin_aurora",kind:"skin",skin:"aurora",name:"Aurore",icon:"✧",desc:"Une coque irisée aux lueurs cosmiques.",cost:500}
  ],
  skins: {
    default:{name:"Standard",color:"#25e6ff",core:"#0a2030"},
    crimson:{name:"Crimson",color:"#ff456d",core:"#35101b"},
    solaris:{name:"Solaris",color:"#ffd45a",core:"#392b0a"},
    spectre:{name:"Spectre",color:"#b58aff",core:"#211338",style:"hex"},
    emerald:{name:"Émeraude",color:"#53ffad",core:"#103a2b",style:"diamond"},
    arctic:{name:"Arctique",color:"#8beaff",core:"#12384b",style:"star"},
    inferno:{name:"Inferno",color:"#ff793d",core:"#4a1b10",style:"hex"},
    aurora:{name:"Aurore",color:"#ff82e8",core:"#3d1645",style:"star"}
  },
  meta: [
    {id:"zone",name:"Antenne élargie",desc:"+12 % de taille de la zone des balises par rang.",base:70,max:10},
    {id:"charge",name:"Chargement rapide",desc:"+10 % de vitesse de chargement des balises par rang.",base:80,max:10},
    {id:"decay",name:"Condensateur stable",desc:"-8 % de vitesse de déchargement des balises par rang.",base:80,max:10},
    {id:"vitality",name:"Réserve vitale",desc:"+5 PV maximum par rang.",base:80,max:10},
    {id:"power",name:"Cellules offensives",desc:"+4 % de dégâts par rang.",base:100,max:10},
    {id:"magnet",name:"Collecteur de proximité",desc:"+8 % de rayon de ramassage automatique de l’expérience par rang. N’a aucun effet à distance.",base:70,max:10},
    {id:"fortune",name:"Récupération",desc:"+5 % de crédits gagnés par rang.",base:90,max:10}
  ],
  enemies: [
    {id:"fleche",name:"Flèche",role:"runner",hp:30,speed:138,damage:8,radius:10,xp:1,color:"#ff4d91",weight:42},
    {id:"robuste",name:"Robuste",role:"chaser",hp:112,speed:53,damage:16,radius:19,xp:3,color:"#ff9a45",weight:28},
    {id:"tireur",name:"Tireur",role:"shooter",hp:54,speed:64,damage:10,radius:13,xp:2,color:"#a78bfa",weight:30,range:285,fireRate:1.9,projectileSpeed:235}
  ],
  bonuses: [
    {id:"heal",name:"Réparation",icon:"+",color:"#53ff9a",duration:0},
    {id:"overdrive",name:"Surcharge",icon:"ϟ",color:"#35eaff",duration:9},
    {id:"magnet",name:"Aimant — attraction globale",icon:"◎",color:"#b79aff",duration:10,description:"Attire immédiatement tous les cristaux d’expérience présents sur la carte, quelle que soit la distance, pendant 10 secondes."},
    {id:"shield",name:"Bouclier",icon:"◇",color:"#ffe16a",duration:8},
    {id:"bomb",name:"Impulsion",icon:"✹",color:"#ff9a45",duration:0}
  ]
};

// Améliorations GOLD : une au choix quand une arme atteint le niveau 5.
GameData.gold={
  pulse:[{name:"Or : Multiplication",stat:"shots",op:"+",value:2,desc:"+2 projectiles par salve."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"range",op:"+",value:180,desc:"+180 de portée."}],
  blades:[{name:"Or : Multiplication",stat:"count",op:"+",value:2,desc:"+2 lames orbitales."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"range",op:"+",value:30,desc:"+30 de rayon d’orbite."}],
  lightning:[{name:"Or : Multiplication",stat:"targets",op:"+",value:4,desc:"+4 ennemis touchés par chaîne."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"range",op:"*",value:1.5,desc:"+50 % de portée et de rebond."}],
  nova:[{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"radius",op:"*",value:1.4,desc:"+40 % de rayon."}],
  railgun:[{name:"Or : Multiplication",stat:"pierce",op:"+",value:8,desc:"Traverse 8 ennemis de plus."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."}],
  drone:[{name:"Or : Multiplication",stat:"count",op:"+",value:2,desc:"+2 drones."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."}],
  mine:[{name:"Or : Multiplication",stat:"count",op:"+",value:2,desc:"+2 mines par déploiement."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"radius",op:"*",value:1.5,desc:"+50 % de rayon d'explosion."}],
  cryo:[{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Portée",stat:"radius",op:"*",value:1.4,desc:"+40 % de rayon."}],
  seeker:[{name:"Or : Multiplication",stat:"count",op:"+",value:3,desc:"+3 missiles par salve."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."}],
  prism:[{name:"Or : Multiplication",stat:"pierce",op:"+",value:8,desc:"Traverse 8 ennemis de plus."},{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."}]
};

// Objets passifs : 5 par partie, niveau 5 maximum, proposés quand l’arsenal est complet.
GameData.items={
  armor:{icon:"⛨",name:"Plaque réactive",desc:"-6 % de dégâts subis par niveau.",cost:0},
  regen:{icon:"✚",name:"Nano-réparateur",desc:"+0,6 PV par seconde par niveau.",cost:0},
  xp:{icon:"◈",name:"Module d’apprentissage",desc:"+8 % d’expérience par niveau.",cost:150},
  boots:{icon:"➤",name:"Semelles ioniques",desc:"+4 % de vitesse par niveau.",cost:180},
  dashc:{icon:"≫",name:"Condensateur de dash",desc:"-5 % de recharge du dash par niveau.",cost:220},
  crit:{icon:"✶",name:"Processeur critique",desc:"+6 % de chance de dégâts doublés par niveau.",cost:280},
  siphon:{icon:"♥",name:"Siphon vital",desc:"+0,2 PV par élimination par niveau.",cost:320},
  greed:{icon:"¤",name:"Extracteur de crédits",desc:"+8 % de crédits par niveau.",cost:350}
};
for(const [id,o] of Object.entries(GameData.items))if(o.cost)GameData.unlockables.push({id:"item_"+id,kind:"item",name:o.name,icon:o.icon,desc:o.desc,cost:o.cost});

// Nouvelles armes : nova et frost sont offertes, orbital et shard se débloquent.
(()=>{
  const D=GameData;
  const W=[["nova_star","Gerbe stellaire","✺","Tire des étoiles dans toutes les directions.",{damage:11,cooldown:1.5,count:8,color:"#ff8fb1",range:400},"count",2,0],
    ["aura","Aura corrosive","◍","Brûle en continu les ennemis tout autour du vaisseau.",{damage:7,cooldown:.55,count:1,color:"#b6ff3b",range:105},"radius",.15,0],
    ["orbital","Frappe orbitale","⌖","Des impacts explosifs tombent sur des ennemis au hasard.",{damage:30,cooldown:2.2,count:2,color:"#ff6a3d",range:80},"count",1,300],
    ["shard","Lance-éclats","⋔","Tire une gerbe d’éclats en cône vers l’ennemi proche.",{damage:12,cooldown:1,count:5,color:"#c7d2ff",range:380},"count",1,240]];
  for(const [id,name,icon,desc,stats,extra,val,cost] of W){
    D.weapons[id]={name,icon,description:desc,...stats};
    D.upgrades.push({id,name,icon,desc,type:"weapon"});
    D.weaponBranches[id]=[{id:id+"_d",name:"Puissance",desc:"Dégâts +25 %.",stat:"damage",value:.25},{id:id+"_c",name:"Cadence",desc:"Recharge -15 %.",stat:"cooldown",value:.15},{id:id+"_x",name:extra==="radius"?"Zone élargie":"Quantité",desc:extra==="radius"?"Rayon +15 %.":{nova_star:"+1 étoile par salve.",orbital:"+1 impact par salve.",shard:"+1 éclat par salve."}[id],stat:extra,value:val}];
    D.gold[id]=[{name:"Or : Puissance",stat:"damage",op:"*",value:1.6,desc:"+60 % de dégâts."},{name:"Or : Cadence",stat:"cooldown",op:"*",value:.65,desc:"-35 % de recharge."},{name:extra==="radius"?"Or : Portée":"Or : Multiplication",stat:extra,op:extra==="radius"?"*":"+",value:extra==="radius"?1.4:4,desc:extra==="radius"?"+40 % de rayon.":({nova_star:"+4 étoiles par salve.",orbital:"+4 impacts par salve.",shard:"+4 éclats par salve."}[id])}];
    if(cost)D.unlockables.push({id,kind:"weapon",name,icon,desc,cost});
  }
  const I=[["vitality","♡","Cœur renforcé","+12 PV maximum par niveau.",0],["power","▲","Noyau de puissance","+5 % de dégâts par niveau.",0],["magnet","◎","Bobine magnétique","+10 % de rayon de ramassage par niveau.",0],["haste","»","Horloge accélérée","+4 % de cadence par niveau.",300],["thorns","✳","Champ d’épines","Blesse les ennemis proches quand tu es touché.",300]];
  for(const [id,icon,name,desc,cost] of I){D.items[id]={icon,name,desc,cost};if(cost)D.unlockables.push({id:"item_"+id,kind:"item",name,icon,desc,cost});}
  D.meta.push({id:"xp",name:"Apprentissage",desc:"+5 % d’expérience par rang.",base:80,max:10},{id:"reroll",name:"Relances",desc:"+1 relance par partie tous les 2 rangs.",base:100,max:10},{id:"armorm",name:"Coque blindée",desc:"-2 % de dégâts subis par rang.",base:90,max:10},{id:"regenm",name:"Autoréparation",desc:"+0,2 PV par seconde par rang.",base:90,max:10});
})();

GameData.enemies.push(
  {id:"essaim",name:"Essaim",role:"runner",hp:16,speed:112,damage:6,radius:8,xp:1,color:"#ffe83d",weight:30},
  {id:"soldat",name:"Soldat",role:"chaser",hp:64,speed:78,damage:12,radius:13,xp:2,color:"#ff5d5d",weight:24},
  {id:"diviseur",name:"Diviseur",role:"chaser",hp:80,speed:62,damage:12,radius:16,xp:2,color:"#4dffd2",weight:12}
);

GameData.weaponBranches.prism.push({id:"prism_depth",name:"Éventails en cascade",desc:"+1 éventail : les rayons qui touchent se redivisent en 3.",stat:"depth",value:1,max:2});

// Une amélioration unique par arme.
GameData.weaponBranches.pulse.push({id:"u_pulse",name:"Orbes explosifs",desc:"Les orbes explosent à l’impact, avec une zone plus large à chaque rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.blades.push({id:"u_blades",name:"Double orbite",desc:"Un second anneau de lames tourne en sens inverse, plus loin.",stat:"u",value:1,max:1});
GameData.weaponBranches.lightning.push({id:"u_lightning",name:"Arc paralysant",desc:"Les ennemis foudroyés sont ralentis de 30 % par rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.nova.push({id:"u_nova",name:"Onde ardente",desc:"L’onde enflamme les ennemis, plus fort à chaque rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.railgun.push({id:"u_railgun",name:"Canons multiples",desc:"Rang 1 : tir arrière. Rang 2 : tirs sur les côtés.",stat:"u",value:1,max:2});
GameData.weaponBranches.drone.push({id:"u_drone",name:"Tirs guidés",desc:"Les tirs des drones suivent leur cible.",stat:"u",value:1,max:1});
GameData.weaponBranches.mine.push({id:"u_mine",name:"Fragmentation",desc:"Chaque explosion projette 4 éclats par rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.cryo.push({id:"u_cryo",name:"Brisure",desc:"Les ennemis ralentis subissent +25 % de dégâts par rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.seeker.push({id:"u_seeker",name:"Ogives explosives",desc:"Les missiles explosent à l’impact, avec une zone plus large à chaque rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.nova_star.push({id:"u_nova_star",name:"Étoiles perforantes",desc:"Chaque étoile traverse 2 ennemis de plus par rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.aura.push({id:"u_aura",name:"Aura vampirique",desc:"Rend 0,4 PV par rang à chaque impulsion qui touche.",stat:"u",value:1,max:2});
GameData.weaponBranches.orbital.push({id:"u_orbital",name:"Choc sismique",desc:"Les ennemis frappés sont ralentis de 30 % par rang.",stat:"u",value:1,max:2});
GameData.weaponBranches.shard.push({id:"u_shard",name:"Éclats traqueurs",desc:"Les éclats poursuivent les ennemis.",stat:"u",value:1,max:1});

// Skins supplémentaires
for(const [id,name,color,core,cost,desc] of [
  ["obsidian","Obsidienne","#c7d2ff","#05060c",560,"Une coque sombre aux arêtes d’argent."],
  ["toxic","Toxique","#b6ff3b","#1c2b05",620,"Une coque vert acide."],
  ["sakura","Sakura","#ff9ecb","#3a1426",700,"Une coque rose pâle."],
  ["titan","Titan","#ffb020","#1d1d28",800,"Une coque lourde aux ailes larges."]
]){GameData.skins[id]={name,color,core};GameData.unlockables.push({id:"skin_"+id,kind:"skin",skin:id,name,icon:"◆",desc,cost});}

// Succès (avec récompenses) et tutoriel de la première partie.
window.Goals=(()=>{
  const read=k=>{try{return localStorage.getItem(k);}catch{return null;}},write=(k,v)=>{try{localStorage.setItem(k,v);}catch{}};
  let done={};try{done=JSON.parse(read("neon-goals"))||{};}catch{}
  // [id, nom, condition affichée, crédits, test]
  const L=[
    ["kill100","Premier nettoyage","Éliminer 100 ennemis en une partie.",30,g=>g.kills>=100],
    ["kill1000","Purge","Éliminer 1000 ennemis en une partie.",150,g=>g.kills>=1000],
    ["time5","Tenace","Survivre 5 minutes.",50,g=>g.elapsed>=300],
    ["time10","Inarrêtable","Survivre 10 minutes.",120,g=>g.elapsed>=600],
    ["time20","Légende","Survivre 20 minutes.",300,g=>g.elapsed>=1200],
    ["level20","Vétéran","Atteindre le niveau 20.",100,g=>g.player.level>=20],
    ["gold","Arme en or","Obtenir une amélioration GOLD.",200,g=>Object.keys(g.player.gold||{}).length>0],
    ["event","Ingénieur","Réussir un événement.",60,g=>(g.bonusMessage||"").startsWith("ÉVÉNEMENT TERMINÉ")],
    ["charge","Briseur de charge","Battre le Ravageur.",80,g=>g.slain?.charge],
    ["volley","Contre-batterie","Battre l’Artilleur.",120,g=>g.slain?.volley],
    ["summon","Essaim brisé","Battre l’Essaimeur.",160,g=>g.slain?.summon],
    ["colossus","Tueur de géant","Battre le Colosse.",250,g=>g.slain?.colossus]
  ];
  const box=css=>{const e=document.createElement("div");e.style.cssText="position:fixed;left:50%;transform:translateX(-50%);max-width:90vw;box-sizing:border-box;padding:12px 18px;background:#0b1422ee;color:#eaffff;border-radius:10px;text-align:center;display:none;"+css;document.body.appendChild(e);return e;};
  const toast=box("top:130px;z-index:55;border:2px solid #ffd54a;pointer-events:none"),tip=box("bottom:150px;z-index:45;border:1px solid #35eaff;pointer-events:none");
  let toastTimer,run=null,step=0,since=0;
  function unlock([id,name,,coins]){
    done[id]=1;write("neon-goals",JSON.stringify(done));SaveSystem.addCoins(coins);Sfx.play("level");
    toast.replaceChildren(...["SUCCÈS DÉBLOQUÉ",name,`+${coins} crédits`].map(t=>Object.assign(document.createElement("div"),{textContent:t})));
    toast.style.display="block";clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.style.display="none",3500);
  }
  const TIPS=["Déplace-toi : WASD, ZQSD, flèches ou doigt à gauche.","Fais un dash : Espace ou bouton DASH.","Balise : reste dans son cercle pour la charger et gagner un coffre."];
  function tick(game,mode){
    if(!game||mode!=="game"){tip.style.display="none";return;}
    if(game!==run){run=game;step=read("neon-tuto")?3:0;since=game.elapsed;}
    if(!game.over)for(const g of L)if(!done[g[0]]&&g[4](game))unlock(g);
    const time=game.elapsed-since;
    if((step===0&&game.moving&&time>3)||(step===1&&game.dashWait>0)||(step===2&&time>8)||(step<3&&time>15)){step++;since=game.elapsed;if(step===3)write("neon-tuto","1");}
    tip.style.display=step<3?"block":"none";if(step<3&&tip.dataset.step!==String(step)){tip.dataset.step=step;tip.textContent=TIPS[step];}
  }
  const open=document.createElement("button");open.type="button";open.textContent="SUCCÈS";
  open.style.cssText="margin:10px 8px 0;padding:8px 16px;background:#0b1422;color:#ffd54a;border:1px solid #ffd54a;border-radius:8px";
  open.onclick=()=>{
    const count=L.filter(g=>done[g[0]]).length,m=Modal("SUCCÈS");
    const bar=Modal.el("div","m-bar");bar.append(Modal.el("i"));bar.firstChild.style.width=100*count/L.length+"%";
    const grid=Modal.el("div","m-grid");
    for(const [id,name,desc,coins] of L){
      const card=Modal.el("div","m-card"+(done[id]?" done":"")),body=Modal.el("div");
      body.append(Modal.el("strong","",name),Modal.el("span","",desc),Modal.el("em","",`+${coins} crédits`));
      card.append(Modal.el("b","m-icon",done[id]?"★":"🔒"),body);grid.append(card);
    }
    m.append(Modal.el("p","m-count",`${count} / ${L.length}`),bar,grid);
  };
  document.querySelector(".title-panel").appendChild(open);
  return {tick,boss(g,kind){(g.slain=g.slain||{})[kind]=true;}};
})();

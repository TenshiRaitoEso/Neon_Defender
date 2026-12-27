// Panneau « Mon build » : statistiques, objets et améliorations de la partie.
window.Build=(()=>{
  const mk=(t,txt,css)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(css)e.style.cssText=css;return e;};
  const root=mk("div","","position:fixed;left:10px;top:80px;z-index:35;display:none;width:220px;color:#eaffff;font-size:12px;pointer-events:none");
  const btn=mk("button","MON BUILD (I)","pointer-events:auto;padding:6px 12px;background:#0b1422;color:#eaffff;border:1px solid #35eaff;border-radius:8px");
  const box=mk("div","","margin-top:6px;padding:8px 10px;max-height:calc(100vh - 210px);overflow:hidden;background:#0b1422d9;border:1px solid #35eaff44;border-radius:10px");
  btn.type="button";root.append(btn,box);document.body.append(root);
  let open=innerWidth>=900;try{const v=localStorage.getItem("neon-build");if(v)open=v==="1";}catch{}
  const toggle=()=>{open=!open;try{localStorage.setItem("neon-build",open?"1":"0");}catch{}box.style.display=open?"block":"none";paint();};
  box.style.display=open?"block":"none";btn.onclick=()=>{toggle();btn.blur();};
  addEventListener("keydown",e=>{if(e.code==="KeyI"&&root.style.display!=="none")toggle();});
  let run=null,base,last="",next=0,view="all";
  try{view=localStorage.getItem("neon-build-view")||"all";}catch{}
  const tabs=mk("div","","display:none;gap:4px;margin-top:6px;pointer-events:auto"),buttons={};
  for(const [id,label] of [["stats","Stats"],["upgrades","Améliorations"],["all","Les deux"]]){
    const b=buttons[id]=mk("button",label,"padding:4px 7px;font-size:11px;border:1px solid #35eaff;border-radius:7px;cursor:pointer");b.type="button";
    b.onclick=()=>{view=id;try{localStorage.setItem("neon-build-view",id);}catch{}paint();last="";next=0;b.blur();};tabs.append(b);
  }
  const paint=()=>{tabs.style.display=open?"flex":"none";for(const id in buttons){buttons[id].style.background=id===view?"#35eaff":"#0b1422";buttons[id].style.color=id===view?"#06101f":"#eaffff";}};
  btn.after(tabs);paint();
  const pct=v=>(v>=0?"+":"")+Math.round(v*100)+" %";
  function update(game,mode){
    root.style.display=game&&mode==="game"?"block":"none";
    if(!game||mode!=="game")return;
    const p=game.player;if(run!==game){run=game;base={speed:p.speed,pickup:p.pickupRange,hp:p.maxHp};next=0;}
    if(!open||performance.now()<next)return;next=performance.now()+500;
    const it=p.items||{},m=SaveSystem.get().meta,lv=k=>it[k]||0;
    const sections=[["STATISTIQUES",[
      ["Dégâts",pct(p.damageMultiplier-1)],["Cadence",pct(p.fireRate-1)],
      ["Vitesse",pct(Math.min(p.speed/base.speed,2)*(1+.04*lv("boots"))-1)],
      ["PV max",p.maxHp>base.hp?"+"+Math.round(p.maxHp-base.hp):"0"],["Régénération",(.6*lv("regen")+.2*(m.regenm||0)).toFixed(1)+" PV/s"],
      ["Réduction des dégâts",Math.round(100*(1-(1-.06*lv("armor"))*(1-.02*(m.armorm||0))))+" %"],
      ["Ramassage",pct(p.pickupRange/base.pickup-1)],["Expérience",pct((1+.05*(m.xp||0))*(1+.08*lv("xp"))-1)],
      ["Critique",6*lv("crit")+" %"]]],
      ["AMÉLIORATIONS",[...Object.entries(p.statRanks||{}).map(([id,n])=>[GameData.upgrades.find(u=>u.id===id).name,"Niv. "+n]),
        ...Object.keys(p.weapons).flatMap(id=>(GameData.weaponBranches[id]||[]).filter(b=>(p.weaponMods[id]||{})[b.stat]).map(b=>[GameData.weapons[id].name+" : "+b.name,"×"+p.weaponMods[id][b.stat]]))]]];
    sections[0][1]=sections[0][1].filter(([,v])=>parseFloat(v)!==0);
    const shown=sections.filter((x,i)=>view==="all"||(view==="stats")===(i===0));
    if(view==="upgrades"&&!shown[0][1].length)shown[0][1]=[["Aucune",""]];
    const key=JSON.stringify(shown);if(key===last)return;last=key;
    box.replaceChildren(...shown.filter(s=>s[1].length).flatMap(([title,rows])=>[mk("div",title,"color:#35eaff;font-weight:700;margin:4px 0 2px"),
      ...rows.map(([a,b])=>{const r=mk("div","","display:flex;justify-content:space-between;gap:8px");r.append(mk("span",a),mk("b",String(b)));return r;})]));
  }
  return {update};
})();

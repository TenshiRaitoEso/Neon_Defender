window.UI = (() => {
  const $ = id=>document.getElementById(id);
  const screens=["overlay","levelup","pause","result","shop","help"];
  function show(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));}
  function hideAll(){screens.forEach(s=>$(s).classList.add("hidden"));}
  function fmt(t){t=Math.max(0,Math.floor(t));return String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");}
  function menu(){
    const s=SaveSystem.get();$("menu-coins").textContent=s.coins;$("best-time").textContent=fmt(s.bestTime);$("best-kills").textContent=s.bestKills;show("overlay");
  }
  function escapeAttr(value){return String(value).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
  function weaponTooltip(id,level,mods,g){
    const d=GameData.weapons[id],p=g.player;
    const rank=key=>mods[key]||0;
    const gi=p.gold?.[id],G=gi===undefined?null:GameData.gold[id][gi];
    const au=(stat,v)=>G&&G.stat===stat?(G.op==="+"?v+G.value:v*G.value):v;
    const damage=au("damage",1)*d.damage*Math.pow(1.24,rank("damage"))*Math.pow(1.06,level-1)*p.damageMultiplier;
    const cooldown=au("cooldown",1)*d.cooldown*Math.pow(.84,rank("cooldown"))/(p.fireRate*(1+(level-1)*.035));
    const lines=[`${d.name} — Niveau ${level}`,d.description,`Dégâts : ${Math.round(damage)}${id==="blades"?" par contact":" par impact"}`];
    if(id!=="blades")lines.push(`Recharge : ${cooldown.toFixed(2)} s (${(1/cooldown).toFixed(2)} attaque/s)`);
    if(d.range!==undefined&&!["nova","aura","orbital"].includes(id)){
      const range=id==="lightning"?d.range*Math.pow(1.3,rank("range")):d.range+rank("range")*18;
      lines.push(`${id==="blades"?"Rayon orbital":"Portée"} : ${Math.round(au("range",range))}`);
    }
    if(id==="nova")lines.push(`Rayon d'explosion : ${Math.round(au("radius",d.range*Math.pow(1.28,rank("radius")))+level*5)}`);
    if(id==="pulse")lines.push(`Projectiles par salve : ${au("shots",d.count+rank("shots"))}`);
    if(id==="blades")lines.push(`Lames orbitales : ${au("count",d.count+rank("count"))} · Dégâts de contact continus`);
    if(id==="lightning")lines.push(`Cibles par chaîne : ${au("targets",d.count+rank("targets")*2)} · Portée des rebonds : ${Math.round(d.chainRange*Math.pow(1.3,rank("range")))}`);
    if(id==="railgun")lines.push(`Ennemis traversés : ${au("pierce",d.pierce+2*rank("pierce"))}`);
    if(id==="drone")lines.push(`Drones actifs : ${au("count",d.count+rank("count")+Math.floor((level-1)/2))} · Vitesse projectile : ${d.speed}`);
    if(id==="mine")lines.push(`Mines par déploiement : ${au("count",d.count+rank("count")+Math.floor((level-1)/3))} · Rayon d'explosion : ${Math.round(au("radius",d.radius*Math.pow(1.25,rank("radius"))))}`);
    if(id==="cryo")lines.push(`Rayon cryogénique : ${Math.round(au("radius",d.radius*Math.pow(1.25,rank("radius"))))} · Ralentissement : ${Math.round((d.slow-rank("slow")*.08)*100)} % · Durée : 3,2 s`);
    if(id==="seeker")lines.push(`Missiles par salve : ${au("count",d.count+rank("count"))} · Vitesse : ${Math.round(d.speed*(1+rank("speed")*.2))} · Guidage automatique`);
    if(id==="prism")lines.push(`Ennemis traversés : ${au("pierce",d.pierce+2*rank("pierce"))} · Brûlure : 1,6 s · Portée : ${d.range}`);
    if(id==="pulse"||id==="drone")lines.push(`Vitesse projectile : ${d.speed}`);
    if(["nova_star","shard","orbital"].includes(id))lines.push(`Tirs par salve : ${au("count",d.count+rank("count"))}`);
    if(id==="aura"||id==="orbital")lines.push(`Rayon d'explosion : ${Math.round(au("radius",d.range*Math.pow(1.15,rank("radius"))))}`);
    if(G)lines.push(`GOLD : ${G.desc}`);
    const labels={depth:"Éventails en cascade",damage:"Puissance",cooldown:"Recharge",range:"Portée / rayon",targets:"Cibles",count:"Unités",shots:"Projectiles",pierce:"Perforation",radius:"Rayon"};
    const active=Object.entries(mods).filter(([,v])=>v>0).map(([k,v])=>`${labels[k]||GameData.weaponBranches[id].find(b=>b.stat===k)?.name||k} : rang ${v}`);
    lines.push(`Améliorations spécialisées : ${active.length?active.join(" · "):"Aucune"}`);
    lines.push("Les statistiques incluent les bonus permanents et les rangs de l'arme.");
    return lines.join("\n");
  }
  function hud(g){
    $("timer").textContent=fmt(g.elapsed);$("level").textContent=g.player.level;$("kills").textContent=g.kills;
    $("hp-bar").style.width=Math.max(0,g.player.hp/g.player.maxHp*100)+"%";
    $("xp-bar").style.width=Math.min(100,g.player.xp/g.player.nextXp*100)+"%";
    const weaponSignature=Object.entries(g.player.weapons).map(([id,l])=>`${id}:${l}:${JSON.stringify(g.player.weaponMods[id]||{})}`).join("|")+`|${JSON.stringify(g.player.gold||{})}|${g.player.damageMultiplier}|${g.player.fireRate}|${JSON.stringify(g.player.items||{})}`;
    if($("weapon-list").dataset.signature!==weaponSignature){
      $("weapon-list").dataset.signature=weaponSignature;
      $("weapon-list").innerHTML=`<div class="weapon-count">ARSENAL ${Object.keys(g.player.weapons).length}/5</div>`+Object.entries(g.player.weapons).map(([id,l])=>{
        const d=GameData.weapons[id],tip=weaponTooltip(id,l,g.player.weaponMods[id]||{},g);
        return `<div class="weapon-chip" tabindex="0" data-tooltip="${escapeAttr(tip)}" aria-label="${escapeAttr(tip)}">${d.icon} ${d.name} · Niv. ${l}</div>`;
      }).join("");
      const items=Object.entries(g.player.items||{});
      if(items.length)$("weapon-list").innerHTML+=`<div class="weapon-count">OBJETS ${items.length}/5</div>`+items.map(([id,l])=>{
        const o=GameData.items[id],tip=escapeAttr(`${o.name} · Niv. ${l}\n${o.desc}`);
        return `<div class="weapon-chip item-chip" tabindex="0" data-tooltip="${tip}" aria-label="${tip}">${o.icon} ${o.name} · Niv. ${l}</div>`;
      }).join("");
    }
    const labels={overdrive:"SURCHARGE",magnet:"AIMANT",shield:"BOUCLIER"};
    $("buff-list").innerHTML=Object.entries(g.player.buffs).filter(([,t])=>t>0).map(([id,t])=>`<div class="buff-chip">${labels[id]||id.toUpperCase()} · ${Math.ceil(t)}s</div>`).join("");
  }
  function levelChoices(choices,onPick,reroll){
    let again=$("reroll");
    if(!again){again=document.createElement("button");again.id="reroll";again.type="button";again.style.cssText="margin:14px auto 0;display:block;padding:10px 20px;background:#0b1422;color:#eaffff;border:1px solid #35eaff;border-radius:8px";$("choices").after(again);}
    again.hidden=!reroll;again.style.display=reroll?"block":"none";
    if(reroll){again.textContent=`RELANCER (${reroll.left})`;again.disabled=reroll.left<1;again.style.opacity=reroll.left<1?.4:1;again.onclick=reroll.use;}
    $("choices").innerHTML="";
    choices.forEach(u=>{
      const b=document.createElement("button");b.className=`choice ${u.choiceKind==="newWeapon"?"choice-new":"choice-upgrade"}`;
      const isNew=u.choiceKind==="newWeapon",isGold=u.choiceKind==="gold",tag=isGold?"GOLD":isNew?"NOUVELLE ARME":"AMÉLIORATION";
      const subtitle=isGold?`${u.weaponName} · Niveau ${Systems.MAX}`:u.level?`Niveau ${u.level} / ${Systems.MAX}`:isNew?"Ajout à votre arsenal · Niveau 1":(u.type==="weaponMod"?"Amélioration spécialisée":"Amélioration permanente");
      b.innerHTML=`<span class="choice-head"><em class="choice-tag ${isNew?"new-weapon":"upgrade"}">${tag}</em><span class="choice-type">${isNew?"ARSENAL":"ÉVOLUTION"}</span></span><span class="choice-main"><span class="icon">${u.icon}</span><span class="choice-copy"><strong>${u.name}</strong><small>${u.desc}</small></span></span><span class="choice-foot">${subtitle}<span class="choice-arrow">›</span></span>`;
      const weapon=GameData.weapons[u.weapon||u.id];
      if(weapon){b.classList.add("choice-weapon");b.style.setProperty("--w",weapon.color);}
      if(isGold)b.classList.add("choice-gold");
      b.addEventListener("click",()=>onPick(u));$("choices").appendChild(b);
    });
    show("levelup");
  }
  let shopCategory="stats";
  function shop(){
    const s=SaveSystem.get();$("menu-coins").textContent=s.coins;
    document.querySelectorAll("[data-shop-category]").forEach(b=>b.classList.toggle("active",b.dataset.shopCategory===shopCategory));
    $("shop-items").innerHTML="";
    if(shopCategory==="stats"){
      const heading=document.createElement("div");heading.className="shop-section-title";heading.textContent="STATISTIQUES PERMANENTES";$("shop-items").appendChild(heading);
      GameData.meta.forEach(m=>{
      const rank=s.meta[m.id]||0,cost=m.base*(rank+1),max=rank>=m.max;
      const d=document.createElement("div");d.className="shop-item";
      d.innerHTML=`<strong>${m.name} · Rang ${rank}/${m.max}</strong><small>${m.desc}</small><button ${max||s.coins<cost?"disabled":""}>${max?"MAXIMUM":`Acheter · ${cost} crédits`}</button>`;
      d.querySelector("button").addEventListener("click",()=>{if(SaveSystem.buyMeta(m.id,cost))shop();});
      $("shop-items").appendChild(d);
      });
    } else if(shopCategory==="attacks"||shopCategory==="items"){
      const title=document.createElement("div");title.className="shop-section-title";title.textContent=shopCategory==="items"?"OBJETS À DÉBLOQUER":"ARMES À DÉBLOQUER";$("shop-items").appendChild(title);
      GameData.unlockables.filter(item=>item.kind===(shopCategory==="items"?"item":"weapon")).forEach(item=>{
      const owned=s.unlocks.includes(item.id)||(item.kind==="skin"&&s.unlocks.includes(item.skin));
      const equipped=item.kind==="skin"&&s.skin===item.skin;
      const d=document.createElement("div");d.className="shop-item";
      const action=owned?(equipped?"ÉQUIPÉ":"DÉBLOQUÉ"):`Débloquer · ${item.cost} crédits`;
      d.innerHTML=`<strong>${item.icon} ${item.name}</strong><small>${item.desc}</small><button ${equipped||(!owned&&s.coins<item.cost)?"disabled":""}>${action}</button>`;
      d.querySelector("button").addEventListener("click",()=>{if(item.kind==="skin"&&owned){SaveSystem.equipSkin(item.skin);shop();}else if(!owned&&SaveSystem.buyUnlock(item)){shop();}});
      $("shop-items").appendChild(d);
      });
    } else {
      const title=document.createElement("div");title.className="shop-section-title";title.textContent="APPARENCES";$("shop-items").appendChild(title);
      GameData.unlockables.filter(item=>item.kind==="skin").forEach(item=>{
        const owned=s.unlocks.includes(item.id)||s.unlocks.includes(item.skin),equipped=s.skin===item.skin;
        const d=document.createElement("div");d.className="shop-item";
        d.innerHTML=`<strong>${item.icon} ${item.name}</strong><small>${item.desc}</small><button ${equipped||(!owned&&s.coins<item.cost)?"disabled":""}>${equipped?"ÉQUIPÉ":owned?"ÉQUIPER":`Débloquer · ${item.cost} crédits`}</button>`;
        const pic=document.createElement("canvas");pic.width=pic.height=192;pic.style.cssText="width:48px;height:48px;align-self:center";const g=pic.getContext("2d"),sk=GameData.skins[item.skin];g.scale(4,4);g.translate(24,24);g.rotate(-Math.PI/2);Ships.draw(g,item.skin,12,sk.color,sk.core,0,false);d.prepend(pic);
        d.querySelector("button").addEventListener("click",()=>{if(owned){SaveSystem.equipSkin(item.skin);shop();}else if(SaveSystem.buyUnlock(item)){shop();}});
        $("shop-items").appendChild(d);
      });
    }
    show("shop");
  }
  function setShopCategory(category){shopCategory=category;shop();}
  function result(g,won,reward){
    $("result-title").textContent=won?"SECTEUR SÉCURISÉ":"SIGNAL PERDU";
    $("result-time").textContent=fmt(g.elapsed);$("result-kills").textContent=g.kills;$("result-level").textContent=g.player.level;$("result-coins").textContent=reward;
    show("result");
  }
  return { $,show,hideAll,menu,hud,fmt,levelChoices,shop,setShopCategory,result };
})();

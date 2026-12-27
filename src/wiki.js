// Wiki : onglets et fiches illustrées.
(()=>{
  const el=Modal.el;
  const foes=[["Rapide","Fragile mais très mobile : il fonce sur toi.","#ff4d91",{role:"runner",r:13}],["Robuste","Lent et résistant, il encaisse beaucoup.","#ff9a45",{role:"chaser",r:15}],["Tireur","Garde ses distances et tire des projectiles.","#a78bfa",{role:"shooter",r:15}],["Essaim","Petit et nombreux, fragile.","#ffe83d",{type:"essaim",r:13}],["Soldat","L’ennemi équilibré : vitesse et résistance moyennes.","#ff5d5d",{type:"soldat",r:14}],["Diviseur","Libère deux Essaims quand il est détruit.","#4dffd2",{type:"diviseur",r:15}]];
  const bosses=[["RAVAGEUR","Charge à intervalles réguliers : esquive avec le dash.","#ff315f",6],["ARTILLEUR","Tire des salves circulaires.","#a78bfa",4],["ESSAIMEUR","Invoque des ennemis autour de lui.","#7dff5c",9],["COLOSSE","Très résistant, lance de grandes ondes de tirs.","#ffb020",3]].map(([n,d,c,k])=>[n,d,c,{role:"chaser",r:14,boss:true,pattern:{spikes:k}}]);
  function picture(e,color){
    const c=el("canvas","m-pic");c.width=c.height=144;const g=c.getContext("2d");g.scale(2,2);g.translate(36,36);Scenery.enemy(g,e,color,-Math.PI/2,0);return c;
  }
  function detail(id){
    const D=GameData,w=D.weapons[id],m=Modal(w.name);
    const back=el("button","shop-tab","← ARMES");back.type="button";back.onclick=show;
    const grid=title=>{m.append(el("h3","",title));const g=el("div","m-grid");m.append(g);return g;};
    const card=(g,head,lines,color)=>{const c=el("div","m-card done"),b=el("div");c.style.setProperty("--c",color||w.color);b.append(el("strong","",head),...lines.filter(Boolean).map(l=>el("span","",l)));c.append(b);g.append(c);};
    const count={lightning:"Cibles par chaîne",blades:"Lames orbitales",drone:"Drones",mine:"Mines par déploiement",pulse:"Projectiles par salve",seeker:"Missiles par salve",nova_star:"Tirs par salve",shard:"Tirs par salve",orbital:"Tirs par salve"}[id];
    const range={blades:"Rayon orbital",nova:"Rayon",aura:"Rayon",orbital:"Rayon d'explosion"}[id]||"Portée";
    const stats=[["Dégâts",w.damage],["Recharge",id!=="blades"&&w.cooldown&&w.cooldown+" s"],[range,w.range],["Rayon",w.radius],[count,count&&w.count],["Ennemis traversés",w.pierce],["Vitesse projectile",w.speed]].filter(([k,v])=>k&&v);
    const buy=D.unlockables.find(u=>u.id===id&&u.kind==="weapon");
    m.append(back,el("p","",w.description),el("p","m-count",buy?`Boutique : ${buy.cost} crédits`:""));
    const base=grid("STATISTIQUES DE BASE (niveau 1)");for(const [k,v] of stats)card(base,k,[String(v)]);
    const up=grid("AMÉLIORATIONS EN PARTIE");for(const b of D.weaponBranches[id]||[])card(up,b.name,[b.desc,`Rangs maximum : ${b.max||6}`]);
    const gold=grid("GOLD : un seul choix au niveau 10");for(const g of D.gold[id]||[])card(gold,g.name,[g.desc],"#ffd54a");
    m.parentElement.querySelector(".m-body").scrollTop=0;
  }
  function show(){
    const D=GameData,m=Modal("WIKI"),tabs=el("div","m-tabs"),grid=el("div","m-grid");
    const pages={ARMES:Object.values(D.weapons).map(w=>[w.name,w.description,w.color,w.icon,Object.keys(D.weapons).find(k=>D.weapons[k]===w)]),OBJETS:Object.values(D.items).map(o=>[o.name,o.desc,"#ffd54a",o.icon]),ENNEMIS:foes,BOSS:bosses};
    for(const title of Object.keys(pages)){
      const b=el("button","shop-tab",title);b.type="button";
      b.onclick=()=>{
        for(const t of tabs.children)t.classList.toggle("active",t===b);
        grid.replaceChildren(...pages[title].map(([name,desc,color,art,id])=>{
          const card=el(id?"button":"div","m-card done"),body=el("div");card.style.setProperty("--c",color);
          if(id){card.type="button";card.onclick=()=>detail(id);}
          body.append(el("strong","",name),el("span","",desc));if(id)body.append(el("em","","Voir les détails ›"));
          card.append(typeof art==="string"?el("b","m-icon",art):picture(art,color),body);return card;
        }));
      };
      tabs.append(b);
    }
    m.append(tabs,grid);tabs.firstChild.click();
  }
  const open=el("button","","WIKI");open.type="button";open.style.cssText="margin:10px 8px 0;padding:8px 16px;background:#0b1422;color:#35eaff;border:1px solid #35eaff;border-radius:8px";open.onclick=show;
  document.querySelector(".title-panel").appendChild(open);
})();

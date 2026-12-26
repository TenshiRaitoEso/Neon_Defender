// Wiki : onglets et fiches illustrées.
(()=>{
  const el=Modal.el;
  const foes=[["Rapide","Fragile mais très mobile : il fonce sur toi.","#ff4d91",{role:"runner",r:13}],["Robuste","Lent et résistant, il encaisse beaucoup.","#ff9a45",{role:"chaser",r:15}],["Tireur","Garde ses distances et tire des projectiles.","#a78bfa",{role:"shooter",r:15}],["Essaim","Petit et nombreux, fragile.","#ffe83d",{type:"essaim",r:13}],["Soldat","L’ennemi équilibré : vitesse et résistance moyennes.","#ff5d5d",{type:"soldat",r:14}],["Diviseur","Libère deux Essaims quand il est détruit.","#4dffd2",{type:"diviseur",r:15}]];
  const bosses=[["RAVAGEUR","Charge à intervalles réguliers : esquive avec le dash.","#ff315f",6],["ARTILLEUR","Tire des salves circulaires.","#a78bfa",4],["ESSAIMEUR","Invoque des ennemis autour de lui.","#7dff5c",9],["COLOSSE","Très résistant, lance de grandes ondes de tirs.","#ffb020",3]].map(([n,d,c,k])=>[n,d,c,{role:"chaser",r:14,boss:true,pattern:{spikes:k}}]);
  function picture(e,color){
    const c=el("canvas","m-pic");c.width=c.height=144;const g=c.getContext("2d");g.scale(2,2);g.translate(36,36);Scenery.enemy(g,e,color,-Math.PI/2,0);return c;
  }
  function show(){
    const D=GameData,m=Modal("WIKI"),tabs=el("div","m-tabs"),grid=el("div","m-grid");
    const pages={ARMES:Object.values(D.weapons).map(w=>[w.name,w.description,w.color,w.icon]),OBJETS:Object.values(D.items).map(o=>[o.name,o.desc,"#ffd54a",o.icon]),ENNEMIS:foes,BOSS:bosses};
    for(const title of Object.keys(pages)){
      const b=el("button","shop-tab",title);b.type="button";
      b.onclick=()=>{
        for(const t of tabs.children)t.classList.toggle("active",t===b);
        grid.replaceChildren(...pages[title].map(([name,desc,color,art])=>{
          const card=el("div","m-card done"),body=el("div");card.style.setProperty("--c",color);
          body.append(el("strong","",name),el("span","",desc));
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

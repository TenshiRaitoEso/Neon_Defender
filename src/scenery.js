// Décor « cité cybernétique » et silhouettes des ennemis (dessins originaux).
window.Scenery=(()=>{
  const tiles={};
  function rnd(n){const x=Math.sin(n*91.7)*43758.5;return x-Math.floor(x);}
  // Dalle avec pistes de circuit, préparée une seule fois par couleur de secteur
  function tile(ctx,accent){
    if(tiles[accent])return tiles[accent];
    const c=document.createElement("canvas");c.width=c.height=256;const g=c.getContext("2d");
    g.strokeStyle="rgba(150,190,230,.09)";g.lineWidth=2;
    for(let i=0;i<=256;i+=128){g.beginPath();g.moveTo(i,0);g.lineTo(i,256);g.moveTo(0,i);g.lineTo(256,i);g.stroke();}
    g.strokeStyle=accent;g.fillStyle=accent;g.globalAlpha=.3;
    [[0,40,70,40,100,70,100,128],[256,190,190,190,165,165,128,165],[180,0,180,45,215,80,256,80],[40,256,40,215,75,180]].forEach(p=>{
      g.beginPath();g.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)g.lineTo(p[i],p[i+1]);g.stroke();g.beginPath();g.arc(p[p.length-2],p[p.length-1],4,0,7);g.fill();});
    return tiles[accent]=ctx.createPattern(c,"repeat");
  }
  const floors={};
  function sector(q){
    const key=q.biome.accent+q.w+"x"+q.h;if(floors[key])return floors[key];
    const c=document.createElement("canvas");const k=Math.min(devicePixelRatio||1,1.5);c.width=Math.ceil(q.w*k);c.height=Math.ceil(q.h*k);const g=c.getContext("2d");g.scale(k,k);paint(g,{biome:q.biome,x:0,y:0,w:q.w,h:q.h});
    return floors[key]=c;
  }
  function floor(ctx,cells,l,t,r,b){
    cells.forEach(q=>{if(q.x+q.w<l||q.x>r||q.y+q.h<t||q.y>b)return;ctx.drawImage(sector(q),q.x,q.y,q.w,q.h);});
  }
  function paint(ctx,q){
      ctx.fillStyle=q.biome.ground;ctx.fillRect(q.x,q.y,q.w,q.h);ctx.fillStyle=tile(ctx,q.biome.accent.slice(0,7));ctx.fillRect(q.x,q.y,q.w,q.h);
      // Avenue entre les secteurs
      ctx.fillStyle="rgba(3,6,14,.6)";ctx.fillRect(q.x,q.y,q.w,26);ctx.fillRect(q.x,q.y,26,q.h);
      ctx.strokeStyle=q.biome.accent.slice(0,7)+"66";ctx.lineWidth=2;ctx.setLineDash([22,18]);ctx.beginPath();ctx.moveTo(q.x+26,q.y+13);ctx.lineTo(q.x+q.w,q.y+13);ctx.moveTo(q.x+13,q.y+26);ctx.lineTo(q.x+13,q.y+q.h);ctx.stroke();ctx.setLineDash([]);
  }
  // Petits bâtiments vus de dessus, sans collision
  function prop(ctx,o){
    const s=o.r*1.6,n=o.seed*10;ctx.save();ctx.translate(o.x,o.y);
    ctx.fillStyle="rgba(0,0,0,.35)";ctx.fillRect(-s/2+7,-s/2+9,s,s);
    ctx.fillStyle="#131f36";ctx.fillRect(-s/2,-s/2,s,s);ctx.strokeStyle=o.color;ctx.globalAlpha=.45;ctx.lineWidth=1.5;ctx.strokeRect(-s/2,-s/2,s,s);ctx.strokeRect(-s/4,-s/4,s/2,s/2);
    ctx.fillStyle=o.color;for(let i=0;i<4;i++)if(rnd(n+i)>.4)ctx.fillRect(-s/2+3+i*s/4,s/2-6,s/8,3);
    ctx.restore();
  }
  function landmark(ctx,l,t){
    ctx.save();ctx.translate(l.x,l.y);ctx.strokeStyle="rgba(80,220,255,.3)";ctx.lineWidth=3;
    for(const R of [62,44]){ctx.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+.39;ctx[i?"lineTo":"moveTo"](Math.cos(a)*R,Math.sin(a)*R);}ctx.closePath();ctx.stroke();}
    ctx.rotate(t*.6+l.phase);for(let i=0;i<3;i++){ctx.rotate(2.094);ctx.beginPath();ctx.arc(0,0,26,0,1);ctx.stroke();}
    ctx.restore();
  }
  function poly(ctx,r,p){ctx.beginPath();p.forEach(([x,y],i)=>ctx[i?"lineTo":"moveTo"](x*r,y*r));ctx.closePath();ctx.fill();ctx.stroke();}
  // Origine déjà placée sur l'ennemi ; color = couleur de remplissage principale
  const sprites=new Map();
  function enemy(ctx,e,color,angle,t){
    if(e.boss)return shape(ctx,e,color,angle,t);
    const key=e.type+color+e.r;let c=sprites.get(key);
    if(!c){
      c=document.createElement("canvas");c.width=c.height=Math.ceil(e.r*6);const g=c.getContext("2d");
      g.translate(c.width/2,c.width/2);g.shadowBlur=10;g.shadowColor=color;shape(g,e,color,0,0);
      if(sprites.size>300)sprites.clear();sprites.set(key,c);
    }
    ctx.save();ctx.rotate(angle);ctx.drawImage(c,-c.width/2,-c.height/2);ctx.restore();
  }
  function shape(ctx,e,color,angle,t){
    const r=e.r;ctx.save();ctx.rotate(angle);ctx.fillStyle="#140d22";ctx.strokeStyle=color;ctx.lineWidth=2.5;
    if(e.boss){
      ctx.save();ctx.rotate(t);const n=(e.pattern&&e.pattern.spikes)||6;for(let i=0;i<n;i++){ctx.rotate(Math.PI*2/n);poly(ctx,r,[[1.75,0],[1.05,.32],[1.15,-.32]]);}ctx.restore();
      poly(ctx,r,[[1.2,0],[.6,.95],[-.7,.95],[-1.1,0],[-.7,-.95],[.6,-.95]]);ctx.fillStyle=color;poly(ctx,r,[[.75,0],[0,.45],[-.45,0],[0,-.45]]);
    }else if(e.type==="essaim"){
      poly(ctx,r,[[1.5,0],[.35,.35],[0,1.3],[-.35,.35],[-1.3,0],[-.35,-.35],[0,-1.3],[.35,-.35]]);ctx.fillStyle=color;poly(ctx,r,[[.45,0],[0,.45],[-.45,0],[0,-.45]]);
    }else if(e.type==="soldat"){
      for(const s of [1,-1])poly(ctx,r,[[1.25,.7*s],[1.25,1*s],[-.3,1*s],[-.3,.7*s]]);
      poly(ctx,r,[[.9,0],[.25,.8],[-.85,.55],[-.85,-.55],[.25,-.8]]);ctx.fillStyle=color;poly(ctx,r,[[.55,0],[-.1,.3],[-.1,-.3]]);
    }else if(e.type==="diviseur"){
      for(const s of [1,-1])poly(ctx,r,[[.95,.55*s],[.5,1.1*s],[-.5,1.1*s],[-.95,.55*s],[-.5,.12*s],[.5,.12*s]]);
      ctx.fillStyle=color;ctx.fillRect(-r*.2,-r*.7,r*.4,r*.3);ctx.fillRect(-r*.2,r*.4,r*.4,r*.3);
    }else if(e.role==="runner"){
      poly(ctx,r,[[1.7,0],[-.2,.45],[-1.2,1.05],[-.7,.25],[-1,0],[-.7,-.25],[-1.2,-1.05],[-.2,-.45]]);ctx.fillStyle=color;poly(ctx,r,[[.8,0],[-.25,.25],[-.25,-.25]]);
    }else if(e.role==="shooter"){
      poly(ctx,r,[[.3,1],[-.8,.8],[-1.1,0],[-.8,-.8],[.3,-1],[.7,-.45],[0,0],[.7,.45]]);ctx.fillStyle=color;poly(ctx,r,[[1.35,-.18],[1.35,.18],[0,.18],[0,-.18]]);
    }else{
      for(const s of [1,-1])poly(ctx,r,[[.8,.65*s],[.6,1.15*s],[-.7,1.15*s],[-.9,.65*s]]);
      poly(ctx,r,[[1,-.5],[1,.5],[.45,.75],[-.85,.75],[-.85,-.75],[.45,-.75]]);ctx.fillStyle=color;ctx.fillRect(r*.35,-r*.4,r*.28,r*.8);
    }
    ctx.restore();
  }
  return {floor,prop,landmark,enemy};
})();

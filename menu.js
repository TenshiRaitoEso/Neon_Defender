// Fond animé des menus : une fausse partie jouée en boucle (sans effet sur le jeu).
(()=>{
  const cv=document.createElement("canvas");cv.id="demo";cv.setAttribute("aria-hidden","true");
  document.getElementById("game").after(cv);
  const c=cv.getContext("2d");
  const screens=["overlay","shop","help"].map(id=>document.getElementById(id));
  const biome={accent:"#35eaff",ground:"#0b1426"},foes=[],shots=[],sparks=[];
  let W=0,H=0,t=0,last=0,fire=0;
  function add(){
    const i=Math.random()*3|0,a=Math.random()*7,d=Math.max(W,H)*.6;
    foes.push({x:W/2+Math.cos(a)*d,y:H/2+Math.sin(a)*d,role:["runner","chaser","shooter"][i],color:["#ff4d91","#ff9a45","#a78bfa"][i],r:[11,17,13][i],v:[95,48,65][i]});
  }
  function frame(now){
    requestAnimationFrame(frame);
    const on=screens.some(s=>!s.classList.contains("hidden"));cv.style.display=on?"block":"none";
    if(!on||now-last<30)return;
    const dt=Math.min(.05,(now-last)/1000);last=now;
    if(W!==innerWidth||H!==innerHeight){W=cv.width=innerWidth;H=cv.height=innerHeight;}
    t+=dt;
    const p={x:W/2+Math.sin(t*.55)*W*.3,y:H/2+Math.sin(t*.9)*H*.28},face=Math.atan2(Math.cos(t*.9)*H*.25,Math.cos(t*.55)*W*.165);
    while(foes.length<22)add();
    if((fire-=dt)<0){fire=.16;let best;for(const f of foes){const d=Math.hypot(f.x-p.x,f.y-p.y);if(!best||d<best.d)best={f,d};}
      const a=Math.atan2(best.f.y-p.y,best.f.x-p.x);shots.push({x:p.x,y:p.y,vx:Math.cos(a)*520,vy:Math.sin(a)*520,life:1.2});}
    for(const f of foes){const a=Math.atan2(p.y-f.y,p.x-f.x);f.a=a;f.x+=Math.cos(a)*f.v*dt;f.y+=Math.sin(a)*f.v*dt;if(Math.hypot(p.x-f.x,p.y-f.y)<70)f.dead=1;}
    for(const s of shots){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;for(const f of foes)if(!f.dead&&Math.hypot(s.x-f.x,s.y-f.y)<f.r+6){f.dead=1;s.life=0;break;}}
    for(const f of foes)if(f.dead)sparks.push({x:f.x,y:f.y,color:f.color,life:.4});
    for(const list of [shots,sparks,foes])for(let i=list.length-1;i>=0;i--)if(list[i].dead||list[i].life<=0)list.splice(i,1);
    Scenery.floor(c,Array.from({length:Math.ceil(W/640)*Math.ceil(H/640)},(_,i)=>({biome,x:(i%Math.ceil(W/640))*640,y:Math.floor(i/Math.ceil(W/640))*640,w:640,h:640})),0,0,W,H);
    for(const f of foes){c.save();c.translate(f.x,f.y);Scenery.enemy(c,f,f.color,f.a,t);c.restore();}
    c.fillStyle="#8befff";for(const s of shots){c.beginPath();c.arc(s.x,s.y,5,0,7);c.fill();}
    for(const s of sparks){s.life-=dt;c.globalAlpha=Math.max(0,s.life*2.5);c.strokeStyle=s.color;c.lineWidth=3;c.beginPath();c.arc(s.x,s.y,(.4-s.life)*80+6,0,7);c.stroke();}
    c.globalAlpha=1;c.save();c.translate(p.x,p.y);c.rotate(face);c.shadowColor="#35eaff";c.shadowBlur=20;Ships.draw(c,"default",18,"#25e6ff","#12324a",t,true);c.restore();
  }
  requestAnimationFrame(frame);
})();

// « Gardien » : fuselage à facettes et ailes-lames détachées. Dessin original, avant vers +x.
window.Ships=(()=>{
  // [avant de l'aile, envergure, arrière de l'aile, avant du fuselage]
  const V={default:[.7,1.25,-1.15,1.6],crimson:[1.35,1.15,-1.25,1.75],solaris:[.45,1.5,-.85,1.45],spectre:[.95,1.35,-1.55,1.5],
    emerald:[1.15,1.25,-.8,1.65],arctic:[.3,1.5,-1.4,1.55],inferno:[1.45,1.4,-.95,1.55],aurora:[.85,1.6,-1.5,1.7],
    obsidian:[1.6,1,-1.7,1.9],toxic:[.15,1.7,-.7,1.35],sakura:[.55,1.45,-1.75,1.4],titan:[1.2,1.75,-1.2,1.3]};
  function poly(c,p){c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();}
  function draw(c,id,r,color,core,t,moving){
    const [wf,span,wb,nose]=V[id]||V.default;
    c.save();c.scale(r,r);c.lineJoin="miter";
    for(const s of [1,-1]){
      if(moving){
        const len=1.9+Math.sin(t*28+s)*.25,g=c.createLinearGradient(-.8,0,-len,0);g.addColorStop(0,"#fff");g.addColorStop(.3,color);g.addColorStop(1,"rgba(0,0,0,0)");
        c.fillStyle=g;poly(c,[[-.8,.12*s],[-len,.25*s],[-.8,.38*s]]);c.fill();
      }
      // Lame : bord extérieur anguleux, métal sombre liseré de couleur
      poly(c,[[wf,.62*s],[wf*.35,span*s],[wb*.55,span*.95*s],[wb,.72*s],[wb*.45,.82*s],[wf*.2,.78*s]]);
      c.fillStyle="#101b30";c.fill();c.strokeStyle=color;c.lineWidth=.09;c.stroke();
      // Rail d'énergie et liaison avec le fuselage
      c.strokeStyle="#fff";c.lineWidth=.055;c.beginPath();c.moveTo(wf*.55,.8*s);c.lineTo(wf*.2,(span-.17)*s);c.lineTo(wb*.5,(span-.22)*s);c.stroke();
      c.strokeStyle=color;c.lineWidth=.07;c.beginPath();c.moveTo(-.2,.35*s);c.lineTo(-.35,.78*s);c.stroke();
    }
    poly(c,[[nose,0],[.35,.3],[.1,.52],[-.65,.48],[-.9,.18],[-.65,0],[-.9,-.18],[-.65,-.48],[.1,-.52],[.35,-.3]]);
    c.fillStyle=core;c.fill();c.strokeStyle=color;c.lineWidth=.1;c.stroke();
    poly(c,[[nose-.3,0],[.15,.17],[.15,-.17]]);c.fillStyle=color;c.fill();
    const q=.24+Math.sin(t*5)*.025;
    poly(c,[[q-.2,0],[-.2,q*.85],[-.2-q,0],[-.2,-q*.85]]);c.fillStyle="#fff";c.fill();
    c.restore();
  }
  return {draw};
})();

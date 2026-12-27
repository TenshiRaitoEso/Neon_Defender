// Animations des attaques (sans shadowBlur, pour rester fluide).
window.FX=(()=>{
  const TAU=Math.PI*2;
  function path(c,pts){c.beginPath();pts.forEach(([x,y],i)=>c[i?"lineTo":"moveTo"](x,y));c.closePath();}
  function ngon(c,n,r,a=0){path(c,Array.from({length:n},(_,i)=>[Math.cos(a+i*TAU/n)*r,Math.sin(a+i*TAU/n)*r]));}
  function ring(c,r,w,col,al){c.globalAlpha=al;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.arc(0,0,Math.max(0,r),0,TAU);c.stroke();}
  function mine(c,m,t){
    const armed=m.armed<=0,pulse=(t*(armed?2.5:1)+m.x*.01)%1;
    c.save();c.translate(m.x,m.y);
    if(armed)ring(c,10+pulse*18,2,m.color,1-pulse);
    c.globalAlpha=1;c.rotate(t*1.5);c.strokeStyle=m.color;c.lineWidth=2;
    for(let i=0;i<6;i++){const a=i*TAU/6;c.beginPath();c.moveTo(Math.cos(a)*9,Math.sin(a)*9);c.lineTo(Math.cos(a)*14,Math.sin(a)*14);c.stroke();}
    ngon(c,6,10);c.fillStyle="#1a0c12";c.fill();c.stroke();
    c.fillStyle=armed&&pulse<.5?"#fff":m.color;ngon(c,4,4);c.fill();c.restore();
  }
  function shot(c,b,t){
    const a=Math.atan2(b.vy,b.vx);c.save();c.translate(b.x,b.y);
    const g=c.createLinearGradient(0,0,-Math.cos(a)*24,-Math.sin(a)*24);g.addColorStop(0,b.color);g.addColorStop(1,"rgba(0,0,0,0)");
    c.strokeStyle=g;c.lineWidth=4;c.beginPath();c.moveTo(0,0);c.lineTo(-Math.cos(a)*24,-Math.sin(a)*24);c.stroke();
    if(b.kind==="star"){c.rotate(t*9);path(c,Array.from({length:10},(_,i)=>{const r=i%2?3:8,q=i*TAU/10;return [Math.cos(q)*r,Math.sin(q)*r];}));c.fillStyle=b.color;c.fill();c.fillStyle="#fff";ngon(c,4,2.5);c.fill();}
    else{c.rotate(a);path(c,[[11,0],[-2,-4],[-7,0],[-2,4]]);c.fillStyle=b.color;c.fill();path(c,[[11,0],[-2,-4],[-2,0]]);c.fillStyle="#fff";c.fill();}
    c.restore();
  }
  function blade(c,x,y,radius,a,color){
    c.save();c.translate(x,y);c.lineCap="round";
    for(let i=0;i<4;i++){c.globalAlpha=.28-i*.06;c.strokeStyle=color;c.lineWidth=10-i*2;c.beginPath();c.arc(0,0,radius,a-(i+1)*.17,a-i*.17);c.stroke();}
    c.globalAlpha=1;c.translate(Math.cos(a)*radius,Math.sin(a)*radius);c.rotate(a+Math.PI/2);
    c.beginPath();c.moveTo(17,0);c.quadraticCurveTo(0,-14,-15,-2);c.quadraticCurveTo(0,-4,17,0);
    c.fillStyle=color;c.fill();c.strokeStyle="#fff";c.lineWidth=1.5;c.stroke();c.restore();
  }
  function effect(c,e,k){
    if(!["boom","strike","cryo","shock"].includes(e.type))return false;
    c.save();c.translate(e.x,e.y);const fade=Math.max(0,1-k),R=e.r;
    if(e.type==="shock"){
      const u=1-Math.pow(1-k,3),r=R*u;
      const g=c.createRadialGradient(0,0,r*.45,0,0,Math.max(1,r));g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(.85,e.color);g.addColorStop(1,"rgba(255,255,255,.8)");
      c.globalAlpha=.55*fade;c.fillStyle=g;c.beginPath();c.arc(0,0,Math.max(1,r),0,TAU);c.fill();
      // Couronne de flammes
      c.globalAlpha=fade;c.fillStyle=e.color;for(let i=0;i<18;i++){const a=i*TAU/18+k*.8,len=(i%2?14:30)*fade+4;path(c,[[Math.cos(a-.08)*r,Math.sin(a-.08)*r],[Math.cos(a)*(r+len),Math.sin(a)*(r+len)],[Math.cos(a+.08)*r,Math.sin(a+.08)*r]]);c.fill();}
      ring(c,r,7*fade+1,"#fff",fade);
      c.lineCap="round";for(let j=0;j<3;j++){c.strokeStyle=j%2?"#fff":e.color;c.lineWidth=4-j;c.globalAlpha=fade;const s=(j%2?-1:1)*k*4;for(let i=0;i<3;i++){c.beginPath();c.arc(0,0,Math.max(1,r*(.75-j*.17)),s+i*TAU/3,s+i*TAU/3+1.1);c.stroke();}}
      c.fillStyle="#fff";for(let i=0;i<14;i++){const a=i*2.4,q=r*(.3+(i%5)*.19);c.globalAlpha=fade*fade;c.fillRect(Math.cos(a)*q,Math.sin(a)*q,4,4);}
      if(k<.25){c.globalAlpha=1-k*4;ngon(c,8,26+k*80,k*6);c.fill();}
    }else if(e.type==="cryo"){
      const r=R*Math.min(1,k*1.7);c.globalAlpha=.16*fade;c.fillStyle=e.color;ngon(c,6,r);c.fill();
      c.globalAlpha=fade;c.strokeStyle="#e8fbff";c.lineWidth=2.5;c.stroke();c.strokeStyle=e.color;
      for(let i=0;i<6;i++){c.save();c.rotate(i*TAU/6+k*.6);c.beginPath();c.moveTo(12,0);c.lineTo(r,0);for(const u of [.45,.7]){c.moveTo(r*u,0);c.lineTo(r*(u+.12),r*.1);c.moveTo(r*u,0);c.lineTo(r*(u+.12),-r*.1);}c.stroke();c.restore();}
    }else{
      const land=e.type==="strike"?.35:0;
      if(k<land){const u=k/land;ring(c,R*(1.3-u*.5),2,e.color,.9);c.beginPath();for(let i=0;i<4;i++){const q=i*TAU/4;c.moveTo(Math.cos(q)*R*.4,Math.sin(q)*R*.4);c.lineTo(Math.cos(q)*R,Math.sin(q)*R);}c.stroke();
        c.globalAlpha=1;c.fillStyle=e.color;c.fillRect(-5,-420+420*u-90,10,90);c.fillStyle="#fff";c.fillRect(-2,-420+420*u-60,4,60);}
      else{const u=(k-land)/(1-land),f=1-u;
        c.globalAlpha=.35*f;c.fillStyle=e.color;c.beginPath();c.arc(0,0,R*Math.min(1,u*2),0,TAU);c.fill();
        c.globalAlpha=f*f;c.fillStyle="#fff";c.beginPath();c.arc(0,0,R*.35*f,0,TAU);c.fill();
        ring(c,R*Math.sqrt(u),6*f+1,e.color,f);ring(c,R*u*.65,2,"#fff",f);
        c.globalAlpha=f;c.fillStyle=e.color;for(let i=0;i<10;i++){const q=i*2.4+e.x,d=R*u*(.7+(i%3)*.25);c.fillRect(Math.cos(q)*d-3,Math.sin(q)*d-3,6*f+1,6*f+1);}
        if(land&&u<.4){c.globalAlpha=1-u*2.5;c.fillStyle="#fff";c.fillRect(-7*(1-u*2.5),-420,14*(1-u*2.5),420);}}
    }
    c.restore();return true;
  }
  return {mine,shot,blade,effect};
})();

window.Sfx=(()=>{
  let ac,muted=false;const last={};
  try{muted=localStorage.getItem("neon-muted")==="1";}catch{}
  // [fréquence début, fréquence fin, durée, forme, volume, délai mini]
  const S={shot:[620,240,.07,"square",.025,.09],kill:[220,60,.12,"sawtooth",.05,.06],gem:[880,1320,.06,"sine",.05,.05],
    bonus:[440,1320,.3,"triangle",.12,.1],level:[520,1040,.45,"triangle",.14,.2],hurt:[160,45,.22,"sawtooth",.13,.2],
    boss:[90,55,.9,"square",.12,1],over:[330,70,.8,"triangle",.14,1],click:[500,700,.05,"sine",.07,.03]};
  const vol={music:1,shot:1,fx:1};
  try{Object.assign(vol,JSON.parse(localStorage.getItem("neon-volume")));}catch{}
  S.dash=[900,180,.2,"sawtooth",.09,.1];
  function unlock(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==="suspended")ac.resume();}catch{}}
  function play(name){
    if(muted||!ac)return;const [a,b,d,type,vol0,gap]=S[name],t=ac.currentTime;
    const k=name==="shot"?vol.shot:vol.fx;if(!k||t-(last[name]??-9)<gap)return;last[name]=t;
    const o=ac.createOscillator(),g=ac.createGain();o.type=type;
    o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+d);
    g.gain.setValueAtTime(vol0*k,t);g.gain.exponentialRampToValueAtTime(.00001,t+d);
    o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);
  }
  const btn=document.createElement("button");btn.type="button";
  btn.style.cssText="position:fixed;right:10px;bottom:10px;z-index:50;padding:8px 12px;background:#0b1422;color:#eaffff;border:1px solid #35eaff;border-radius:8px";
  const label=()=>btn.textContent=muted?"SON : NON (M)":"SON : OUI (M)";
  function toggle(){muted=!muted;try{localStorage.setItem("neon-muted",muted?"1":"0");}catch{}label();}
  label();btn.onclick=()=>{toggle();btn.blur();};document.body.appendChild(btn);
  const panel=document.createElement("div"),open=document.createElement("button");
  panel.style.cssText="position:fixed;right:10px;bottom:120px;z-index:60;display:none;padding:12px;background:#0b1422;color:#eaffff;border:1px solid #35eaff;border-radius:10px";
  for(const [key,text] of [["music","Musique"],["shot","Tirs"],["fx","Effets"]]){
    const row=document.createElement("label"),input=document.createElement("input");row.style.cssText="display:block;margin:6px 0";
    row.append(Object.assign(document.createElement("span"),{textContent:text}),document.createElement("br"),input);
    input.type="range";input.min=0;input.max=100;input.value=vol[key]*100;
    input.oninput=()=>{vol[key]=input.value/100;try{localStorage.setItem("neon-volume",JSON.stringify(vol));}catch{}};
    input.onchange=()=>{input.blur();if(key!=="music")play(key==="shot"?"shot":"gem");};
    panel.appendChild(row);
  }
  open.type="button";open.textContent="VOLUME";open.style.cssText=btn.style.cssText;open.style.right="150px";
  open.onclick=()=>{panel.style.display=panel.style.display==="none"?"block":"none";open.blur();};
  document.body.append(panel,open);
  addEventListener("pointerdown",unlock);addEventListener("keydown",e=>{unlock();if(e.key.toLowerCase()==="m")toggle();});
  addEventListener("click",e=>{if(e.target.closest("button"))play("click");});
  // Musique : boucle synthétique, planifiée note par note depuis la boucle du jeu.
  let step=0,next=0;
  function note(f,t,d,type,v){if(!vol.music)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v*vol.music,t);g.gain.exponentialRampToValueAtTime(.00001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d);}
  function music(on){
    if(!on||muted||!ac){next=0;return;}
    const now=ac.currentTime;if(next<now)next=now+.05;
    while(next<now+.15){
      const root=[55,43.65,65.41,49][Math.floor(step/16)%4],i=step%16;
      if(i%4===0)note(110,next,.12,"sine",.09);
      if(i%2===0)note(root*2,next,.17,"sawtooth",.025);
      note(root*8*[1,1.5,2,1.5,1.189,1.5,2,2.378][step%8],next,.11,"triangle",.018);
      step++;next+=.136;
    }
  }
  return {play,music};
})();

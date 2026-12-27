(() => {
  const canvas=document.getElementById("game"),ctx=canvas.getContext("2d"),$=UI.$;
  let W=0,H=0,dpr=1,last=0,game=null,keys={},touch=null,screenMode="menu";
  const BIOMES=[{name:"Plaine néon",ground:"#101d2a",accent:"#21465a",decor:"#2c7880"},{name:"Désert irradié",ground:"#292019",accent:"#59402b",decor:"#a36b3c"},{name:"Marais toxique",ground:"#101f1b",accent:"#244c37",decor:"#55a66d"},{name:"Ruines",ground:"#1b1b2b",accent:"#41415a",decor:"#777b9c"},{name:"Cristallisation",ground:"#111c30",accent:"#28496b",decor:"#48cce5"}];
  const WORLD=GameData.world;
  function resize(){dpr=Math.min(window.devicePixelRatio||1,1.5);W=canvas.clientWidth;H=canvas.clientHeight;canvas.width=Math.floor(W*dpr);canvas.height=Math.floor(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);}
  window.addEventListener("resize",resize);resize();
  function start(){
    const meta=SaveSystem.get().meta,cx=WORLD.width/2,cy=WORLD.height/2;
    const seed=(Date.now()^Math.floor(Math.random()*0xffffffff))>>>0;
    game={seed,rng:seed,player:Entities.player(cx,cy,meta),camera:{x:cx,y:cy},enemies:[],bullets:[],enemyBullets:[],mines:[],gems:[],drops:[],chests:[],particles:[],effects:[],elapsed:0,kills:0,spawn:0,bossAt:150,bosses:0,paused:false,over:false,won:false,coinsRun:0,shake:0,bonusMessage:"",bonusMessageTime:0,world:null,event:null,nextEvent:35,eventNumber:0};
    game.world=generateWorld(seed);
    game.baseSpeed=game.player.speed;game.rerolls=3+Math.floor((SaveSystem.get().meta.reroll||0)/2);game.player.nextXp=Math.ceil(game.player.nextXp*.6);Portal.start();
    screenMode="game";UI.hideAll();$("hud").classList.remove("hidden");$("touch-hint").classList.remove("hidden");last=performance.now();
  }
  function rand(){game.rng=(Math.imul(game.rng,1664525)+1013904223)>>>0;return game.rng/4294967296;}
  function generateWorld(seed){
    game.rng=seed;const cells=[],props=[],chunk=WORLD.chunk;
    for(let y=0;y<WORLD.height;y+=chunk)for(let x=0;x<WORLD.width;x+=chunk){
      const n=Math.sin((x+seed%997)*.0017)*Math.cos((y+(seed>>>8)%991)*.0013)+Math.sin((x+y)*.0007);
      const biome=BIOMES[Math.abs(Math.floor(n*7+rand()*2))%BIOMES.length];cells.push({x,y,w:chunk,h:chunk,biome});
      const count=2+Math.floor(rand()*3);for(let i=0;i<count;i++){const px=x+30+rand()*(chunk-60),py=y+30+rand()*(chunk-60),kind=rand();props.push({x:px,y:py,r:kind<.34?12+rand()*12:kind<.68?17+rand()*16:8+rand()*9,type:kind<.34?"crystal":kind<.68?"rock":"ruin",color:biome.decor,seed:rand()*6});}
    }
    const landmarks=[];for(let i=0;i<18;i++)landmarks.push({x:180+rand()*(WORLD.width-360),y:180+rand()*(WORLD.height-360),type:["antenna","crater","shrine","wreck"][Math.floor(rand()*4)],phase:rand()*6});
    return {cells,props,landmarks};
  }
  function beaconRadius(){return 115*(1+(SaveSystem.get().meta.zone||0)*.12);}
  function startEvent(){
    const type=game.eventNumber%2===0?"horde":"beacon";game.eventNumber++;
    const angle=rand()*Math.PI*2,dist=type==="horde"?210+rand()*90:300+rand()*140;
    const x=Math.max(180,Math.min(WORLD.width-180,game.player.x+Math.cos(angle)*dist)),y=Math.max(180,Math.min(WORLD.height-180,game.player.y+Math.sin(angle)*dist));
    game.event={id:game.eventNumber,type,x,y,time:0,duration:type==="horde"?58:70,kills:0,target:type==="horde"?12:0,charge:0,spawn:0,complete:false};
    game.bonusMessage=type==="horde"?"ÉVÉNEMENT : HORDE !":"ÉVÉNEMENT : BALISE À CHARGER !";game.bonusMessageTime=3;
  }
  function finishEvent(){const ev=game.event;if(!ev||ev.complete)return;ev.complete=true;game.chests.push({x:ev.x,y:ev.y,r:19,phase:0,opened:false});game.bonusMessage="ÉVÉNEMENT TERMINÉ — COFFRE DISPONIBLE";game.bonusMessageTime=3;burst(ev.x,ev.y,"#ffe16a",36,260);}
  function updateEvent(dt){
    const ev=game.event;if(!ev){if(game.elapsed>=game.nextEvent){startEvent();game.nextEvent=game.elapsed+62+rand()*18;}return;}
    if(ev.complete){if(game.elapsed-ev.finishedAt>20)game.event=null;return;}
    ev.time+=dt;
    if(ev.type==="horde"){
      ev.spawn-=dt;if(ev.spawn<=0){const count=1+(game.elapsed>240&&rand()<.35?1:0);for(let i=0;i<count;i++){const a=rand()*Math.PI*2,r=260+rand()*100;const scale=1+game.elapsed/520;const h=Entities.enemy(ev.x+Math.cos(a)*r,ev.y+Math.sin(a)*r,Systems.weightedEnemy(),scale,1+game.elapsed/1000);h.eventId=ev.id;game.enemies.push(h);}ev.spawn=Math.max(.65,1.8-game.elapsed/900);}
      if(ev.kills>=ev.target)finishEvent();
    }else{
      const d=Math.hypot(game.player.x-ev.x,game.player.y-ev.y);const m=SaveSystem.get().meta;if(d<beaconRadius())ev.charge=Math.min(1,ev.charge+dt/14*(1+(m.charge||0)*.1));else ev.charge=Math.max(0,ev.charge-dt*.018*(1-(m.decay||0)*.08));
      if(ev.charge>=1)finishEvent();
    }
    if(ev.time>ev.duration&&!ev.complete){game.bonusMessage="ÉVÉNEMENT ÉCHOUÉ";game.bonusMessageTime=2;game.event=null;}
  }
  function end(won=false){
    if(!game||game.over)return;game.over=true;game.won=won;Portal.stop();Sfx.play("over");
    const reward=Math.floor(game.kills*.12+game.elapsed/18)*(1+(SaveSystem.get().meta.fortune||0)*.05)*(1+.08*((game.player.items||{}).greed||0)),earned=Math.max(1,Math.floor(reward));
    SaveSystem.record(game.elapsed,game.kills,earned);$("hud").classList.add("hidden");$("touch-hint").classList.add("hidden");screenMode="result";UI.result(game,won,earned);
  }
  function pause(){if(screenMode!=="game")return;game.paused=true;screenMode="pause";Portal.stop();UI.show("pause");}
  function resume(){Portal.start();game.paused=false;screenMode="game";UI.hideAll();last=performance.now();}
  function levelUp(){const p=game.player;p.level++;p.xp-=p.nextXp;p.nextXp=Systems.xpNeeded(p.level);game.paused=true;screenMode="levelup";Portal.stop();Sfx.play("level");const offer=()=>UI.levelChoices(Systems.chooseUpgrades(p),pick,{left:game.rerolls,use(){if(game.rerolls>0){game.rerolls--;offer();}}});function pick(u){Systems.applyUpgrade(p,u);const gold=Systems.goldChoices(p);if(gold.length){Sfx.play("level");UI.levelChoices(gold,pick);return;}Portal.start();game.paused=false;screenMode="game";UI.hideAll();last=performance.now();}offer();}
  function cameraBounds(){const c=game.camera;return {left:c.x-W/2-80,right:c.x+W/2+80,top:c.y-H/2-80,bottom:c.y+H/2+80};}
  function spawnEnemy(){
    if(game.enemies.length>230)return;
    const c=game.camera,angle=Math.random()*Math.PI*2,dist=Math.max(W,H)*.62+50;
    const x=Math.max(25,Math.min(WORLD.width-25,c.x+Math.cos(angle)*dist)),y=Math.max(25,Math.min(WORLD.height-25,c.y+Math.sin(angle)*dist));
    const hpScale=1+game.elapsed/480+Math.pow(game.elapsed/900,2)*.12,speedScale=Math.min(2.15,1+game.elapsed/1000);
    game.enemies.push(Entities.enemy(x,y,Systems.weightedEnemy(),hpScale,speedScale));
  }
  const BOSSES=[
    {kind:"charge",name:"RAVAGEUR",color:"#ff315f",hp:1,speed:1,spikes:6,every:4},
    {kind:"volley",name:"ARTILLEUR",color:"#a78bfa",hp:.9,speed:.8,spikes:4,every:2.8},
    {kind:"summon",name:"ESSAIMEUR",color:"#7dff5c",hp:1.1,speed:.7,spikes:9,every:5},
    {kind:"colossus",name:"COLOSSE",color:"#ffb020",hp:1.9,speed:.55,spikes:3,every:4.5}
  ];
  function spawnBoss(){
    const B=BOSSES[game.bosses%BOSSES.length];
    const e=Entities.enemy(game.camera.x,Math.max(30,game.camera.y-H*.58),{id:"boss",name:B.name,role:"chaser",hp:105,speed:57,damage:22,radius:19,xp:20,color:B.color},(1+game.elapsed/350)*B.hp,(1+game.elapsed/1800)*B.speed,true);
    Object.assign(e,{color:B.color,pattern:B,timer:0,baseSpeed:e.speed});game.enemies.push(e);game.bosses++;Sfx.play("boss");
    game.bonusMessage="BOSS : "+B.name;game.bonusMessageTime=3;$("boss-warning").classList.remove("hidden");setTimeout(()=>$("boss-warning").classList.add("hidden"),2200);
  }
  function ring(e,n,speed){for(let i=0;i<n;i++){const a=i*Math.PI*2/n+e.timer;game.enemyBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:4,r:6,color:e.color,damage:11});}}
  function updateBosses(dt){
    // Les diviseurs détruits libèrent deux petits ennemis.
    for(const s of (game.spawns||[]).splice(0))for(const side of [-1,1])if(game.enemies.length<230)game.enemies.push(Entities.enemy(s.x+side*18,s.y,GameData.enemies.find(k=>k.id==="essaim"),1+game.elapsed/480,1));
    for(const e of game.enemies){
      const B=e.pattern;if(!B)continue;e.timer+=dt;e.wait=(e.wait??B.every)-dt;
      if(B.kind==="charge")e.speed=e.baseSpeed*(e.wait<.8?3.6:1);
      if(e.wait>0)continue;e.wait=B.every;
      if(B.kind==="volley")ring(e,14,200);
      if(B.kind==="colossus")ring(e,24,130);
      if(B.kind==="summon"&&game.enemies.length<200)for(let i=0;i<4;i++){const a=i*Math.PI/2;game.enemies.push(Entities.enemy(e.x+Math.cos(a)*70,e.y+Math.sin(a)*70,GameData.enemies[0],1+game.elapsed/480,1));}
    }
  }
  function burst(x,y,color,n=8,power=150){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=25+Math.random()*power;game.particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:.28+Math.random()*.42,max:.7,color,size:1.5+Math.random()*2.5});}}
  function effect(type,data){game.effects.push({type,life:data.life||.35,max:data.life||.35,...data});}
  function damageEnemy(e,amount,color){game.struck?.push(e);if(e.slowTimer>0)amount*=1+.25*uniq("cryo");if(Math.random()<.06*((game.player.items||{}).crit||0))amount*=2;game.hits=(game.hits||0)+1;e.hp-=amount;e.hitFlash=.09;if(color)burst(e.x,e.y,color,2,65);}
  function weaponStat(p,id,stat,base){
    const v=rankStat(p,id,stat,base),i=p.gold&&p.gold[id],g=i===undefined?null:GameData.gold[id][i];
    return !g||g.stat!==stat?v:g.op==="+"?v+g.value:v*g.value;
  }
  function rankStat(p,id,stat,base){const m=p.weaponMods[id]||{},n=m[stat]||0; if(stat==="damage")return base*Math.pow(1.24,n);if(stat==="cooldown")return base*Math.pow(.84,n);if(stat==="range"&&id==="lightning")return base*Math.pow(1.3,n);if(stat==="range")return base+n*18;if(stat==="targets")return base+n*2;if(stat==="count"||stat==="shots"||stat==="pierce")return base+n;if(stat==="radius"&&id==="nova")return base*Math.pow(1.28,n);if(stat==="radius"&&id==="mine")return base*Math.pow(1.25,n);if(stat==="radius"&&id==="cryo")return base*Math.pow(1.25,n);if(stat==="radius")return base*Math.pow(1.15,n);return base;}
  function droneCount(p){const l=p.weapons.drone;return l?weaponStat(p,"drone","count",GameData.weapons.drone.count+Math.floor((l-1)/2)):0;}
  function moveDrones(dt){
    const p=game.player,list=game.drones=game.drones||[],n=droneCount(p),t=game.elapsed;
    while(list.length<n)list.push({x:p.x,y:p.y,a:0,seed:list.length*2.4+Math.random()});list.length=n;
    list.forEach((d,i)=>{
      // Vol plané : position qui dérive autour du joueur, sans orbite régulière
      const base=i*Math.PI*2/n+Math.sin(t*.45+d.seed)*1.3,R=68+Math.sin(t*1.1+d.seed*3)*26;
      const tx=p.x+Math.cos(base)*R,ty=p.y+Math.sin(base)*R+Math.sin(t*3+d.seed)*7,k=Math.min(1,dt*4);
      d.x+=(tx-d.x)*k;d.y+=(ty-d.y)*k;
      const foe=Systems.nearest(d,game.enemies,GameData.weapons.drone.range),want=foe?Math.atan2(foe.y-d.y,foe.x-d.x):(game.face??-Math.PI/2);
      d.a+=Math.atan2(Math.sin(want-d.a),Math.cos(want-d.a))*Math.min(1,dt*10);
    });
  }
  function uniq(id){return game.player.weaponMods[id]?.u||0;}
  // Effets des améliorations uniques, appliqués juste après le tir de l’arme
  function special(id,def,damage,nb,nf){
    const n=uniq(id),p=game.player,hit=game.struck;game.struck=null;if(!n)return;
    for(const b of game.bullets.slice(nb)){
      if(id==="pulse"||id==="seeker")b.splash=30+22*n;
      if(id==="nova_star")b.pierce+=2*n;
      if(id==="drone"||id==="shard"){b.homing=true;b.turn=5;b.kind=undefined;}
    }
    if(id==="lightning"||id==="orbital")hit.forEach(e=>{e.slowTimer=1.5;e.slowFactor=Math.max(.3,1-.3*n);});
    if(id==="nova")hit.forEach(e=>{e.burnTimer=2;e.burnDamage=damage*.12*n;});
    if(id==="aura"&&hit.length)p.hp=Math.min(p.maxHp,p.hp+.4*n);
    if(id==="railgun"){
      const main=game.effects.slice(nf).find(e=>e.type==="railbeam");if(!main)return;
      const a=Math.atan2(main.y2-main.y1,main.x2-main.x1),len=def.range;
      for(const off of n>1?[Math.PI,Math.PI/2,-Math.PI/2]:[Math.PI]){
        const ux=Math.cos(a+off),uy=Math.sin(a+off);
        game.enemies.filter(e=>{const x=e.x-p.x,y=e.y-p.y,l=x*ux+y*uy;return l>0&&l<len&&Math.abs(x*uy-y*ux)<e.r+13;}).forEach(e=>damageEnemy(e,damage,def.color));
        effect("railbeam",{x1:p.x,y1:p.y,x2:p.x+ux*len,y2:p.y+uy*len,life:.19,color:def.color});
      }
    }
  }
  function attack(dt){
    moveDrones(dt);
    const p=game.player;
    for(const id of Object.keys(p.weapons)){
      const lvl=p.weapons[id],def=GameData.weapons[id],mods=p.weaponMods[id]||{},damage=weaponStat(p,id,"damage",def.damage)*p.damageMultiplier*Math.pow(1.06,lvl-1),rate=weaponStat(p,id,"cooldown",def.cooldown)/(p.fireRate*(1+(lvl-1)*.035));
      if(id==="blades"){
        const count=weaponStat(p,id,"count",def.count),orbit=weaponStat(p,id,"range",def.range);
        for(let i=0;i<count*(1+uniq(id));i++){const out=i>=count,a=(out?-3:4.2)*game.elapsed+i*Math.PI*2/count,x=p.x+Math.cos(a)*orbit*(out?1.7:1),y=p.y+Math.sin(a)*orbit*(out?1.7:1);for(const e of game.enemies){if(Math.hypot(e.x-x,e.y-y)<e.r+12){const key=`blade_${id}_${i}`;e[key]=(e[key]||0)-dt;if(e[key]<=0){damageEnemy(e,damage*.42*dt*9,def.color);e[key]=.16;effect("slash",{x,y,angle:a,life:.13,color:def.color});}}}}
      }else{
        p[`cd_${id}`]=(p[`cd_${id}`]??Math.random()*.25)-dt;
        if(p[`cd_${id}`]>0)continue;p[`cd_${id}`]=rate;
        const nb=game.bullets.length,nf=game.effects.length,nh=game.hits||0;game.struck=[];
        if(id==="pulse"){
          const range=weaponStat(p,id,"range",def.range),target=Systems.nearest(p,game.enemies,range);if(target){const a=Math.atan2(target.y-p.y,target.x-p.x),shots=weaponStat(p,id,"shots",def.count);
            for(let i=0;i<shots;i++){const spread=(i-(shots-1)/2)*.075,ang=a+spread;game.bullets.push({x:p.x,y:p.y,vx:Math.cos(ang)*def.speed,vy:Math.sin(ang)*def.speed,damage,color:def.color,life:1.8,r:6,trail:[],pierce:1,hitIds:[]});}effect("muzzle",{x:p.x,y:p.y,life:.12,color:def.color});}
        }else if(id==="railgun"){
          const range=weaponStat(p,id,"range",def.range),target=Systems.nearest(p,game.enemies,range);
          if(target){const a=Math.atan2(target.y-p.y,target.x-p.x),ux=Math.cos(a),uy=Math.sin(a),maxHits=weaponStat(p,id,"pierce",def.pierce),hits=game.enemies.map(e=>{const vx=e.x-p.x,vy=e.y-p.y,along=vx*ux+vy*uy,side=Math.abs(vx*uy-vy*ux);return {e,along,side};}).filter(v=>v.along>0&&v.along<range&&v.side<v.e.r+13).sort((a,b)=>a.along-b.along).slice(0,maxHits);
            const end=hits.length?hits[hits.length-1].along:range,ex=p.x+ux*end,ey=p.y+uy*end;effect("railbeam",{x1:p.x,y1:p.y,x2:ex,y2:ey,life:.19,color:def.color});effect("muzzle",{x:p.x,y:p.y,life:.16,color:def.color});
            hits.forEach(({e})=>{damageEnemy(e,damage,def.color);effect("impact",{x:e.x,y:e.y,life:.16,color:def.color});});burst(p.x+ux*24,p.y+uy*24,"#ffffff",8,110);
          }
        }else if(id==="lightning"){
          const maxTargets=weaponStat(p,id,"targets",def.count),firstRange=weaponStat(p,id,"range",def.range),chainRange=weaponStat(p,id,"range",def.chainRange),remaining=game.enemies.slice(),hit=[];let from=p;
          for(let n=0;n<maxTargets&&remaining.length;n++){let bestIndex=-1,best=Infinity;for(let i=0;i<remaining.length;i++){const d=Systems.distance(from,remaining[i]);if(d<best){best=d;bestIndex=i;}}if(bestIndex<0||best>(n===0?firstRange:chainRange))break;const target=remaining.splice(bestIndex,1)[0];damageEnemy(target,damage,def.color);effect("lightning",{x1:from.x,y1:from.y,x2:target.x,y2:target.y,life:.24,color:def.color});hit.push(target);from=target;}
        }else if(id==="nova"){
          const radius=weaponStat(p,id,"radius",def.range)+lvl*5;effect("shock",{x:p.x,y:p.y,r:radius,life:.6,color:def.color});game.enemies.forEach(e=>{if(Systems.distance(p,e)<radius){damageEnemy(e,damage,def.color);const a=Math.atan2(e.y-p.y,e.x-p.x);e.x+=Math.cos(a)*45;e.y+=Math.sin(a)*45;}});
        }else if(id==="drone"){
          const count=weaponStat(p,id,"count",def.count+Math.floor((lvl-1)/2));for(const origin of game.drones){const target=Systems.nearest(origin,game.enemies,def.range);if(target){const ang=Math.atan2(target.y-origin.y,target.x-origin.x);game.bullets.push({x:origin.x,y:origin.y,vx:Math.cos(ang)*def.speed,vy:Math.sin(ang)*def.speed,damage,color:def.color,life:1.5,r:4,trail:[],pierce:1,hitIds:[]});effect("muzzle",{x:origin.x,y:origin.y,life:.1,color:def.color});}}
        }else if(id==="mine"){
          const count=weaponStat(p,id,"count",def.count+Math.floor((lvl-1)/3));for(let i=0;i<count;i++){const a=rand()*Math.PI*2,r=35+rand()*45;game.mines.push({x:p.x+Math.cos(a)*r,y:p.y+Math.sin(a)*r,damage,radius:weaponStat(p,id,"radius",def.radius),life:9,color:def.color,armed:.45});}
        }else if(id==="cryo"){
          const radius=weaponStat(p,id,"radius",def.radius),slow=Math.max(.2,def.slow-(mods.slow||0)*.08);
          effect("cryo",{x:p.x,y:p.y,r:radius,life:.62,color:def.color});
          game.enemies.forEach(e=>{if(Systems.distance(p,e)<radius){damageEnemy(e,damage,def.color);e.slowTimer=3.2;e.slowFactor=Math.min(e.slowFactor||1,slow);effect("frost-hit",{x:e.x,y:e.y,life:.3,color:def.color});}});
        }else if(id==="seeker"){
          const count=weaponStat(p,id,"count",def.count),speed=def.speed*(1+(mods.speed||0)*.2);
          for(let i=0;i<count;i++){const target=Systems.nearest(p,game.enemies,def.range);if(!target)break;const a=Math.atan2(target.y-p.y,target.x-p.x)+(i-(count-1)/2)*.12;game.bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,damage,color:def.color,life:3.2,r:7,trail:[],pierce:1,hitIds:[],homing:true,turn:5.2});}
          effect("muzzle",{x:p.x,y:p.y,life:.16,color:def.color});
        }else if(id==="nova_star"||id==="shard"){
          const t=Systems.nearest(p,game.enemies,def.range);
          if(t){const n=weaponStat(p,id,"count",def.count),aim=Math.atan2(t.y-p.y,t.x-p.x);
            for(let i=0;i<n;i++){const a=id==="shard"?aim+(i-(n-1)/2)*.11:aim+i*Math.PI*2/n;game.bullets.push({x:p.x,y:p.y,vx:Math.cos(a)*430,vy:Math.sin(a)*430,damage,color:def.color,life:def.range/430,r:4,kind:id==="shard"?"shard":"star",trail:[],pierce:1,hitIds:[]});}}
        }else if(id==="aura"){
          const R=weaponStat(p,id,"radius",def.range),near=game.enemies.filter(e=>Math.hypot(e.x-p.x,e.y-p.y)<R+e.r);
          near.forEach(e=>damageEnemy(e,damage,def.color));effect("aura",{x:p.x,y:p.y,r:R,life:.45,color:def.color});
        }else if(id==="orbital"){
          const seen=game.enemies.filter(e=>Math.abs(e.x-p.x)<W/2&&Math.abs(e.y-p.y)<H/2);
          for(let i=0,n=weaponStat(p,id,"count",def.count);i<n&&seen.length;i++){const t=seen.splice(Math.random()*seen.length|0,1)[0],R=weaponStat(p,id,"radius",def.range);
            game.enemies.forEach(e=>{if(Math.hypot(e.x-t.x,e.y-t.y)<R+e.r)damageEnemy(e,damage,def.color);});effect("strike",{x:t.x,y:t.y,r:R,life:.6,color:def.color});}
        }else if(id==="prism"){
          // Prisme : chaque éventail vise des ennemis ; avec l’amélioration, les rayons qui touchent se redivisent.
          const first=Systems.nearest(p,game.enemies,def.range);
          if(first){
            const each=Math.ceil(weaponStat(p,id,"pierce",def.pierce)/2),len=320,used=new Set([first]);
            const burn=(e,dmg)=>{damageEnemy(e,dmg,def.color);e.burnTimer=1.6;e.burnDamage=dmg*.12;};
            const fan=(from,base,level,dmg)=>{
              const targets=game.enemies.filter(e=>!used.has(e)&&e.hp>0&&Math.hypot(e.x-from.x,e.y-from.y)<len).sort((a,b)=>Systems.distance(from,a)-Systems.distance(from,b)).slice(0,3);
              targets.forEach(t=>used.add(t));
              ["#ff5cc8","#ffe83d","#4dffd2"].forEach((color,i)=>{
                // Vise une cible ; sinon reste en éventail
                const t=targets[i],angle=t?Math.atan2(t.y-from.y,t.x-from.x):base+(i-1)*.7,ux=Math.cos(angle),uy=Math.sin(angle);
                const hits=game.enemies.map(e=>({e,along:(e.x-from.x)*ux+(e.y-from.y)*uy,side:Math.abs((e.x-from.x)*uy-(e.y-from.y)*ux)})).filter(v=>v.e!==from&&v.along>0&&v.along<len&&v.side<v.e.r+15).sort((a,b)=>a.along-b.along).slice(0,each);
                hits.forEach(v=>burn(v.e,dmg));
                effect("prismbeam",{x1:from.x,y1:from.y,base,off:Math.atan2(Math.sin(angle-base),Math.cos(angle-base)),len,life:.5,color,thin:1/(1+level*.9)});
                if(t&&level<(mods.depth||0))fan(t,angle,level+1,dmg*.7);
              });
            };
            effect("prismbeam",{x1:p.x,y1:p.y,x2:first.x,y2:first.y,main:true,life:.42,color:"#ffe83d"});burn(first,damage);
            fan(first,Math.atan2(first.y-p.y,first.x-p.x),0,damage);
          }
        }
        special(id,def,damage,nb,nf);
        // Son seulement si un projectile ou un rayon est parti, ou si un ennemi a été touché.
        if(game.bullets.length>nb||(game.hits||0)>nh||game.effects.slice(nf).some(e=>e.type==="railbeam"||e.type==="prismbeam"))Sfx.play("shot");
      }
    }
  }
  function applyBonus(drop){
    const p=game.player,b=drop.bonus;Sfx.play("bonus");
    if(b.id==="heal")p.hp=Math.min(p.maxHp,p.hp+35);
    if(b.id==="overdrive")p.buffs.overdrive=Math.max(p.buffs.overdrive||0,b.duration);
    if(b.id==="magnet")p.buffs.magnet=Math.max(p.buffs.magnet||0,b.duration); // Aimant temporaire : attire toute l’expérience de la carte.
    if(b.id==="shield"){p.buffs.shield=Math.max(p.buffs.shield||0,b.duration);p.shield=1;}
    if(b.id==="bomb"){
      effect("nova",{x:p.x,y:p.y,r:560,life:.65,color:b.color});
      game.enemies.forEach(e=>{if(Systems.distance(p,e)<560)damageEnemy(e,85*(1+game.elapsed/900),b.color);});
    }
    game.bonusMessage=`BONUS : ${b.name.toUpperCase()}`;game.bonusMessageTime=1.5;burst(drop.x,drop.y,b.color,18,190);
  }
  function dash(){
    if(screenMode!=="game"||!game||game.dashWait>0)return;
    game.dashTime=.18;game.dashWait=2.5*(1-.05*((game.player.items||{}).dashc||0));game.player.invuln=Math.max(game.player.invuln,.25);Sfx.play("dash");
  }
  const dashButton=document.createElement("button");dashButton.type="button";dashButton.textContent="DASH (Espace)";
  dashButton.style.cssText="position:fixed;right:10px;bottom:58px;z-index:40;padding:16px 18px;background:#0b1422;color:#eaffff;border:2px solid #35eaff;border-radius:12px;touch-action:none;display:none";
  dashButton.addEventListener("pointerdown",e=>{e.preventDefault();dash();});document.body.appendChild(dashButton);
  function update(dt){
    if(!game||game.paused||game.over)return;
    const p=game.player;game.elapsed+=dt;const lv=id=>(p.items&&p.items[id])||0;p.hp=Math.min(p.maxHp,p.hp+(.6*lv("regen")+.2*(SaveSystem.get().meta.regenm||0))*dt);
    if(game.elapsed>=game.bossAt){spawnBoss();game.bossAt+=210;}
    updateEvent(dt);updateBosses(dt);
    game.spawn-=dt;const interval=Math.max(.24,.96-game.elapsed/1050);
    const cap=Math.min(190,120+game.elapsed*.2);
    if(game.spawn<=0&&game.enemies.length<cap){spawnEnemy();const extra=Math.min(3,Math.floor(game.elapsed/210));for(let i=0;i<extra;i++)if(rand()<.48)spawnEnemy();game.spawn=interval;}
    let dx=0,dy=0;if(keys.KeyW||keys.ArrowUp||keys.KeyZ)dy--;if(keys.KeyS||keys.ArrowDown)dy++;if(keys.KeyA||keys.ArrowLeft||keys.KeyQ)dx--;if(keys.KeyD||keys.ArrowRight)dx++;if(touch){dx+=touch.x;dy+=touch.y;}
    const len=Math.hypot(dx,dy)||1;p.moveX=dx/len;p.moveY=dy/len;
    game.moving=!!(dx||dy);if(game.moving)game.face=Math.atan2(dy,dx);
    game.dashWait=Math.max(0,(game.dashWait||0)-dt);
    if(game.dashTime>0){game.dashTime-=dt;dx=Math.cos(game.face??-Math.PI/2);dy=Math.sin(game.face??-Math.PI/2);burst(p.x,p.y,"#8befff",2,40);}
    const moveSpeed=Math.min(p.speed,game.baseSpeed*2)*(p.buffs.overdrive>0?1.35:1)*(1+.04*lv("boots"))*(game.dashTime>0?3.8:1);
    p.x=Math.max(p.r,Math.min(WORLD.width-p.r,p.x+dx/len*moveSpeed*dt));p.y=Math.max(p.r,Math.min(WORLD.height-p.r,p.y+dy/len*moveSpeed*dt));
    game.camera.x+=(p.x-game.camera.x)*Math.min(1,dt*7.5);game.camera.y+=(p.y-game.camera.y)*Math.min(1,dt*7.5);
    p.invuln=Math.max(0,p.invuln-dt);for(const id of Object.keys(p.buffs))p.buffs[id]=Math.max(0,p.buffs[id]-dt);p.shield=p.buffs.shield>0?1:0;
    attack(dt);
    game.bullets.forEach(b=>{if(b.homing){const target=Systems.nearest(b,game.enemies,950);if(target){const desired=Math.atan2(target.y-b.y,target.x-b.x),current=Math.atan2(b.vy,b.vx);let delta=Math.atan2(Math.sin(desired-current),Math.cos(desired-current));const angle=current+Math.max(-b.turn*dt,Math.min(b.turn*dt,delta)),speed=Math.hypot(b.vx,b.vy);b.vx=Math.cos(angle)*speed;b.vy=Math.sin(angle)*speed;}}b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;b.trail.push({x:b.x,y:b.y});if(b.trail.length>6)b.trail.shift();for(const e of game.enemies){if((b.pierce||1)>0&&!b.hitIds.includes(e)&&Systems.distance(b,e)<e.r+b.r){damageEnemy(e,b.damage,b.color);b.hitIds.push(e);b.pierce--;if(b.splash){for(const o of game.enemies)if(o!==e&&Systems.distance(b,o)<b.splash+o.r)damageEnemy(o,b.damage*.4,b.color);effect("boom",{x:b.x,y:b.y,r:b.splash,life:.3,color:b.color});}effect("impact",{x:b.x,y:b.y,life:.16,color:b.color});}}});
    game.bullets=game.bullets.filter(b=>b.life>0&&b.pierce>0);
    game.enemies.forEach(e=>{
      const vx=p.x-e.x,vy=p.y-e.y,d=Math.hypot(vx,vy)||1,a=Math.atan2(vy,vx);let mx=Math.cos(a),my=Math.sin(a);
      if(e.role==="shooter"){
        if(d>e.range+35){}else if(d<e.range-55){mx=-mx;my=-my;}else{mx*=.12;my*=.12;}
        e.shootTimer-=dt;if(e.shootTimer<=0&&d<850){e.shootTimer=e.fireRate/(1+game.elapsed/2400);const sa=Math.atan2(p.y-e.y,p.x-e.x);game.enemyBullets.push({x:e.x,y:e.y,vx:Math.cos(sa)*e.projectileSpeed*(1+game.elapsed/3600),vy:Math.sin(sa)*e.projectileSpeed*(1+game.elapsed/3600),damage:e.damage,color:e.color,life:3,r:5});effect("muzzle",{x:e.x,y:e.y,life:.12,color:e.color});}
      }
      e.slowTimer=Math.max(0,(e.slowTimer||0)-dt);const slow=e.slowTimer>0?(e.slowFactor||.5):1;e.x+=mx*e.speed*slow*dt;e.y+=my*e.speed*slow*dt;if(e.slowTimer<=0)e.slowFactor=1;if(e.burnTimer>0){e.burnTimer-=dt;e.burnTick=(e.burnTick||0)-dt;if(e.burnTick<=0){e.hp-=e.burnDamage||0;e.burnTick=.35;burst(e.x,e.y,"#f4ff91",1,20);}}e.hitFlash=Math.max(0,e.hitFlash-dt);
      if(p.shield&&Systems.distance(p,e)<p.r+e.r+14){if(!e.boss){const a=Math.atan2(e.y-p.y,e.x-p.x);e.x=p.x+Math.cos(a)*(p.r+e.r+16);e.y=p.y+Math.sin(a)*(p.r+e.r+16);}}else if(Systems.distance(p,e)<p.r+e.r&&p.invuln<=0){if(!p.shield)p.hp-=e.damage*(1+game.elapsed/1800)*(1-.06*lv("armor"))*(1-.02*(SaveSystem.get().meta.armorm||0));p.invuln=.48;Sfx.play("hurt");game.shake=5;if(lv("thorns"))game.enemies.forEach(o=>{if(Systems.distance(p,o)<120)damageEnemy(o,25*lv("thorns"),"#ff8fb1");});burst(p.x,p.y,"#ff527f",8);}
    });
    game.mines.forEach(m=>{m.life-=dt;m.armed-=dt;const target=game.enemies.find(e=>Systems.distance(m,e)<m.radius*.48+e.r);if(m.armed<=0&&target){effect("boom",{x:m.x,y:m.y,r:m.radius,life:.45,color:m.color});game.enemies.forEach(e=>{if(Systems.distance(m,e)<m.radius)damageEnemy(e,m.damage,m.color);});m.life=0;for(let i=0,q=4*uniq("mine");i<q;i++){const a=i*Math.PI*2/q;game.bullets.push({x:m.x,y:m.y,vx:Math.cos(a)*380,vy:Math.sin(a)*380,damage:m.damage*.35,color:m.color,life:.7,r:4,kind:"shard",trail:[],pierce:1,hitIds:[]});}}});game.mines=game.mines.filter(m=>m.life>0);
    game.enemyBullets.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(p.shield&&Systems.distance(p,b)<p.r+b.r+14)b.life=0;else if(Systems.distance(p,b)<p.r+b.r&&p.invuln<=0){if(!p.shield)p.hp-=b.damage*(1+game.elapsed/1800)*(1-.06*lv("armor"))*(1-.02*(SaveSystem.get().meta.armorm||0));p.invuln=.48;Sfx.play("hurt");b.life=0;game.shake=4;burst(p.x,p.y,"#ff527f",6);}});
    game.enemyBullets=game.enemyBullets.filter(b=>b.life>0).slice(-200);if(game.particles.length>(lowFx?80:200))game.particles.splice(0,game.particles.length-(lowFx?80:200));if(game.effects.length>60)game.effects.splice(0,game.effects.length-60);
    game.enemies=game.enemies.filter(e=>{
      if(e.hp<=0){game.kills++;if(e.type==="diviseur"&&!e.boss)(game.spawns=game.spawns||[]).push({x:e.x,y:e.y});if(e.pattern)Goals.boss(game,e.pattern.kind);p.hp=Math.min(p.maxHp,p.hp+.2*((p.items||{}).siphon||0));Sfx.play("kill");if(game.event&&game.event.type==="horde"&&!game.event.complete&&e.eventId===game.event.id)game.event.kills++;game.gems.push({x:e.x,y:e.y,value:e.boss?20:e.xp,color:e.boss?"#ff4e83":"#37e9ff",r:e.boss?8:5});if(e.boss)game.coinsRun+=20;
        if(Math.random()<(e.boss?.95:.105)){const bonus=GameData.bonuses[Math.floor(Math.random()*GameData.bonuses.length)];game.drops.push({x:e.x,y:e.y,bonus,r:10,phase:Math.random()*6});}
        burst(e.x,e.y,e.color,e.boss?28:8);return false;}return true;
    });
    const globalMagnet=p.buffs.magnet>0;
    game.gems.forEach(g=>{const d=Systems.distance(p,g);if(globalMagnet||d<p.pickupRange){const pull=globalMagnet?Math.min(1,dt*3.4):Math.min(1,(d<35?560:260)*dt/Math.max(1,d));g.x+=(p.x-g.x)*pull;g.y+=(p.y-g.y)*pull;}});
    game.gems=game.gems.filter(g=>{if(Systems.distance(p,g)<p.r+g.r+4){p.xp+=g.value*(1+.05*(SaveSystem.get().meta.xp||0))*(1+.08*((p.items&&p.items.xp)||0));Sfx.play("gem");game.coinsRun+=g.value;burst(g.x,g.y,g.color,3,60);return false;}return true;});
    game.drops.forEach(d=>d.phase+=dt*3);game.drops=game.drops.filter(d=>{if(Systems.distance(p,d)<p.r+d.r+5){applyBonus(d);return false;}return true;});
    game.chests.forEach(c=>c.phase+=dt*2);game.chests=game.chests.filter(c=>{if(!c.opened&&Systems.distance(p,c)<p.r+c.r+12){c.opened=true;const bonus=GameData.bonuses[Math.floor(rand()*GameData.bonuses.length)];applyBonus({x:c.x,y:c.y,bonus});p.hp=Math.min(p.maxHp,p.hp+18);game.coinsRun+=25;game.bonusMessage="COFFRE OUVERT : + BONUS + SOIN + 25 CRÉDITS";game.bonusMessageTime=2.8;return false;}return true;});
    if(game.event&&game.event.complete)game.event.finishedAt=game.event.finishedAt||game.elapsed;
    if(p.xp>=p.nextXp)levelUp();if(p.hp<=0)end(false);
    game.particles.forEach(a=>{a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt;a.vx*=.965;a.vy*=.965;});game.particles=game.particles.filter(a=>a.life>0);
    game.effects.forEach(e=>e.life-=dt);game.effects=game.effects.filter(e=>e.life>0);
    game.bonusMessageTime=Math.max(0,game.bonusMessageTime-dt);game.shake=Math.max(0,game.shake-dt*20);if(!(game.hudAt>game.elapsed)){game.hudAt=game.elapsed+.12;UI.hud(game);}
  }
  function tint(o,base){
    if(!(game.player.buffs.overdrive>0))return base;
    o.tintSeed??=Math.floor(Math.random()*360);
    return ["#ff3df2","#35eaff","#7dff5c","#ffe83d","#ff6b3d","#8f6bff"][(o.tintSeed+Math.floor(game.elapsed*3)*5)%6];
  }
  const orbs={};
  function orb(color,r){
    const key=color+r;if(orbs[key])return orbs[key];
    const c=document.createElement("canvas");c.width=c.height=r*6;const g=c.getContext("2d");
    g.shadowBlur=12;g.shadowColor=color;g.fillStyle=color;g.beginPath();g.arc(r*3,r*3,r,0,Math.PI*2);g.fill();
    g.shadowBlur=0;g.fillStyle="#fff";g.beginPath();g.arc(r*3,r*3,r*.4,0,Math.PI*2);g.fill();
    return orbs[key]=c;
  }
  function drawBackground(){
    ctx.fillStyle="#080e1d";ctx.fillRect(0,0,W,H);if(!game)return;
    const c=game.camera,left=c.x-W/2-100,top=c.y-H/2-100,right=c.x+W/2+100,bottom=c.y+H/2+100;
    ctx.save();ctx.translate(W/2-c.x,H/2-c.y);
    ctx.fillStyle="#0b1422";ctx.fillRect(0,0,WORLD.width,WORLD.height);
    Scenery.floor(ctx,game.world.cells,left,top,right,bottom);
    game.world.props.forEach(o=>{if(o.x>left-35&&o.x<right+35&&o.y>top-35&&o.y<bottom+35)Scenery.prop(ctx,o);});
    game.world.landmarks.forEach(l=>{if(l.x>left-100&&l.x<right+100&&l.y>top-100&&l.y<bottom+100)Scenery.landmark(ctx,l,game.elapsed);});
    ctx.strokeStyle="rgba(37,230,255,.55)";ctx.lineWidth=9;ctx.strokeRect(0,0,WORLD.width,WORLD.height);ctx.restore();
  }
  function draw(){
    ctx.clearRect(0,0,W,H);drawBackground();if(!game)return;
    ctx.save();if(game.shake)ctx.translate((Math.random()-.5)*game.shake,(Math.random()-.5)*game.shake);
    ctx.save();ctx.translate(Math.round((W/2-game.camera.x)*dpr)/dpr,Math.round((H/2-game.camera.y)*dpr)/dpr);
    game.gems.forEach(g=>{ctx.save();ctx.shadowBlur=0;ctx.shadowColor=g.color;ctx.fillStyle=g.color;ctx.beginPath();ctx.moveTo(g.x,g.y-g.r);ctx.lineTo(g.x+g.r,g.y);ctx.lineTo(g.x,g.y+g.r);ctx.lineTo(g.x-g.r,g.y);ctx.closePath();ctx.fill();ctx.restore();});
    game.chests.forEach(c=>{ctx.save();ctx.translate(c.x,c.y);ctx.shadowBlur=24;ctx.shadowColor="#ffe16a";ctx.fillStyle="#8a5726";ctx.strokeStyle="#ffe16a";ctx.lineWidth=3;ctx.fillRect(-16,-11,32,23);ctx.strokeRect(-16,-11,32,23);ctx.fillStyle="#ffe16a";ctx.fillRect(-3,-11,6,23);ctx.restore();});
    if(game.event&&!game.event.complete){const ev=game.event;ctx.save();ctx.strokeStyle=ev.type==="horde"?"#ff557e":"#35eaff";ctx.lineWidth=4;ctx.setLineDash([12,8]);if(ev.type!=="horde"){ctx.beginPath();ctx.arc(ev.x,ev.y,beaconRadius(),0,Math.PI*2);ctx.stroke();}ctx.setLineDash([]);ctx.fillStyle=ctx.strokeStyle;ctx.font="bold 16px Arial";ctx.textAlign="center";ctx.fillText(ev.type==="horde"?`HORDE ${ev.kills}/${ev.target}`:`BALISE ${Math.floor(ev.charge*100)}%`,ev.x,ev.y-135);ctx.restore();}
    game.drops.forEach(d=>{const b=d.bonus,pulse=1+Math.sin(d.phase)*.15;ctx.save();ctx.translate(d.x,d.y);ctx.scale(pulse,pulse);ctx.shadowBlur=22;ctx.shadowColor=b.color;ctx.strokeStyle=b.color;ctx.lineWidth=2;ctx.fillStyle="rgba(10,20,40,.9)";ctx.beginPath();ctx.arc(0,0,11,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.fillStyle=b.color;ctx.font="bold 13px Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillText(b.icon,0,1);ctx.restore();});
    game.bullets.forEach(b=>{if(b.kind){FX.shot(ctx,b,game.elapsed);return;}ctx.save();ctx.strokeStyle=b.color;ctx.globalAlpha=b.homing?.65:.35;ctx.lineWidth=b.homing?5:4;ctx.beginPath();ctx.moveTo(b.x-b.vx*(b.homing?.045:.025),b.y-b.vy*(b.homing?.045:.025));ctx.lineTo(b.x,b.y);ctx.stroke();ctx.globalAlpha=1;ctx.shadowBlur=game.bullets.length>15?0:12;ctx.shadowColor=b.color;ctx.fillStyle=b.color;if(b.homing){ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(b.vy,b.vx));ctx.beginPath();ctx.moveTo(10,0);ctx.lineTo(-7,-5);ctx.lineTo(-4,0);ctx.lineTo(-7,5);ctx.closePath();ctx.fill();}else{ctx.beginPath();ctx.arc(b.x,b.y,b.r,0,Math.PI*2);ctx.fill();}ctx.restore();});
    game.enemyBullets.forEach(o=>{if(Math.abs(o.x-game.player.x)<W&&Math.abs(o.y-game.player.y)<H)ctx.drawImage(orb(o.color,o.r),o.x-o.r*3,o.y-o.r*3);});
    game.mines.forEach(m=>FX.mine(ctx,m,game.elapsed));
    game.enemies.forEach(e=>{ctx.save();ctx.shadowBlur=e.boss?24:0;const col=tint(e,e.color);ctx.shadowColor=col;ctx.fillStyle=e.hitFlash>0?"#ffffff":col;ctx.translate(e.x,e.y);Scenery.enemy(ctx,e,ctx.fillStyle,Math.atan2(game.player.y-e.y,game.player.x-e.x),game.elapsed);if(e.boss){ctx.fillStyle="#fff";ctx.fillRect(-35,-e.r-15,70,5);ctx.fillStyle="#ff315f";ctx.fillRect(-35,-e.r-15,70*Math.max(0,e.hp/e.maxHp),5);}ctx.restore();});
    const p=game.player;
    if(p.weapons.blades){const n=weaponStat(p,"blades","count",GameData.weapons.blades.count),R=weaponStat(p,"blades","range",GameData.weapons.blades.range);for(let i=0;i<n;i++){FX.blade(ctx,p.x,p.y,R,game.elapsed*4.2+i*Math.PI*2/n,GameData.weapons.blades.color);if(uniq("blades"))FX.blade(ctx,p.x,p.y,R*1.7,-game.elapsed*3+(i+n)*Math.PI*2/n,GameData.weapons.blades.color);}}
    for(const d of p.weapons.drone?game.drones||[]:[]){
      ctx.save();ctx.translate(d.x,d.y);ctx.rotate(d.a);const col=GameData.weapons.drone.color;
      const shape=(pts,fill)=>{ctx.fillStyle=fill;ctx.beginPath();pts.forEach(([x,y],i)=>ctx[i?"lineTo":"moveTo"](x,y));ctx.closePath();ctx.fill();ctx.stroke();};
      ctx.strokeStyle=col;ctx.lineWidth=1.4;ctx.shadowBlur=8;ctx.shadowColor=col;
      ctx.fillStyle="#fff";ctx.fillRect(-13-Math.random()*4,-2,6,4);
      shape([[1,-3],[-6,-11],[-10,-10],[-6,-3]],"#12301c");shape([[1,3],[-6,11],[-10,10],[-6,3]],"#12301c");
      shape([[13,0],[3,-4],[-7,-4],[-9,0],[-7,4],[3,4]],"#1d4a2b");shape([[7,0],[1,-2],[-2,0],[1,2]],col);
      ctx.restore();
    }
    game.effects.forEach(e=>{const k=1-e.life/e.max;ctx.save();ctx.globalAlpha=Math.max(0,1-k);ctx.strokeStyle=e.color;ctx.fillStyle=e.color;ctx.shadowBlur=18;ctx.shadowColor=e.color;ctx.lineWidth=e.type==="lightning"?3:2;
      if(FX.effect(ctx,e,k)){}else if(e.type==="cryo-old"){ctx.globalAlpha*=.25;ctx.fillStyle=e.color;ctx.beginPath();ctx.arc(e.x,e.y,e.r*k,0,Math.PI*2);ctx.fill();ctx.globalAlpha=Math.max(0,1-k);ctx.lineWidth=5;ctx.beginPath();ctx.arc(e.x,e.y,e.r*k,0,Math.PI*2);ctx.stroke();}
      else if(e.type==="prismbeam"){
        const fade=Math.min(1,(1-k)*2.2);ctx.shadowBlur=0;ctx.lineCap="round";ctx.globalCompositeOperation="lighter";
        let x2=e.x2,y2=e.y2;
        // Les trois rayons s'ouvrent en éventail depuis le cristal
        if(!e.main){const q=e.base+e.off*Math.min(1,k*2.5);x2=e.x1+Math.cos(q)*e.len;y2=e.y1+Math.sin(q)*e.len;}
        const dx=x2-e.x1,dy=y2-e.y1,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
        const beam=(w,al,col)=>{const thin=e.thin||1;w*=thin;ctx.globalAlpha=al*fade*thin;ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(e.x1+nx*w,e.y1+ny*w);ctx.lineTo(x2,y2);ctx.lineTo(e.x1-nx*w,e.y1-ny*w);ctx.fill();};
        if(e.main){ctx.strokeStyle=e.color;for(const [w,al] of [[14,.2],[7,.5]]){ctx.globalAlpha=al*fade;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(x2,y2);ctx.stroke();}
          ctx.strokeStyle="#fff";ctx.globalAlpha=fade;ctx.lineWidth=2.5;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(x2,y2);ctx.stroke();}
        else{beam(11,.3,e.color);beam(5,.85,e.color);beam(1.5,1,"#fff");}
        // Impulsions d'énergie qui parcourent le rayon
        ctx.fillStyle="#fff";for(let i=0;i<3;i++){const u=(k*2.2+i/3)%1;ctx.globalAlpha=fade*(1-u*.5);ctx.beginPath();ctx.arc(e.x1+dx*u,e.y1+dy*u,4.5-u*2,0,Math.PI*2);ctx.fill();}
        if(e.main){ctx.translate(x2,y2);ctx.rotate(k*5);ctx.globalAlpha=fade;ctx.strokeStyle="#fff";ctx.lineWidth=2;
          for(const s of [16,9]){ctx.beginPath();for(let i=0;i<3;i++){const q=i*2.094+(s<10?Math.PI:0);ctx.lineTo(Math.cos(q)*s,Math.sin(q)*s);}ctx.closePath();ctx.stroke();}}
      }
      else if(e.type==="aura"){ctx.shadowBlur=0;ctx.globalAlpha=.09*(1-k);ctx.beginPath();ctx.arc(e.x,e.y,e.r,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1-k;for(let i=0;i<10;i++){const q=i*2.4+game.elapsed,d=e.r*(.35+((i*.37+k)%1)*.65);ctx.fillRect(e.x+Math.cos(q)*d,e.y+Math.sin(q)*d,3,3);}}
      else if(e.type==="frost-hit"){ctx.lineWidth=3;ctx.beginPath();ctx.arc(e.x,e.y,8+22*k,0,Math.PI*2);ctx.stroke();}
      else if(e.type==="railbeam"){ctx.lineCap="round";ctx.shadowBlur=34;ctx.shadowColor=e.color;ctx.strokeStyle=e.color;ctx.globalAlpha=Math.max(0,1-k)*.42;ctx.lineWidth=17*(1-k)+2;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(e.x2,e.y2);ctx.stroke();ctx.globalAlpha=Math.max(0,1-k);ctx.strokeStyle="#ffffff";ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.moveTo(e.x1,e.y1);ctx.lineTo(e.x2,e.y2);ctx.stroke();}
      else if(e.type==="lightning"){ctx.beginPath();ctx.moveTo(e.x1,e.y1);const mx=(e.x1+e.x2)/2,my=(e.y1+e.y2)/2;ctx.lineTo(mx+(Math.random()-.5)*25,my+(Math.random()-.5)*25);ctx.lineTo(e.x2,e.y2);ctx.stroke();}
      else if(e.type==="nova"){ctx.beginPath();ctx.arc(e.x,e.y,e.r*k,0,Math.PI*2);ctx.stroke();}
      else if(e.type==="slash"){ctx.beginPath();ctx.arc(e.x,e.y,18,-.8,.8);ctx.stroke();}
      else if(e.type==="muzzle"||e.type==="impact"){ctx.beginPath();ctx.arc(e.x,e.y,5+14*k,0,Math.PI*2);ctx.stroke();}
      ctx.restore();});
    const skin=GameData.skins[p.skin]||GameData.skins.default;ctx.save();ctx.translate(p.x,p.y);ctx.shadowBlur=28;const pc=tint(p,skin.color);ctx.shadowColor=p.shield?"#ffe16a":pc;ctx.fillStyle=p.invuln>0?"#ffffff":pc;ctx.strokeStyle="#eaffff";ctx.lineWidth=1.5;ctx.save();ctx.rotate(game.face??-Math.PI/2);Ships.draw(ctx,p.skin,p.r,ctx.fillStyle,skin.core,game.elapsed,game.moving);ctx.restore();if(p.shield&&(p.buffs.shield>2||Math.floor(game.elapsed*6)%2)){ctx.strokeStyle="#ffe16a";ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,p.r+8+Math.sin(game.elapsed*8)*2,0,Math.PI*2);ctx.stroke();}ctx.restore();
    game.particles.forEach(a=>{ctx.globalAlpha=Math.max(0,a.life/a.max);ctx.fillStyle=a.color;ctx.fillRect(a.x,a.y,a.size||3,a.size||3);});ctx.globalAlpha=1;ctx.restore();ctx.restore();
    if(game.event&&!game.event.complete){ctx.save();ctx.fillStyle="rgba(5,12,25,.78)";ctx.fillRect(W/2-150,H-58,300,42);ctx.fillStyle=game.event.type==="horde"?"#ff7292":"#35eaff";ctx.font="bold 13px Arial";ctx.textAlign="center";ctx.fillText(game.event.type==="horde"?`HORDE : ${game.event.kills}/${game.event.target}`:`BALISE : ${Math.floor(game.event.charge*100)}%`,W/2,H-32);ctx.restore();}
    if(game.bonusMessageTime>0){ctx.save();ctx.globalAlpha=Math.min(1,game.bonusMessageTime*2);ctx.fillStyle="#ffe16a";ctx.font="900 16px Arial";ctx.textAlign="center";ctx.shadowBlur=15;ctx.shadowColor="#ffe16a";ctx.fillText(game.bonusMessage,W/2,H*.22);ctx.restore();}
    if(touch){ctx.strokeStyle="rgba(37,230,255,.35)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(touch.cx,touch.cy,42,0,Math.PI*2);ctx.stroke();ctx.fillStyle="rgba(37,230,255,.35)";ctx.beginPath();ctx.arc(touch.cx+touch.x*27,touch.cy+touch.y*27,15,0,Math.PI*2);ctx.fill();}
  }
  // Si les images ralentissent, les halos sont coupés automatiquement.
  let frameAvg=16,prevFrame=0,lowFx=false;
  const blur=Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype,"shadowBlur");
  Object.defineProperty(ctx,"shadowBlur",{set(v){blur.set.call(ctx,lowFx?0:v);}});
  function loop(now){const dt=Math.min(.05,(now-last)/1000||0);last=now;if(screenMode==="game"){update(dt);frameAvg+=((now-prevFrame||16)-frameAvg)*.05;lowFx=lowFx?frameAvg>18:frameAvg>22;}prevFrame=now;Goals.tick(game,screenMode);Build.update(game,screenMode);Sfx.music(screenMode==="game"||screenMode==="levelup");dashButton.style.display=screenMode==="game"?"block":"none";dashButton.style.opacity=game&&game.dashWait>0?.4:1;draw();requestAnimationFrame(loop);}requestAnimationFrame(loop);
  window.addEventListener("keydown",e=>{keys[e.code]=true;if(screenMode==="game"&&/^(Space|Shift)/.test(e.code)){e.preventDefault();if(!e.repeat)dash();}if(e.code==="Escape"){e.preventDefault();if(screenMode==="game")pause();else if(screenMode==="pause")resume();}});window.addEventListener("keyup",e=>keys[e.code]=false);
  canvas.addEventListener("pointerdown",e=>{if(e.pointerType==="touch"||e.pointerType==="pen"){const r=canvas.getBoundingClientRect();touch={id:e.pointerId,cx:e.clientX-r.left,cy:e.clientY-r.top,x:0,y:0};canvas.setPointerCapture(e.pointerId);}});
  canvas.addEventListener("pointermove",e=>{if(touch&&touch.id===e.pointerId){const r=canvas.getBoundingClientRect(),dx=e.clientX-r.left-touch.cx,dy=e.clientY-r.top-touch.cy,l=Math.hypot(dx,dy)||1;touch.x=Math.max(-1,Math.min(1,dx/Math.max(42,l)));touch.y=Math.max(-1,Math.min(1,dy/Math.max(42,l)));}});
  const stopTouch=e=>{if(touch&&touch.id===e.pointerId)touch=null;};canvas.addEventListener("pointerup",stopTouch);canvas.addEventListener("pointercancel",stopTouch);
  document.querySelectorAll("[data-shop-category]").forEach(b=>b.addEventListener("click",()=>UI.setShopCategory(b.dataset.shopCategory)));
  $("start-btn").onclick=start;$("upgrades-btn").onclick=()=>UI.shop();$("how-btn").onclick=()=>UI.show("help");$("shop-back").onclick=UI.menu;$("help-back").onclick=UI.menu;$("resume-btn").onclick=resume;$("quit-btn").onclick=()=>{if(game){game.paused=false;end(false);}};$("again-btn").onclick=()=>{game=null;$("hud").classList.add("hidden");UI.menu();};UI.menu();
})();

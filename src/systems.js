window.Systems = {
  distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y);},
  nearest(origin,items,max=Infinity){let best=null,d=max;for(const it of items){const n=this.distance(origin,it);if(n<d){d=n;best=it;}}return best;},
  weightedEnemy(){const list=GameData.enemies;let total=list.reduce((s,e)=>s+e.weight,0),r=Math.random()*total;for(const e of list){r-=e.weight;if(r<=0)return e;}return list[0];},
  isWeaponUnlocked(id){
    const research=GameData.unlockables.find(item=>item.kind==="weapon"&&item.id===id);
    return !research || SaveSystem.get().unlocks.includes(id);
  },
  MAX:10,
  goldChoices(player){
    player.gold=player.gold||{};
    const id=Object.keys(player.weapons).find(w=>player.weapons[w]>=this.MAX&&player.gold[w]===undefined);
    if(!id)return [];
    const def=GameData.weapons[id];
    return GameData.gold[id].map((g,i)=>({id:id+"-gold"+i,weapon:id,variant:i,icon:def.icon,name:g.name,desc:g.desc,weaponName:def.name,type:"gold",choiceKind:"gold"}));
  },
  itemChoices(player){
    const have=player.items=player.items||{},full=Object.keys(have).length>=5;
    return Object.entries(GameData.items).filter(([id,o])=>(!o.cost||SaveSystem.get().unlocks.includes("item_"+id))&&(have[id]?have[id]<this.MAX:!full))
      .map(([id,o])=>({id,name:o.name,icon:o.icon,desc:o.desc,type:"item",choiceKind:"upgrade",level:(have[id]||0)+1}));
  },
  chooseUpgrades(player){
    player.statRanks=player.statRanks||{};
    const owned=Object.keys(player.weapons);
    const pool=GameData.upgrades.filter(u=>u.type==="stat"&&(player.statRanks[u.id]||0)<this.MAX).map(u=>({...u,choiceKind:"upgrade",level:(player.statRanks[u.id]||0)+1}));
    if(owned.length<5){
      for(const [id,def] of Object.entries(GameData.weapons)){
        if(!owned.includes(id)&&this.isWeaponUnlocked(id)){
          pool.push({id,name:def.name,icon:def.icon,desc:`${def.description} Équipée au niveau 1.`,type:"weapon",choiceKind:"newWeapon"});
        }
      }
    }
    for(const id of owned){
      const branches=GameData.weaponBranches[id]||[];
      const ranks=player.weaponMods[id]||{};
      if(player.weapons[id]>=this.MAX)continue;
      for(const b of branches){
        if((ranks[b.stat]||0)<(b.max||6)) pool.push({id:b.id,name:b.name,icon:GameData.weapons[id].icon,desc:b.desc,type:"weaponMod",weapon:id,stat:b.stat,value:b.value,choiceKind:"upgrade",level:player.weapons[id]+1});
      }
    }
    const result=[];
    pool.push(...this.itemChoices(player));
    // Tant qu'un emplacement est disponible, proposer régulièrement une arme
    // déverrouillée afin que l'arsenal ne reste pas limité à l'arme de départ.
    const newWeapons=pool.filter(option=>option.choiceKind==="newWeapon");
    if(newWeapons.length){
      const pick=newWeapons[Math.floor(Math.random()*newWeapons.length)];
      result.push(pick);
      pool.splice(pool.indexOf(pick),1);
    }
    while(result.length<3&&pool.length){const i=Math.floor(Math.random()*pool.length);result.push(pool.splice(i,1)[0]);}
    if(!result.length)result.push({id:"patch",name:"Réparation d’urgence",icon:"✚",desc:"Rend 35 PV.",type:"heal",choiceKind:"upgrade"});
    return result;
  },
  applyUpgrade(player,u){
    if(u.type==="gold"){(player.gold=player.gold||{})[u.weapon]=u.variant;return true;}
    if(u.type==="item"){
      player.items[u.id]=(player.items[u.id]||0)+1;
      if(u.id==="vitality"){player.maxHp+=12;player.hp+=12;}
      if(u.id==="power")player.damageMultiplier*=1.05;
      if(u.id==="magnet")player.pickupRange*=1.1;
      if(u.id==="haste")player.fireRate*=1.04;
      return true;
    }
    if(u.type==="heal"){player.hp=Math.min(player.maxHp,player.hp+35);return true;}
    if(u.type==="stat"){player.statRanks=player.statRanks||{};player.statRanks[u.id]=(player.statRanks[u.id]||0)+1;}
    if(u.type==="weapon"){
      if(!this.isWeaponUnlocked(u.id)||player.weapons[u.id]||Object.keys(player.weapons).length>=5)return false;
      player.weapons[u.id]=1;
    }
    else if(u.type==="weaponMod"){
      if(!player.weapons[u.weapon]||player.weapons[u.weapon]>=this.MAX)return false;
      const m=player.weaponMods[u.weapon]||(player.weaponMods[u.weapon]={});m[u.stat]=(m[u.stat]||0)+1;player.weapons[u.weapon]=(player.weapons[u.weapon]||1)+1;
    }
    if(u.id==="damage")player.damageMultiplier*=1.12;
    if(u.id==="speed")player.speed*=1.14;
    if(u.id==="rate")player.fireRate*=1.12;
    if(u.id==="hp"){player.maxHp+=25;player.hp=Math.min(player.maxHp,player.hp+35);}
    if(u.id==="magnet")player.pickupRange*=1.35; // Collecteur de proximité : rayon local uniquement, jamais attraction globale.
    return true;
  },
  xpNeeded(level){return Math.floor(7+level*level*1.45);}
};

window.SaveSystem = (() => {
  const KEY = "neon-defender-save-v1";
  const defaults = {coins:0,bestTime:0,bestKills:0,meta:{vitality:0,power:0,magnet:0,fortune:0,zone:0,charge:0,decay:0,xp:0,reroll:0,armorm:0,regenm:0},unlocks:["pilot","pulse"],skin:"default",runs:0};
  function load(){
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "null");
      if (!raw) return structuredClone(defaults);
      return {...structuredClone(defaults),...raw,meta:{...defaults.meta,...(raw.meta||{})},unlocks:[...new Set([...(raw.unlocks||[]),"pilot","pulse"])],skin:raw.skin||"default"};
    } catch { return structuredClone(defaults); }
  }
  let data = load();
  function save(){ try { localStorage.setItem(KEY,JSON.stringify(data)); } catch(e){ console.warn("Sauvegarde locale indisponible",e); } }
  return {
    get(){return data;},
    addCoins(n){data.coins+=Math.max(0,Math.floor(n));save();},
    spend(n){if(data.coins<n)return false;data.coins-=n;save();return true;},
    buyMeta(id,cost){const item=GameData.meta.find(x=>x.id===id);if(!item||data.meta[id]>=item.max||!this.spend(cost))return false;data.meta[id]++;save();return true;},
    record(time,kills,coins){data.runs++;data.bestTime=Math.max(data.bestTime,time);data.bestKills=Math.max(data.bestKills,kills);data.coins+=coins;save();},
    unlock(id){if(!data.unlocks.includes(id)){data.unlocks.push(id);save();}},
    buyUnlock(item){if(!item||data.unlocks.includes(item.id)||data.coins<item.cost)return false;if(!this.spend(item.cost))return false;data.unlocks.push(item.id);if(item.kind==="skin")data.unlocks.push(item.skin);save();return true;},
    equipSkin(id){if(id!=="default"&&!data.unlocks.includes(id))return false;data.skin=id;save();return true;},
    reset(){data=structuredClone(defaults);save();}
  };
})();

window.Entities = {
  player(x,y,meta){
    const bonus=meta||{},hp=100+(bonus.vitality||0)*5;
    return {x,y,r:13,hp,maxHp:hp,speed:GameData.player.speed,damageMultiplier:1+(bonus.power||0)*.04,fireRate:1,pickupRange:GameData.player.pickupRange*(1+(bonus.magnet||0)*.08),weapons:{pulse:1},skin:SaveSystem.get().skin||"default",weaponMods:{},invuln:0,level:1,xp:0,nextXp:5,moveX:0,moveY:0,buffs:{},shield:0};
  },
  enemy(x,y,kind,hpScale=1,speedScale=1,boss=false){
    const hp=kind.hp*hpScale*(boss?34:1);
    return {x,y,r:kind.radius*(boss?2.8:1),hp,maxHp:hp,speed:kind.speed*speedScale*(boss?.72:1),damage:kind.damage*(boss?2.2:1),xp:kind.xp*(boss?20:1),color:boss?"#ff315f":kind.color,boss,type:kind.id,name:kind.name||"Ravageur",role:kind.role||"chaser",range:kind.range||0,fireRate:kind.fireRate||0,projectileSpeed:kind.projectileSpeed||0,shootTimer:1+Math.random(),hitFlash:0,phase:Math.random()*Math.PI*2};
  }
};

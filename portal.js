// Préparation CrazyGames : sans effet si le SDK n'est pas chargé.
window.Portal=(()=>{
  let sdk=null,playing=false;
  const send=()=>{try{sdk&&sdk.game[playing?"gameplayStart":"gameplayStop"]();}catch{}};
  const s=document.createElement("script");s.src="https://sdk.crazygames.com/crazygames-sdk-v3.js";
  s.onload=async()=>{try{await window.CrazyGames.SDK.init();sdk=window.CrazyGames.SDK;if(playing)send();}catch{}};
  document.head.appendChild(s);
  return {start(){playing=true;send();},stop(){playing=false;send();}};
})();

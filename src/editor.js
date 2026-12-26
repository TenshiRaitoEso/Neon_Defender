window.GameEditor = (() => {
  const KEY = "neon-defender-editor-v1";
  const baseline = JSON.parse(JSON.stringify({weapons:GameData.weapons,enemies:GameData.enemies,world:GameData.world,player:GameData.player,runDuration:GameData.runDuration}));
  const numericKeys = {
    weapons:["damage","cooldown","speed","count","range","chainRange","pierce","radius"],
    enemies:["hp","speed","damage","radius","weight","range","fireRate","projectileSpeed"],
    world:["width","height","grid","chunk"],
    player:["speed","maxHp","pickupRange"]
  };
  let tab="weapons", selected={weapons:"pulse",enemies:"fleche"};
  const clone=o=>JSON.parse(JSON.stringify(o));
  function current(){return {weapons:GameData.weapons,enemies:GameData.enemies,world:GameData.world,player:GameData.player,runDuration:GameData.runDuration};}
  function apply(config){
    for(const group of ["weapons","enemies"]){
      if(!config[group]||typeof config[group]!=="object")continue;
      for(const [id,values] of Object.entries(config[group])){
        const target=GameData[group][id];if(!target||!values||typeof values!=="object")continue;
        for(const key of numericKeys[group])if(Number.isFinite(Number(values[key]))&&values[key]!==null)target[key]=Number(values[key]);
      }
    }
    for(const group of ["world","player"]){
      if(!config[group]||typeof config[group]!=="object")continue;
      for(const key of numericKeys[group])if(Number.isFinite(Number(config[group][key]))&&config[group][key]!==null)GameData[group][key]=Number(config[group][key]);
    }
    if(Number.isFinite(Number(config.runDuration)))GameData.runDuration=Number(config.runDuration);
  }
  try{const saved=JSON.parse(localStorage.getItem(KEY)||"null");if(saved)apply(saved);}catch(e){console.warn("Configuration éditeur ignorée",e);}
  const $=id=>document.getElementById(id);
  function setStatus(message){$("editor-status").textContent=message;}
  function open(){render();UI.show("editor");}
  function render(){
    document.querySelectorAll("[data-editor-tab]").forEach(b=>b.classList.toggle("active",b.dataset.editorTab===tab));
    const host=$("editor-fields");host.innerHTML="";
    if(tab==="world"){
      addFields(host,"Paramètres du monde",[
        ["runDuration","Durée d'une partie (secondes)",GameData.runDuration],
        ...numericKeys.world.map(k=>["world."+k,k,GameData.world[k]]),
        ...numericKeys.player.map(k=>["player."+k,k,GameData.player[k]])
      ]);
      return;
    }
    const collection=GameData[tab],ids=Object.keys(collection);
    if(!ids.includes(selected[tab]))selected[tab]=ids[0];
    const select=document.createElement("select");select.className="editor-select";
    ids.forEach(id=>{const o=document.createElement("option");o.value=id;o.textContent=collection[id].name||id;select.appendChild(o);});
    select.value=selected[tab];select.addEventListener("change",()=>{selected[tab]=select.value;render();});host.appendChild(select);
    const keys=numericKeys[tab].filter(k=>Number.isFinite(Number(collection[selected[tab]][k])));
    addFields(host,collection[selected[tab]].name||selected[tab],keys.map(k=>[k,k,collection[selected[tab]][k]]));
  }
  function addFields(host,title,fields){
    const heading=document.createElement("div");heading.className="shop-section-title";heading.textContent=title;host.appendChild(heading);
    fields.forEach(([key,label,value])=>{
      const wrap=document.createElement("label");wrap.className="editor-field";
      const text=document.createElement("span");text.textContent=label;const input=document.createElement("input");input.type="number";input.step="any";input.dataset.field=key;input.value=value;
      input.min=key.toLowerCase().includes("cooldown")||key==="runDuration"?"0.05":"0";
      wrap.append(text,input);host.appendChild(wrap);
    });
  }
  function save(){
    const host=$("editor-fields");
    if(tab==="world"){
      host.querySelectorAll("input[data-field]").forEach(input=>{const [group,key]=input.dataset.field.split(".");const value=Number(input.value);if(!Number.isFinite(value)||value<=0)return;if(group==="world")GameData.world[key]=value;else if(group==="player")GameData.player[key]=value;else if(group==="runDuration")GameData.runDuration=value;});
      const duration=host.querySelector('[data-field="runDuration"]');if(duration&&Number(duration.value)>0)GameData.runDuration=Number(duration.value);
    }else{
      const target=GameData[tab][selected[tab]];
      host.querySelectorAll("input[data-field]").forEach(input=>{const value=Number(input.value);if(Number.isFinite(value)&&value>=0)target[input.dataset.field]=value;});
    }
    try{localStorage.setItem(KEY,JSON.stringify(current()));setStatus("Configuration sauvegardée dans ce navigateur.");}catch(e){setStatus("Impossible de sauvegarder : stockage local indisponible.");}
  }
  function exportConfig(){const json=JSON.stringify(current(),null,2);$("editor-json").value=json;try{const blob=new Blob([json],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="neon-defender-config.json";a.click();URL.revokeObjectURL(url);setStatus("Configuration JSON exportée.");}catch(e){setStatus("JSON affiché dans la zone de texte.");}}
  function importConfig(){try{const parsed=JSON.parse($("editor-json").value);apply(parsed);localStorage.setItem(KEY,JSON.stringify(current()));render();setStatus("Configuration importée et sauvegardée.");}catch(e){setStatus("JSON invalide ou incompatible. Vérifie le contenu avant de réessayer.");}}
  function reset(){apply(clone(baseline));localStorage.removeItem(KEY);render();setStatus("Valeurs d'origine restaurées.");}
  document.querySelectorAll("[data-editor-tab]").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.editorTab;render();}));
  $("editor-save").addEventListener("click",save);$("editor-export").addEventListener("click",exportConfig);$("editor-import").addEventListener("click",importConfig);$("editor-reset").addEventListener("click",reset);
  $("editor-back").addEventListener("click",()=>UI.menu());$("editor-btn").addEventListener("click",open);
  return {open,render,save};
})();

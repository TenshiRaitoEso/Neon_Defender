// Fenêtre commune aux succès et au wiki.
window.Modal=(()=>{
  const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const back=el("div","m-back"),win=el("div","panel m-window");back.append(win);document.body.append(back);
  const close=()=>back.classList.remove("show");
  back.onclick=e=>{if(e.target===back)close();};
  addEventListener("keydown",e=>{if(e.key==="Escape"&&back.classList.contains("show")){e.stopImmediatePropagation();close();}});
  function Modal(title){
    const head=el("div","m-head"),x=el("button","secondary","RETOUR"),body=el("div","m-body");x.type="button";x.onclick=close;
    head.append(el("h2","",title),x);win.replaceChildren(head,body);back.classList.add("show");return body;
  }
  Modal.el=el;return Modal;
})();

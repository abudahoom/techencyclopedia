(() => {
  "use strict";
  const apps = {
    tech: {path:"../", en:"Tech Encyclopedia", ar:"موسوعة التقنية"},
    ai: {path:"../ai/", en:"AI Encyclopedia", ar:"موسوعة الذكاء الاصطناعي"},
    firm: {path:"../firmindex/", en:"FirmIndex", ar:"دليل الشركات"}
  };
  const copy = {
    title:["Split screen","تقسيم الشاشة"], hint:["Pick two apps. Each scrolls on its own.","اختر تطبيقين، ومرّر كل لوحة بشكل مستقل."],
    balance:["Pane width","عرض اللوحة"], swap:["Swap panes","بدّل اللوحتين"], leave:["Exit split screen","اخرج من تقسيم الشاشة"],
    left:["Left pane","اللوحة اليسرى"], right:["Right pane","اللوحة اليمنى"], top:["Top pane","اللوحة العليا"], bottom:["Bottom pane","اللوحة السفلى"],
    open:["Open full page","افتح الصفحة كاملة"], label:["Split screen research","البحث في شاشة مقسّمة"], swapped:["Panes swapped.","تم تبديل اللوحتين."]
  };
  const el=id=>document.getElementById(id);
  const query=new URLSearchParams(location.search);
  const val=(key,fallback)=>Object.hasOwn(apps,query.get(key))?query.get(key):fallback;
  const pair=[val("left","ai"),val("right","firm")];
  if(pair[0]===pair[1]) pair[1]=Object.keys(apps).find(k=>k!==pair[0]);
  const back=val("from",pair[0]);
  const hashes={};
  // Only restore anchors within a selected, known same-origin app.
  const safeHash=s=>typeof s==="string"&&/^#[^\s<>]{1,240}$/.test(s)?s:"";
  pair.forEach((app,i)=>hashes[app]=safeHash(query.get(i===0?"leftAt":"rightAt")));
  const mobile=matchMedia("(max-width:700px)");
  const isDark=matchMedia("(prefers-color-scheme: dark)");
  const frames=[el("pane-frame-0"),el("pane-frame-1")];
  const droppedHash=[null,null];
  const pending=[null,null];
  const remember=key=>{try{return localStorage.getItem(key)}catch{return null}};
  let lang="en";
  const label=key=>copy[key][lang==="ar"?1:0];
  const appURL=(key,hash=hashes[key])=>{
    const url=new URL(apps[key].path,location.href);
    url.hash=safeHash(hash);
    return url.href;
  };
  function sync(){
    const url=new URL(location.href);
    const keep=new URLSearchParams({left:pair[0],right:pair[1],from:back});
    pair.forEach((key,i)=>{if(hashes[key])keep.set(i===0?"leftAt":"rightAt",hashes[key]);});
    url.search=keep.toString();
    if(url.href!==location.href) history.replaceState(null,"",url);
    el("leave").href=appURL(back);
    pair.forEach((key,i)=>{el("pane-open-"+i).href=appURL(key);});
  }
  function words(){
    lang=remember("te-lang")==="ar"?"ar":"en";
    document.documentElement.lang=lang;
    document.documentElement.dir=lang==="ar"?"rtl":"ltr";
    document.documentElement.dataset.theme=remember("te-theme")||(isDark.matches?"dark":"light");
    document.title=label("title")+" | "+apps.tech[lang];
    document.querySelectorAll("[data-copy]").forEach(n=>n.textContent=label(n.dataset.copy));
    el("panes").setAttribute("aria-label",label("label"));
    pair.forEach((key,i)=>{
      const side=mobile.matches?(i===0?"top":"bottom"):(i===0?"left":"right");
      const heading=el("pane-label-"+i);
      heading.textContent=label(side);
      heading.parentElement.dir=lang==="ar"?"rtl":"ltr";
      const select=el("pane-select-"+i);
      select.replaceChildren(...Object.keys(apps).map(k=>new Option(apps[k][lang],k)));
      select.value=key;
      el("pane-open-"+i).textContent=label("open");
      el("pane-open-"+i).setAttribute("aria-label",label("open")+": "+apps[key][lang]);
      frames[i].title=label(side)+": "+apps[key][lang];
    });
  }
  function capture(i){
    const app=pair[i];
    try {
      const current=new URL(frames[i].contentWindow.location.href);
      const expected=new URL(appURL(app,""));
      if(current.origin!==expected.origin) return;
      const path=current.pathname.replace(/index\.html$/,"");
      const opened=Object.keys(apps).find(k=>new URL(appURL(k,"")).pathname===path);
      if(!opened||pending[i]&&pending[i]!==opened) return;
      pending[i]=null;
      hashes[opened]=safeHash(current.hash);
      if(opened!==app){
        if(pair[1-i]===opened) pair[1-i]=app;
        pair[i]=opened;
        frames[i].dataset.app=opened;
        paint();
      } else sync();
    } catch { /* external pages are not read */ }
  }
  function paint(){
    pair.forEach((key,i)=>{
      if(frames[i].dataset.app!==key){
        frames[i].dataset.app=key;
        pending[i]=key;
        frames[i].src=appURL(key);
      }
    });
    words();sync();
  }
  frames.forEach((frame,i)=>{
    frame.addEventListener("load",()=>{
      try {
        if(droppedHash[i]) frame.contentWindow.removeEventListener("hashchange",droppedHash[i]);
        droppedHash[i]=()=>capture(i);
        frame.contentWindow.addEventListener("hashchange",droppedHash[i]);
      } catch {}
      capture(i);
    });
    el("pane-select-"+i).addEventListener("change",e=>{
      const next=e.target.value;
      if(!Object.hasOwn(apps,next)||next===pair[i]) return;
      if(next===pair[1-i]) pair[1-i]=pair[i];
      pair[i]=next;
      paint();
    });
  });
  el("swap").addEventListener("click",()=>{
    pair.reverse();
    paint();
    el("change").textContent=label("swapped");
  });
  el("balance").addEventListener("input",e=>el("panes").style.setProperty("--left",e.target.value+"%"));
  window.addEventListener("storage",e=>{if(e.key==="te-lang"||e.key==="te-theme")words();});
  mobile.addEventListener("change",words);
  isDark.addEventListener("change",words);
  paint();
})();

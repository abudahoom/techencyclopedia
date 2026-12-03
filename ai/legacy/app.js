(() => {
  "use strict";
  const entries=window.AI_REFERENCE;
  const $=s=>document.querySelector(s);
  const grid=$("#entries"), reader=$("#reading"), search=$("#search"), categories=$("#categories");
  const copy={
    current:["Current encyclopedia","الموسوعة الحالية"],skip:["Skip to topics","انتقل إلى المواضيع"],brand:["AI Encyclopedia","موسوعة الذكاء الاصطناعي"],tech:["Tech Encyclopedia","موسوعة التقنية"],firms:["FirmIndex","دليل الشركات"],eyebrow:["THE TECH ENCYCLOPEDIA · SPECIAL EDITION","موسوعة التقنية · إصدار خاص"],heading:["AI Encyclopedia","موسوعة الذكاء الاصطناعي"],intro:["Understand what models do, how they run, and how to check their answers. Start with an idea or follow the evidence to its source.","تعرّف على ما تفعله النماذج وكيف تعمل وكيف تتحقق من إجاباتها. ابدأ بفكرة أو تتبّع الأدلة إلى مصادرها."],browse:["Browse the reference ↓","تصفّح المرجع ↓"],reference:["REFERENCE LIBRARY","المكتبة المرجعية"],library:["Browse AI topics","تصفّح مواضيع الذكاء الاصطناعي"],searchLabel:["Search articles","ابحث في المقالات"],searchHint:["Search topics, e.g. Consensus","ابحث في المواضيع، مثل Consensus"],foot:["A free reference. No account, model, or paid API runs on this site.","مرجع مجاني بلا حسابات أو نماذج تعمل على الموقع أو خدمات مدفوعة."],source:["Source code","الشيفرة المصدرية"],all:["All topics","كل المواضيع"],foundations:["Foundations","الأساسيات"],hardware:["Models & hardware","النماذج والعتاد"],research:["Research tools","أدوات البحث"],responsibility:["Evaluation & safety","التقييم والسلامة"],topics:["topics","مواضيع"],empty:["No matches. Try another topic or clear your search.","لا توجد نتائج. جرّب موضوعًا آخر أو امسح البحث."],practice:["Try this","جرّب هذا"],back:["← Back to topics","العودة إلى المواضيع ←"],primary:["Open the primary source","افتح المصدر الأولي"],company:["Company research","ابحث عن الشركة"],
  };
  const memory=(k,v)=>{
    try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);return v;}catch{return null;}
  };
  let lang=memory("te-lang")==="ar"?1:0, active="all";
  const t=k=>copy[k]?.[lang]||k;
  const normalized=s=>s.normalize("NFKD").replace(/[\p{M}\u0640]/gu,"").toLowerCase().trim();
  const slug=/^#[a-z0-9-]+$/;
  const make=(tag,text,className)=>{
    const el=document.createElement(tag);
    if(text!==undefined)el.textContent=text;
    if(className)el.className=className;
    return el;
  };
  function filters(){
    categories.replaceChildren(...["all","foundations","hardware","research","responsibility"].map(id=>{
      const b=make("button",t(id),"pill");
      b.type="button";
      b.setAttribute("aria-pressed",String(id===active));
      b.addEventListener("click",()=>{
        active=id;
        for(const button of categories.children)button.setAttribute("aria-pressed",String(button===b));
        display();
      });
      return b;
    }));
  }
  function display(){
    const terms=normalized(search.value).split(/\s+/).filter(Boolean);
    const found=entries.filter(row=>{
      const haystack=normalized(row.join(" "));
      return (active==="all"||row[1]===active)&&terms.every(term=>haystack.includes(term));
    });
    $("#count").textContent=(lang?String(found.length):found.length.toLocaleString("en"))+" "+(!lang&&found.length===1?"topic":t("topics"));
    grid.replaceChildren(...found.map(row=>{
      const a=make("a",undefined,"card");
      a.href="#"+row[0];
      const arrow=make("span",lang?"↖":"↗","arrow");
      arrow.setAttribute("aria-hidden","true");
      a.append(make("span",t(row[1]),"badge"),arrow,make("h3",row[2+lang]),make("p",row[4+lang]));
      return a;
    }));
    if(!found.length)grid.append(make("p",t("empty")));
  }
  function route(scroll){
    const hash=location.hash;
    const item=slug.test(hash)&&entries.find(row=>"#"+row[0]===hash);
    reader.hidden=!item;
    $("#library").hidden=Boolean(item);
    $(".hero").hidden=Boolean(item);
    if(!item){document.title=t("brand");return;}
    const back=make("a",t("back"),"button");
    back.href="#library";
    const box=make("div",undefined,"box");
    box.append(make("strong",t("practice")),make("p",item[6+lang]));
    const primary=make("a",item[9]);
    primary.href=item[8];
    primary.target="_blank";
    primary.rel="noopener";
    primary.title=t("primary");
    reader.replaceChildren(back,make("h1",item[2+lang]),make("p",item[4+lang]),box,make("p"));
    reader.lastElementChild.append(primary);
    if(item[0]==="consensus"){
      const company=make("a",t("company"));
      company.href="../../firmindex/#company-consensus";
      reader.append(company);
    }
    document.title=item[2+lang]+" · "+t("brand");
    if(scroll){reader.focus({preventScroll:true});reader.scrollIntoView();}
  }
  function language(){
    document.documentElement.lang=lang?"ar":"en";
    document.documentElement.dir=lang?"rtl":"ltr";
    for(const el of document.querySelectorAll("[data-t]"))el.textContent=t(el.dataset.t);
    search.placeholder=t("searchHint");
    const button=$("#locale");
    button.textContent=lang?"EN":"AR";
    button.title=lang?"EN · Switch to English":"AR · Switch to Arabic";
    button.setAttribute("aria-label",lang?"Switch to English":"Switch to Arabic");
    filters();display();route(false);
  }
  function theme(val){
    document.documentElement.dataset.theme=val;
    const btn=$("#theme");
    const dark=val==="dark";
    btn.setAttribute("aria-pressed",String(dark));
    btn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
    btn.title=btn.getAttribute("aria-label");
  }
  $("#theme").addEventListener("click",()=>{
    const val=document.documentElement.dataset.theme==="dark"?"light":"dark";
    memory("te-theme",val);theme(val);
  });
  $("#locale").addEventListener("click",()=>{lang=1-lang;memory("te-lang",lang?"ar":"en");language();});
  search.addEventListener("input",display);
  document.addEventListener("keydown",e=>{
    if(e.key==="/"&&!e.altKey&&!e.ctrlKey&&!/INPUT|TEXTAREA/.test(e.target.tagName)&&!$("#library").hidden){e.preventDefault();search.focus();}
  });
  grid.addEventListener("pointermove",e=>{
    const a=e.target.closest(".card");
    if(!a||e.pointerType==="touch")return;
    const r=a.getBoundingClientRect();
    a.style.setProperty("--mx",e.clientX-r.left+"px");
    a.style.setProperty("--my",e.clientY-r.top+"px");
  },{passive:true});
  window.addEventListener("hashchange",()=>{
    route(true);
    if(location.hash==="#library")$("#library").scrollIntoView();
  });
  window.addEventListener("storage",e=>{
    if(e.key==="te-theme"&&e.newValue)theme(e.newValue);
    if(e.key==="te-lang"){lang=e.newValue==="ar"?1:0;language();}
  });
  theme(memory("te-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
  language();
})();

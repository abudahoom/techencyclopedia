(() => {
  "use strict";
  const $=s=>document.querySelector(s);
  const entries=[...(window.AI_CATALOG||[]),...(window.AI_CATALOG_MORE||[])];
  const grid=$("#entries"), reader=$("#reading"), search=$("#search"), categories=$("#categories");
  const groups=["all","new","automation","local-ai","ai-data","chatbots","agents","coding","builders","dictation","transcribers","tools","research","creative","hardware","chips","companies","models","skills","plugins"];
  const featured=["claude","claude-cowork","gemini","chatgpt-work","dot","meta-ai","grok","claude-code","codex","muse-ai","wispr-flow","consensus","prompt-cowboy","chatgpt"];
  const legacyHashes = new Set(["library","tokens","transformers","training-inference","embeddings",
    "rag","consensus","papers","source-check","local-cloud","gpu-vram","quantization","open-weights",
    "model-cards","prompting","multimodal","evaluation","hallucinations","privacy"]);
  let leaving = false;
  const copy={
    skip:["Skip to catalog","انتقل إلى الدليل"],brand:["AI Encyclopedia","موسوعة الذكاء الاصطناعي"],
    tech:["Tech Encyclopedia","موسوعة التقنية"],firms:["FirmIndex","دليل الشركات"],
    catalog:["Catalog","الدليل"],calculator:["Pricing & calculator","الأسعار والحاسبة"],
    eyebrow:["THE TECH ENCYCLOPEDIA / AI CATALOG","موسوعة التقنية / دليل الذكاء الاصطناعي"],
    heading:["Find the right AI","اختر أداة الذكاء الاصطناعي المناسبة"],
    intro:["Find a chatbot to ask, an agent to delegate to, or a tool to build with. Every entry links to its maker.","ابحث عن مساعد للدردشة، أو وكيل تفوّض له المهام، أو أداة للبناء. تجد رابط المطوّر في كل إدخال."],
    searchLabel:["Search the catalog","ابحث في الدليل"],searchHint:["Search OpenClaw, n8n, Claude, or vector databases…","ابحث مثلًا عن OpenClaw أو n8n أو Claude أو قواعد المتجهات…"],
    all:["All","الكل"],chips:["Chip makers","مصنّعو الشرائح"],companies:["AI companies","شركات الذكاء الاصطناعي"],
    models:["Models","النماذج"],tools:["AI tools","الأدوات"],skills:["Skills","المهارات"],plugins:["Plugins","الإضافات"],
    dictation:["Voice dictation","الإملاء الصوتي"],transcribers:["Transcription","التفريغ الصوتي"],agents:["Personal & work agents","وكلاء شخصيون وللعمل"],
    new:["New entries","الإضافات الجديدة"],chatbots:["Chatbots","مساعدات الدردشة"],coding:["Coding agents","وكلاء البرمجة"],builders:["DIY agent builders","أدوات بناء الوكلاء"],
    research:["Research","البحث"],creative:["Creative tools","أدوات إبداعية"],hardware:["AI hardware","عتاد الذكاء الاصطناعي"],
    automation:["Automation","الأتمتة"],"local-ai":["Local AI","الذكاء الاصطناعي المحلي"],"ai-data":["AI data & storage","بيانات وتخزين الذكاء الاصطناعي"],
    guideAutomation:["Compare automation tools","قارن أدوات الأتمتة"],guideLocal:["Run AI locally","شغّل الذكاء الاصطناعي محليًا"],guideData:["Understand AI data storage","تعرّف على تخزين بيانات الذكاء الاصطناعي"],
    guideChat:["Chatbots: ask or brainstorm","الدردشة: اسأل أو ناقش الأفكار"],
    guideAgent:["Personal agents: delegate a task","الوكلاء الشخصيون: فوّض مهمة"],
    guideBuild:["Coding agents: build or fix software","وكلاء البرمجة: ابنِ البرامج أو أصلحها"],
    related:["Compare with","قارن مع"],guideLink:["Read the technical guide","اقرأ الدليل التقني"],firmLink:["View company in FirmIndex","اعرض الشركة في FirmIndex"],
    empty:["No matches. Try a product name or another category.","لا توجد نتائج. جرّب اسم منتج أو فئة أخرى."],
    missing:["Catalog data isn't available. Reload to try again.","بيانات الدليل غير متوفرة. أعد تحميل الصفحة."],
    resets:["Clear filters","مسح عوامل التصفية"],more:["Show more","عرض المزيد"],
    learnTitle:["Learn how AI works","تعرّف على آلية الذكاء الاصطناعي"],
    learnDesc:["Keep reading the original bilingual articles about local models, GPU memory, research and responsible use.","اقرأ المقالات الأصلية ثنائية اللغة عن النماذج المحلية وذاكرة بطاقات الرسوم والبحث والاستخدام المسؤول."],
    legacy:["Original AI Encyclopedia","الموسوعة الأصلية للذكاء الاصطناعي"],
    previousEdition:["Previous edition","الإصدار السابق"],
    foot:["No account, tracking, or AI requests are required to browse.","تصفّح بلا حساب أو تتبّع أو إرسال طلبات ذكاء اصطناعي."],
    source:["Source code","الشيفرة المصدرية"],
    back:["Back to catalog","العودة إلى الدليل"],
    capabilities:["What it can do","ماذا يمكنه أن يفعل؟"],example:["Illustrative example","مثال توضيحي"],
    note:["What to check","ما ينبغي التحقق منه"],website:["Official site","الموقع الرسمي"],
    documentation:["Primary source","المصدر الأولي"],pricing:["Pricing","الأسعار"],limits:["Limits","الحدود"],
    noPrice:["No rate recorded. Check the official source.","لا يوجد سعر مسجّل. راجع المصدر الرسمي."],
    noLimits:["No numeric limit recorded. Check the official source.","لا توجد حدود رقمية مسجّلة. راجع المصدر الرسمي."],
    checked:["Checked","آخر مراجعة"],pricingSource:["Official pricing","الأسعار الرسمية"],
  };
  const memory=(k,v)=>{
    try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);return v;}catch{return null;}
  };
  let lang=memory("te-lang")==="ar"?1:0, active="all", max=24;
  const t=k=>copy[k]?.[lang]||k;
  const local=(row,k)=>lang&&row[k+"Ar"]?row[k+"Ar"]:row[k];
  const cat=row=>(Array.isArray(row.cat)?row.cat:[row.cat]).filter(x=>groups.includes(x)&&x!=="all");
  const inGroup=(row,id)=>id==="all"||id==="new"&&row.added===true||cat(row).includes(id);
  const lookup=id=>window.AI_PLAN_DETAILS?.[id]||{};
  const normalized=s=>String(s??"").normalize("NFKD").replace(/[\p{M}\u0640]/gu,"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim();
  const make=(tag,content,cls)=>{
    const el=document.createElement(tag);
    if(content!==undefined&&content!==null)el.textContent=content;
    if(cls)el.className=cls;
    return el;
  };
  function makeLink(label,url,cls){
    if(typeof url!=="string"||!/^https?:\/\//i.test(url))return null;
    const a=make("a",label,cls);
    a.href=url;a.target="_blank";a.rel="noopener noreferrer";return a;
  }
  function replaceOrAppend(parent,...children){parent.append(...children.filter(Boolean));}
  function badges(row){
    const wrap=make("div",undefined,"badges");
    wrap.append(...cat(row).map(x=>make("span",t(x),"badge")));
    return wrap;
  }
  function number(value){return new Intl.NumberFormat(lang?"ar-SA":"en").format(value);}
  function paintSelection(){
    for(const b of categories.children)b.setAttribute("aria-pressed",String(b.dataset.category===active));
  }
  function filters(){
    categories.setAttribute("aria-label",lang?"فئات الدليل":"Catalog categories");
    categories.replaceChildren(...groups.map(id=>{
      const b=make("button",undefined,"pill");
      b.type="button";b.dataset.category=id;
      b.append(make("span",t(id)),make("span",number(id==="all"?entries.length:entries.filter(row=>inGroup(row,id)).length),"tab-count"));
      b.addEventListener("click",()=>{
        const hash=id==="all"?"#catalog":"#category-"+id;
        if(location.hash!==hash)history.replaceState(null,"",hash);
        active=id;max=24;paintSelection();display();
      });
      return b;
    }));
    paintSelection();
  }
  function compare(a,b,query){
    function matchRank(row){
      if(!query)return 0;
      const names=[row.name,row.nameAr,row.id,...(row.aliases||[])].map(normalized);
      return names.includes(query)?0:names.some(x=>x.startsWith(query))?1:2;
    }
    function rank(row){
      const priority=featured.indexOf(row.id);
      return priority<0?featured.length:priority;
    }
    return matchRank(a)-matchRank(b)||rank(a)-rank(b)||String(local(a,"name")).localeCompare(String(local(b,"name")),lang?"ar":"en");
  }
  function makeCard(row){
    const a=make("a",undefined,"card");a.href="#entry-"+row.id;
    const ns="http://www.w3.org/2000/svg";
    const arrow=document.createElementNS(ns,"svg");
    for(const [key,val] of [["class","arrow"],["viewBox","0 0 16 16"],["width","14"],["height","14"],["aria-hidden","true"]]) arrow.setAttribute(key,val);
    const path=document.createElementNS(ns,"path");
    for(const [key,val] of [["d","M4 12 12 4m0 0v6m0-6H6"],["fill","none"],["stroke","currentColor"],["stroke-width","1.4"],["stroke-linecap","round"],["stroke-linejoin","round"]]) path.setAttribute(key,val);
    arrow.append(path);
    const price=local(lookup(row.id),"price")||local(row,"price");
    const rate=make("p",price,"rate");
    rate.hidden=!price;
    a.append(badges(row),arrow,make("h2",local(row,"name")),make("p",local(row,"summary")),rate);
    return a;
  }
  function display(){
    const terms=normalized(search.value).split(/\s+/).filter(Boolean);
    const found=entries.filter(row=>{
      const haystack=normalized([row.id,row.name,row.nameAr,row.summary,row.summaryAr,row.example,row.exampleAr,...(row.aliases||[]),...cat(row),...cat(row).map(t),...(Array.isArray(row.tags)?row.tags:[row.tags])].join(" "));
      return inGroup(row,active)&&terms.every(term=>haystack.includes(term));
    }).sort((a,b)=>compare(a,b,terms.join(" ")));
    $("#count").textContent=lang?number(found.length)+" نتيجة":found.length+" "+(found.length===1?"result":"results");
    $("#reset").hidden=active==="all"&&!terms.length;
    $("#more").hidden=found.length<=max;
    grid.replaceChildren(...found.slice(0,max).map(makeCard));
    if(!found.length)grid.append(make("p",t(entries.length?"empty":"missing"),"empty"));
  }
  function makeFacts(row){
    const plan=lookup(row.id);
    const wrap=make("div",undefined,"detail-grid");
    for(const pair of [["pricing",local(plan,"price")||local(row,"price")||t("noPrice")],["limits",local(plan,"limits")||local(row,"limits")||t("noLimits")]]){
      const card=make("div",undefined,"detail-card");
      card.append(make("strong",t(pair[0])),make("p",pair[1]));wrap.append(card);
    }
    return wrap;
  }
  function makeReading(entry){
    const back=make("a",t("back"),"back");back.href="#catalog";
    const plan=lookup(entry.id);
    if(active!=="all")back.href="#category-"+active;
    reader.replaceChildren(back,badges(entry),make("h1",local(entry,"name")),make("p",local(entry,"summary"),"intro-text"));
    if(!cat(entry).includes("skills")||cat(entry).includes("tools")&&!entry.referenceOnly)reader.append(makeFacts(entry));
    const capabilities=local(entry,"capabilities");
    if(Array.isArray(capabilities)&&capabilities.length){
      const section=make("section");
      const list=make("ul");
      list.append(...capabilities.map(item=>make("li",item)));
      section.append(make("h2",t("capabilities")),list);reader.append(section);
    }
    for(const [k,title] of [["example","example"],["notes","note"]]){
      const content=local(entry,k);
      if(!content)continue;
      const box=make("section",undefined,"box");
      box.append(make("h2",t(title)),make("p",Array.isArray(content)?content.join(" · "):content));
      reader.append(box);
    }
    const routeSlug=/^[a-z0-9-]+$/;
    if((entry.guide&&routeSlug.test(entry.guide))||(entry.company&&routeSlug.test(entry.company))){
      const nav=make("div",null,"references");
      for(const [id,label,path] of [[entry.guide,"guideLink","./guides/"],[entry.company,"firmLink","../firmindex/#company-"]]){
        if(!id||!routeSlug.test(id))continue;
        const a=make("a",t(label),"source-btn");a.href=path+id+(label==="guideLink"?"/":"");nav.append(a);
      }
      reader.append(nav);
    }
    const references=make("div",undefined,"references");
    replaceOrAppend(references,
      makeLink(t("website"),entry.url,"source-btn"),
      entry.sourceUrl!==entry.url?makeLink(entry.sourceLabel||t("documentation"),entry.sourceUrl,"source-btn"):null,
      makeLink(t("pricingSource"),plan.pricingUrl||entry.pricingUrl,"source-btn"),
      ...(entry.sources||[]).map(ref=>makeLink(local(ref,"label")||t("documentation"),ref.url,"source-btn"))
    );
    if(references.childElementCount)reader.append(references);
    const related=(entry.related||[]).map(id=>entries.find(row=>row.id===id)).filter(Boolean);
    if(related.length){
      const box=make("section",null,"box");
      const nav=make("div",null,"ai-related");
      for(const row of related){
        const a=make("a",local(row,"name"),"source-btn");a.href="#entry-"+row.id;nav.append(a);
      }
      box.append(make("h2",t("related")),nav);reader.append(box);
    }
    const updated=plan.updated||entry.updated;
    if(updated)reader.append(make("p",t("checked")+": "+updated,"checked"));
  }
  function route(scroll){
    const hash=location.hash;
    const match=hash.match(/^#entry-([a-z0-9-]+)$/);
    if(leaving)return;
    if(!match&&legacyHashes.has(hash.slice(1))){
      leaving=true;location.replace(new URL("./legacy/"+hash,location.href));return;
    }
    const category=hash.match(/^#category-([a-z-]+)$/)?.[1];
    if(groups.includes(category)&&category!==active){active=category;max=24;paintSelection();display();}
    if(hash==="#catalog"&&active!=="all"){active="all";max=24;paintSelection();display();}
    const aliases={"grok-build":"cursor","gemini-notebook":"notebooklm","dots":"dot","flowiseai":"flowise","sim-studio":"sim","clawdbot":"openclaw","moltbot":"openclaw","openclaude":"openclaw","airflow":"apache-airflow"};
    const row=match&&entries.find(x=>x.id===(aliases[match[1]]||match[1]));
    reader.hidden=!row;$("#catalog").hidden=Boolean(row);
    document.title=(row?local(row,"name")+" · ":"")+t("brand");
    if(row){
      makeReading(row);
      if(scroll){reader.focus({preventScroll:true});reader.scrollIntoView();}
    }else if(scroll&&(hash==="#catalog"||groups.includes(category))){
      $("#catalog").scrollIntoView();
    }
  }
  function language(){
    document.documentElement.lang=lang?"ar":"en";
    document.documentElement.dir=lang?"rtl":"ltr";
    for(const el of document.querySelectorAll("[data-t]"))el.textContent=t(el.dataset.t==="reset"?"resets":el.dataset.t);
    search.placeholder=t("searchHint");
    const button=$("#locale");
    button.textContent=lang?"EN":"AR";
    button.title=lang?"EN · Switch to English":"AR · Switch to Arabic";
    button.setAttribute("aria-label",lang?"Switch to English":"Switch to Arabic");
    filters();display();route(false);
    window.dispatchEvent(new CustomEvent("ai-language-change",{detail:document.documentElement.lang}));
  }
  function theme(val){
    document.documentElement.dataset.theme=val;
    const btn=$("#theme");
    const dark=val==="dark";
    btn.setAttribute("aria-pressed",String(dark));
    btn.setAttribute("aria-label",dark?"Switch to light mode":"Switch to dark mode");
    btn.title=btn.getAttribute("aria-label");
    window.dispatchEvent(new CustomEvent("ai-theme-change",{detail:val}));
  }
  $("#theme").addEventListener("click",()=>{
    const val=document.documentElement.dataset.theme==="dark"?"light":"dark";
    memory("te-theme",val);theme(val);
  });
  $("#locale").addEventListener("click",()=>{lang=1-lang;memory("te-lang",lang?"ar":"en");language();});
  search.addEventListener("input",()=>{max=24;display();});
  $("#reset").addEventListener("click",()=>{search.value="";active="all";if(location.hash.startsWith("#category-"))history.replaceState(null,"","#catalog");max=24;paintSelection();display();search.focus();});
  $("#more").addEventListener("click",()=>{max+=24;display();});
  document.addEventListener("keydown",e=>{
    if(e.key==="/"&&!e.altKey&&!e.ctrlKey&&!/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)&&!$("#catalog").hidden){e.preventDefault();search.focus();}
  });
  let pointerFrame;
  grid.addEventListener("pointermove",e=>{
    const a=e.target.closest(".card");
    if(!a||e.pointerType==="touch")return;
    const x=e.clientX,y=e.clientY;
    cancelAnimationFrame(pointerFrame);
    pointerFrame=requestAnimationFrame(()=>{
      const r=a.getBoundingClientRect();
      a.style.setProperty("--mx",x-r.left+"px");a.style.setProperty("--my",y-r.top+"px");
    });
  },{passive:true});
  window.addEventListener("hashchange",()=>route(true));
  window.addEventListener("storage",e=>{
    if(e.key==="te-theme"&&e.newValue)theme(e.newValue);
    if(e.key==="te-lang"){lang=e.newValue==="ar"?1:0;language();}
  });
  window.addEventListener("ai-pricing-ready",()=>{display();route(false);});
  document.addEventListener("DOMContentLoaded",()=>{
    display();route(false);
    const section=["#ai-pricing","#ai-game-evidence"].includes(location.hash)?document.getElementById(location.hash.slice(1)):null;
    if(section)requestAnimationFrame(()=>section.scrollIntoView());
  });
  theme(memory("te-theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
  language();
})();

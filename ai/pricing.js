/* Local AI Encyclopedia pricing guide and game cost estimator. MIT. */
(() => {
  'use strict';
  const day='2026-12-03';
  const refs={
    wispr:'https://docs.wisprflow.ai/articles/9559327591-flow-plans-and-whats-included',
    chat:'https://chatgpt.com/pricing/',
    plus:'https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus',
    go:'https://openai.com/index/introducing-chatgpt-go/',
    pro:'https://help.openai.com/en/articles/9793128-about-chatgpt-pro-tiers',
    limits:'https://help.openai.com/en/articles/20001354-gpt-6-and-other-models-in-chatgpt',
    openAICredit:'https://help.openai.com/en/articles/20001626-api-credits-benefit-for-eligible-chatgpt-subscriptions',
    claude:'https://claude.com/pricing',
    credit:'https://platform.claude.com/docs/en/about-claude/api-credits-for-subscribers',
    claudeUltra:'https://support.claude.com/en/articles/17728952-what-is-the-ultra-plan',
    dot:'https://learn.chatgpt.com/docs/dots',
    muse:'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/',
    museUS:'https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/',
    oai:'https://developers.openai.com/api/docs/pricing',
    mini:'https://developers.openai.com/api/docs/models/gpt-5.4-mini',
    apiClaude:'https://platform.claude.com/docs/en/about-claude/pricing',
    gemini:'https://ai.google.dev/gemini-api/docs/pricing#gemini-3.5-flash-lite'
  };
  const details={
    'wispr-flow':{
      title:'Wispr Flow',price:'Free; Pro $15/month or $144/year (USD)',priceAr:'مجاني؛ Pro بـ 15 دولارًا شهريًا أو 144 سنويًا',
      limits:'Free dictation: Mac and Windows have a weekly 2,000-word allowance and a 5,000-word hard maximum. iOS and Android share a separate mobile allowance that varies by account. Pro removes the dictation cap. The in-app counter shows your current limits.',
      limitsAr:'الإملاء المجاني: 2,000 كلمة أسبوعيًا على Mac وWindows، والحد الأقصى 5,000 كلمة. يشترك iOS وAndroid في حصة منفصلة تختلف حسب الحساب. لا حد للإملاء في Pro. راجع العداد داخل التطبيق.',
      pricingUrl:refs.wispr,more:[['Wispr pricing','أسعار Wispr','https://wisprflow.ai/pricing']]
    },
    chatgpt:{
      title:'ChatGPT',price:'Free $0; Go $8 (US); Plus $20; Pro $100 / $200 / $500 per month (USD)',priceAr:'مجاني؛ Go بـ 8 دولارات في أمريكا؛ Plus بـ 20؛ Pro بـ 100 أو 200 أو 500 شهريًا',
      limits:'Model, tool, and Work/Codex limits differ by plan and may change. Free and Go have more restricted access; Plus raises limits; Pro adds larger allowances. There is no single ChatGPT token balance. API billing is separate. Eligible paid Pro 100/200/500 plans can claim $100/$200/$500 in API credits per full monthly period. Eligible Business Standard/Premium seats contribute $20/$100 to a workspace pool, capped at $500/month. Activation and availability restrictions apply; Plus does not qualify.',
      limitsAr:'تختلف حدود النماذج والأدوات وWork وCodex حسب الخطة وقد تتغير. تزداد الحدود مع Plus وPro؛ لا يوجد رصيد توكنز واحد لكل أنشطة ChatGPT. فوترة OpenAI API منفصلة. يمكن لخطط Pro المؤهلة بقيمة 100 أو 200 أو 500 دولار المطالبة برصيد API شهري كامل بالقيمة نفسها. تساهم مقاعد Business Standard وPremium المؤهلة بقيمة 20 و100 دولار في رصيد مشترك أقصاه 500 دولار شهريًا. يشترط التفعيل والإتاحة، ولا تشمل الميزة Plus.',
      pricingUrl:refs.chat,more:[['Go pricing','سعر Go',refs.go],['Plus terms','شروط Plus',refs.plus],['Pro tiers','خطط Pro',refs.pro],['Model limits','حدود النماذج',refs.limits],['API credit eligibility','شروط استحقاق رصيد API',refs.openAICredit]]
    },
    claude:{
      title:'Claude',price:'Free $0; Pro $20/month or $200/year; Max $100/month; Ultra $200/month (USD)',priceAr:'مجاني؛ Pro بـ 20 دولارًا شهريًا أو 200 سنويًا؛ Max بـ 100 شهريًا؛ Ultra بـ 200 شهريًا',
      limits:'Free and Pro have usage windows. Max is 5× Pro every five hours and weekly; Ultra is 10× Pro weekly with no five-hour limit for verified accounts. Eligible Max and Ultra subscriptions include separate monthly Claude Platform API credits of $100 and $200 respectively. These do not refill chat or Claude Code usage.',
      limitsAr:'للمجاني وPro حدود دورية. Max يقدّم 5 أضعاف Pro لكل خمس ساعات وأسبوعيًا؛ وUltra يقدّم 10 أضعاف Pro أسبوعيًا بلا حد لكل خمس ساعات للحسابات المؤهلة بعد التحقق. تشمل Max وUltra المؤهلة رصيد API شهريًا منفصلًا بقيمة 100 و200 دولار على الترتيب، ولا يزيد هذا الرصيد حصة الدردشة أو Claude Code.',
      pricingUrl:refs.claude,more:[['API credit terms','شروط رصيد API',refs.credit],['Ultra limits','حدود Ultra',refs.claudeUltra]]
    },
    dot:{
      title:'ChatGPT dots',price:'Access through an eligible ChatGPT plan; no standalone list price verified',priceAr:'متاحة ضمن خطط ChatGPT مؤهلة؛ لم نجد سعرًا مستقلًا منشورًا',
      limits:'Access varies by plan, rollout, region, age, and workspace settings. For Pro and Business Premium, dot conversations do not use up ChatGPT usage limits; work delegated to Work or Codex still counts against those allowances. We did not find a universal message or task quota.',
      limitsAr:'يعتمد الوصول على الخطة والتدرّج في الإتاحة والمنطقة والعمر وإعدادات مساحة العمل. في Pro وBusiness Premium لا تُحتسب دردشة dot من حدود ChatGPT؛ لكن المهام في Work أو Codex تُحتسب من حصصها. لم نجد حدًا موحدًا للرسائل أو المهام.',
      pricingUrl:refs.dot,more:[['ChatGPT plans','خطط ChatGPT',refs.chat]]
    },
    'muse-ai':{
      title:'Muse (Meta)',price:'Free to start in supported markets; optional paid plans',priceAr:'البدء مجاني في الأسواق المدعومة؛ خطط مدفوعة اختيارية',
      limits:'This refers to Meta’s personal agent at muse.ai, not other products named Muse AI. Meta confirms a free tier and optional plans for more usage; we did not verify a published paid price, numeric quota, or Saudi availability.',
      limitsAr:'المقصود مساعد Meta الشخصي على muse.ai، وليس تطبيقات أخرى باسم Muse AI. تؤكد Meta وجود خطة مجانية وخطط اختيارية لاستخدام أكبر؛ لم نتحقق من سعر معلن أو حد رقمي أو من الإتاحة في السعودية.',
      pricingUrl:refs.muse,more:[['Meta product announcement','إعلان Meta',refs.museUS],['muse.ai','muse.ai','https://muse.ai/']]
    }
  };
  Object.values(details).forEach(d=>{d.updated=day;Object.freeze(d);});
  window.AI_PLAN_DETAILS=Object.freeze(details);
  const models=[
    ['gpt-5.4-mini','OpenAI · GPT-5.4 mini',0.75,4.5,refs.mini],
    ['gpt-6.2-sol','OpenAI · GPT-6.2 Sol',2,10,refs.oai],
    ['gpt-6.2-astra','OpenAI · GPT-6.2 Astra',8,40,refs.oai],
    ['claude-sonnet-5.5','Anthropic · Claude Sonnet 5.5',2,10,refs.apiClaude],
    ['claude-opus-5.5','Anthropic · Claude Opus 5.5',4,20,refs.apiClaude],
    ['claude-haiku-5.5','Anthropic · Claude Haiku 5.5',0.10,0.50,refs.apiClaude,100000,0.5,2.5],
    ['gemini-3.5-flash-lite','Google · Gemini 3.5 Flash-Lite',0.30,2.50,refs.gemini]
  ];
  const presets=[
    {label:['Small · 2D game mechanic','صغير · آلية لعبة ثنائية الأبعاد'],calls:6,ctx:600,out:800,text:[
      'Make a browser prototype for a one-screen coin-collecting game. Add arrow-key and touch movement, a 30-second timer, a score, and a restart button. Return one HTML file and explain how to run it.',
      'أنشئ نموذج لعبة متصفح على شاشة واحدة لجمع العملات. أضف التحكم بالأسهم واللمس ومؤقت 30 ثانية ونقاطًا وزر إعادة. أعد ملف HTML واحدًا واشرح تشغيله.'
    ]},
    {label:['Medium · playable vertical slice','متوسط · نموذج أولي قابل للعب'],calls:24,ctx:4500,out:2600,text:[
      'Design a playable 2D puzzle platformer slice: three rooms, checkpoint saves, tile collision, a movable crate, a gate switch, and a short tutorial. Implement the core loop in TypeScript. Split rendering, input, game state, and persistence. Explain how to tune difficulty and list manual test cases.',
      'صمم نموذجًا قابلًا للعب من لعبة ألغاز ومنصات ثنائية الأبعاد: ثلاث غرف ونقاط حفظ وتصادم وصندوق متحرك ومفتاح بوابة وشرح قصير. نفّذ حلقة اللعب في TypeScript وافصل الرسم والمدخلات والحالة والحفظ. واشرح تعديل الصعوبة واختبار اللعبة.'
    ]},
    {label:['Large · milestone across systems','كبير · مرحلة على مستوى عدة أنظمة'],calls:90,ctx:18000,out:8500,text:[
      'Plan a milestone for an open-source 3D exploration game. Specify chunk streaming, inventory, save migration, controller accessibility, and frame-time targets. Provide architecture, module interfaces, risk tests, and incremental implementation steps. Work in small patches. Include failure cases, fallback behavior, performance counters, and a playtest checklist.',
      'خطط لمرحلة من لعبة استكشاف ثلاثية الأبعاد مفتوحة المصدر. وضّح بث أجزاء العالم والمخزون وترحيل الحفظ ودعم وحدات التحكم وميزانية زمن الإطار. أضف بنية وواجهات واختبارات وخطوات تنفيذ تدريجية وحالات الفشل ومقاييس الأداء وقائمة اختبار اللعب.'
    ]}
  ];
  const words={
    en:{header:'Game prompt cost estimator',badge:'LOCAL ESTIMATE',intro:'Paste a game brief or try a preset. The calculator updates while you type. Everything stays in this tab; no model or API is called.',
      plans:'Plans, prices and allowances',planNote:'Publisher-reported terms, not independent testing. Web prices may differ by region, taxes, store, and rollout. Check the publisher before paying.',
      checked:'Checked ',rates:'Standard text API rates',details:'Publisher pricing & limits',prompt:'Game brief or prompt',
      preset:'Game-size examples',example:'Illustrative prompts and workload assumptions. Not creator results or independent benchmarks.',model:'API model',
      moreInput:'Other input per call (tokens)',moreHelp:'System instructions, code, history, or tool-result text you expect to send again.',
      output:'Estimated output per call (tokens)',outputHelp:'Budget for generated text and any billable reasoning tokens.',
      calls:'Number of calls',override:'Use a known prompt-token count',known:'Prompt tokens from provider',
      estimate:'Prompt tokens (rough estimate)',measured:'Prompt tokens (entered)',counts:'Measured in your pasted prompt',
      chars:'characters',wordCount:'words',countsHint:'Characters and words are counted here; tokens are estimated, not measured unless you enter a provider count.',
      input:'Input',outputShort:'Output',total:'Total',perCall:'Per call',allCalls:'Across all calls',tokens:'tokens',
      totalCost:'Estimated total API cost',rule:'USD per million tokens, uncached Standard rates. No subscription credits, cache discounts, taxes, retries beyond the call count, tool charges, or asset generation included.',
      long:'Above 100,000 input tokens, Haiku 5.5 applies different rates to the whole call.',
      context:'The estimate assumes the same workload on each call. Verify model context and output limits before sending long requests; billing tiers can change. Estimates are not quotes.',
      formula:'Input tokens × input rate + output tokens × output rate, divided by one million, then multiplied by calls.',
      modelColumn:'Model',source:'Source',price:'Price',allowance:'Allowance',
      manual:'Known token counts should come from the model provider. Leave the option off for a rough estimate.',status:'Totals update with your inputs.'},
    ar:{header:'حاسبة تكلفة موجهات الألعاب',badge:'تقدير محلي',intro:'ألصق وصف لعبة أو جرّب مثالًا جاهزًا. تتحدث الحاسبة أثناء الكتابة. تبقى البيانات في هذه الصفحة؛ لا يتصل الموقع بأي نموذج أو API.',
      plans:'الخطط والأسعار وحدود الاستخدام',planNote:'الشروط من الناشرين وليست اختبارات مستقلة. قد تختلف الأسعار حسب المنطقة والضرائب والمتجر وتوقيت الإتاحة. راجع الناشر قبل الدفع.',
      checked:'آخر تحقق: ',rates:'أسعار API النصية القياسية',details:'أسعار الناشر والحدود',prompt:'وصف اللعبة أو الموجه',
      preset:'أمثلة لأحجام الألعاب',example:'موجهات وافتراضات توضيحية؛ ليست نتائج منشئين ولا اختبارات مستقلة.',model:'نموذج API',
      moreInput:'توكنز إدخال أخرى لكل طلب',moreHelp:'تعليمات النظام أو الشفرة أو السجل أو نتائج الأدوات التي ترسلها مرة أخرى.',
      output:'توكنز الإخراج المقدّرة لكل طلب',outputHelp:'ضع ميزانية للنص الناتج وأي توكنز تفكير قد تُحتسب.',
      calls:'عدد الطلبات',override:'استخدم عدد توكنز الموجه المعروف',known:'توكنز الموجه من مزود النموذج',
      estimate:'توكنز الموجه (تقدير تقريبي)',measured:'توكنز الموجه (العدد المدخل)',counts:'المقاس في النص الملصق',
      chars:'حرف',wordCount:'كلمة',countsHint:'نعد الأحرف والكلمات هنا؛ أما التوكنز فتقديرية ما لم تدخل قياس المزود.',
      input:'الإدخال',outputShort:'الإخراج',total:'الإجمالي',perCall:'لكل طلب',allCalls:'عبر كل الطلبات',tokens:'توكنز',
      totalCost:'التكلفة المقدّرة لاستخدام API',rule:'دولار لكل مليون توكن بالسعر القياسي دون تخزين مؤقت. لا يشمل الرصيد أو الخصومات أو الضرائب أو الأدوات أو توليد الأصول أو المحاولات خارج العدد المحدد.',
      long:'لأكثر من 100,000 توكن إدخال، يطبّق Haiku 5.5 سعرًا مختلفًا على كامل الطلب.',
      context:'يفترض التقدير نفس حجم العمل في كل طلب. تحقّق من حدود السياق والإخراج قبل الطلبات الطويلة؛ قد تتغير شرائح السعر. الأرقام تقديرات وليست عروض أسعار.',
      formula:'(توكنز الإدخال × سعر الإدخال + توكنز الإخراج × سعر الإخراج) ÷ مليون × عدد الطلبات.',
      modelColumn:'النموذج',source:'المصدر',price:'السعر',allowance:'الحدود',
      manual:'استخدم قياس مزود النموذج إن توفر، وإلا اترك الخيار مغلقًا للحصول على تقدير تقريبي.',status:'تتغير الإجماليات حسب المدخلات.'}
  };
  const MAX=200000,MAX_CALLS=10000,MAX_TEXT=500000;
  const nat=(x,max=MAX)=>Number.isFinite(Number(x))?Math.min(max,Math.max(0,Math.trunc(Number(x)))):0;
  function measure(value,lang='en'){
    const str=String(value||'');
    let characters=0, ascii=0;
    for(const ch of str){characters++;if(ch.codePointAt(0)<128)ascii++;}
    const wordRuns=()=>(str.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’][\p{L}\p{N}\p{M}]+)*/gu)||[]).length;
    let wordCount=0;
    if(characters<25000&&Intl.Segmenter) {
      for(const item of new Intl.Segmenter(lang,{granularity:'word'}).segment(str))if(item.isWordLike)wordCount++;
    } else wordCount=wordRuns();
    return {characters,wordCount,rough:Math.ceil(ascii/4+(characters-ascii)/2)};
  }
  function compute(config){
    const row=models.find(x=>x[0]===config.model)||models[0];
    const prompt=nat(config.prompt),extra=nat(config.extra);
    const input=prompt+extra,output=nat(config.output), calls=Math.max(1,nat(config.calls,MAX_CALLS));
    const long=Boolean(row[5] && input>row[5]);
    const inputRate=long?row[6]:row[2], outputRate=long?row[7]:row[3];
    const inputCost=input*inputRate/1e6, outputCost=output*outputRate/1e6;
    return {input,output,calls,inputRate,outputRate,inputCost,outputCost,perCall:inputCost+outputCost,
      total:(inputCost+outputCost)*calls,inputTotal:input*calls,outputTotal:output*calls,long,source:row[4]};
  }
  const hero='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M7 8h10m-9 5h2m4 0h2m-8 4h2m4 0h2"/></svg>';
  const safeURL=u=>String(u).startsWith('https://')?u:'#';
  const esc=t=>String(t??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const money=x=>'$'+(x===0?'0.00':x<0.000001?'<0.000001':x.toFixed(x>=1?4:6).replace(/(\.\d{2}\d*?[1-9])0+$|(\.\d{2})0+$/,'$1$2'));
  const rate=x=>'$'+x.toFixed(2);
  const formNum=(id,caption,help,max,initial,min=0)=>'<label class="aip-field"><span>'+esc(caption)+'</span><input id="'+id+'" type="number" min="'+min+'" max="'+max+'" step="1" inputmode="numeric" value="'+initial+'">'+(help?'<small>'+esc(help)+'</small>':'')+'</label>';
  const sourceLink=(url,label)=>'<a href="'+esc(safeURL(url))+'" target="_blank" rel="noopener noreferrer">'+esc(label)+'</a>';
  const stateByRoot=new WeakMap();
  function mount(root,language=document.documentElement.lang){
    if(!root)return;
    const lang=String(language).toLowerCase().startsWith('ar')?'ar':'en',ar=lang==='ar',t=words[lang], locale=ar?'ar-SA':'en-US';
    const both=(pair)=>pair[ar?1:0];
    const prev=stateByRoot.get(root)||{model:models[0][0],preset:0,manual:false,customKnown:'',isCustom:false,prompt:both(presets[0].text),ctx:presets[0].ctx,out:presets[0].out,calls:presets[0].calls};
    const state={...prev};
    if(!state.isCustom)state.prompt=both(presets[state.preset].text);
    root.classList.add('aip');
    root.dataset.language=lang;
    root.innerHTML=
      '<div class="aip-heading"><span class="aip-flag">'+hero+esc(t.badge)+'</span><h2>'+esc(t.header)+'</h2><p>'+esc(t.intro)+'</p></div>'+
      '<div class="aip-calculator"><div class="aip-controls">'+
        '<div class="aip-presets" role="group" aria-label="'+esc(t.preset)+'">'+presets.map((p,i)=>'<button type="button" data-aip-preset="'+i+'" aria-pressed="'+(i===state.preset&&!state.isCustom)+'">'+esc(both(p.label))+'</button>').join('')+'</div>'+
        '<p class="aip-help">'+esc(t.example)+'</p>'+
        '<label class="aip-field"><span>'+esc(t.prompt)+'</span><textarea id="aip-prompt" rows="5" maxlength="'+MAX_TEXT+'" dir="auto"></textarea></label>'+
        '<div id="aip-counts" class="aip-help"></div>'+
        '<div class="aip-grid"><label class="aip-field aip-wide"><span>'+esc(t.model)+'</span><select id="aip-model">'+models.map(r=>'<option value="'+r[0]+'">'+esc(r[1])+'</option>').join('')+'</select></label>'+
        formNum('aip-extra',t.moreInput,t.moreHelp,MAX,state.ctx)+formNum('aip-out',t.output,t.outputHelp,MAX,state.out)+formNum('aip-calls',t.calls,'',MAX_CALLS,state.calls,1)+
        '<label class="aip-check"><input id="aip-manual" type="checkbox"> <span>'+esc(t.override)+'</span></label>'+
        '<div id="aip-known-wrap" class="aip-wide" hidden>'+formNum('aip-known',t.known,t.manual,MAX,0)+'</div></div></div>'+
      '<div class="aip-totals"><p class="aip-total-label">'+esc(t.totalCost)+'</p><output id="aip-total" aria-live="polite" aria-atomic="true"></output><p id="aip-calc-line"></p><div class="aip-table-wrap"><table><thead><tr><th scope="col"></th><th scope="col">'+esc(t.perCall)+'</th><th scope="col">'+esc(t.allCalls)+'</th></tr></thead><tbody id="aip-breakdown"></tbody></table></div><p id="aip-model-rate" class="aip-help"></p><p class="aip-help">'+esc(t.rule)+'</p></div></div>'+
      '<details class="aip-method"><summary>'+esc(t.rates)+' · '+esc(t.checked)+day+'</summary><p>'+esc(t.countsHint)+'</p><p>'+esc(t.formula)+'</p><p>'+esc(t.context)+'</p><div class="aip-table-wrap"><table><thead><tr><th scope="col">'+esc(t.modelColumn)+'</th><th scope="col">'+esc(t.input)+'</th><th scope="col">'+esc(t.outputShort)+'</th><th scope="col">'+esc(t.source)+'</th></tr></thead><tbody>'+models.map(r=>'<tr><th scope="row">'+esc(r[1])+'</th><td dir="ltr">'+rate(r[2])+'</td><td dir="ltr">'+rate(r[3])+'</td><td>'+sourceLink(r[4],t.source)+'</td></tr>').join('')+'</tbody></table></div><p>'+esc(t.long)+'</p></details>'+
      '<div class="aip-heading aip-plan-heading"><h2>'+esc(t.plans)+'</h2><p>'+esc(t.planNote)+'</p></div><div class="aip-plans">'+Object.entries(details).map(([id,d])=>'<article class="aip-plan" data-aip-plan="'+id+'"><h3>'+esc(d.title)+'</h3><p class="aip-price">'+esc(ar?d.priceAr:d.price)+'</p><p>'+esc(ar?d.limitsAr:d.limits)+'</p><div class="aip-sources">'+sourceLink(d.pricingUrl,t.details)+d.more.map(([en,arabic,url])=>sourceLink(url,ar?arabic:en)).join('')+'</div><small>'+esc(t.checked)+d.updated+'</small></article>').join('')+'</div>';
    const $=id=>root.querySelector('#'+id);
    const prompt=$('aip-prompt'), md=$('aip-model'), x=$('aip-extra'), o=$('aip-out'), c=$('aip-calls'), manual=$('aip-manual'), known=$('aip-known'), wrap=$('aip-known-wrap');
    const num=new Intl.NumberFormat(locale);
    prompt.value=state.prompt;md.value=state.model;manual.checked=state.manual;known.value=state.customKnown;
    let lastStats, lastPrompt;
    const update = () => {
      if(lastPrompt!==prompt.value){lastPrompt=prompt.value;lastStats=measure(lastPrompt,lang);}
      const {characters,wordCount,rough}=lastStats;
      state.model=md.value;state.prompt=prompt.value;state.ctx=x.value;state.out=o.value;state.calls=c.value;state.manual=manual.checked;state.customKnown=known.value;
      wrap.hidden=!state.manual;
      const override=state.manual&&known.value!=='';
      const promptCount=override?nat(known.value):rough;
      const result=compute({model:md.value,prompt:promptCount,extra:x.value,output:o.value,calls:c.value});
      $('aip-counts').textContent=t.counts+': '+num.format(characters)+' '+t.chars+' · '+num.format(wordCount)+' '+t.wordCount+' · '+(override?t.measured:t.estimate)+': '+num.format(promptCount);
      $('aip-total').textContent=money(result.total);
      $('aip-calc-line').textContent=num.format(result.inputTotal+result.outputTotal)+' '+t.tokens+' · '+num.format(result.calls)+' '+t.calls.toLowerCase();
      const row=(name,one,all,cost)=>'<tr><th scope="row">'+esc(name)+'</th><td>'+num.format(one)+' '+esc(t.tokens)+'</td><td>'+num.format(all)+' '+esc(t.tokens)+' <small dir="ltr">'+esc(money(cost))+'</small></td></tr>';
      $('aip-breakdown').innerHTML=row(t.input,result.input,result.inputTotal,result.inputCost*result.calls)+row(t.outputShort,result.output,result.outputTotal,result.outputCost*result.calls)+'<tr class="aip-total-row"><th scope="row">'+esc(t.total)+'</th><td dir="ltr">'+esc(money(result.perCall))+'</td><td dir="ltr">'+esc(money(result.total))+'</td></tr>';
      $('aip-model-rate').innerHTML='<span dir="ltr">'+rate(result.inputRate)+' / '+rate(result.outputRate)+'</span> '+esc(t.input)+' / '+esc(t.outputShort)+' · '+sourceLink(result.source,t.source)+(result.long?' · '+esc(t.long):'');
      stateByRoot.set(root,state);
    };
    prompt.addEventListener('input',()=>{state.isCustom=true;root.querySelectorAll('[data-aip-preset]').forEach(b=>b.setAttribute('aria-pressed','false'));update();});
    [md,x,o,c,manual,known].forEach(el=>el.addEventListener('input',update));
    root.querySelectorAll('[data-aip-preset]').forEach(button=>button.addEventListener('click',()=>{
      const index=Number(button.dataset.aipPreset), p=presets[index];
      state.preset=index;state.isCustom=false;prompt.value=both(p.text);x.value=p.ctx;o.value=p.out;c.value=p.calls;manual.checked=false;known.value='';
      root.querySelectorAll('[data-aip-preset]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));update();
    }));
    update();
    return root;
  }
  window.AIPricing=Object.freeze({mount,measure,compute});
  const target=()=>document.getElementById('ai-cost-calculator')||document.getElementById('ai-pricing');
  const start=()=>{const el=target();if(el&&!el.dataset.language)mount(el);window.dispatchEvent(new CustomEvent('ai-pricing-ready'));};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
  window.addEventListener('ai-language-change',()=>mount(target()));
})();

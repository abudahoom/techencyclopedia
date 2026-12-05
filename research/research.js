(() => {
  'use strict';
  const root = document.querySelector('#research');
  if (!root) return;
  const standalone = document.body.classList.contains('firmindex-app');
  const dataPath = standalone ? '../research/' : 'research/';
  const $ = (selector, parent=root) => parent.querySelector(selector);
  const h = text => String(text ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const href = url => /^https:\/\/[^ ]+$/i.test(url || '') ? h(url) : null;
  const link = (url, title) => href(url) ? '<a href="'+href(url)+'" target="_blank" rel="noopener noreferrer">'+h(title)+'</a>' : h(title);
  const country = {US:'United States',SA:'Saudi Arabia',CN:'China',TW:'Taiwan',KR:'South Korea',GB:'United Kingdom',NL:'Netherlands',JP:'Japan'};
  const regionNames = new Intl.DisplayNames(['en'],{type:'region'});
  const missing = 'Not publicly available in this catalog';
  const compact = Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1});
  const integer = Intl.NumberFormat('en');
  const usd = v => '$'+Intl.NumberFormat('en',{maximumFractionDigits:3}).format(v)+'B';
  const revenueUnit = c => /^[A-Z]{3}$/.test(c.revenueCurrency||'') ? c.revenueCurrency : 'USD';
  const revenueValue = (c,v)=>revenueUnit(c)==='USD'?usd(v):revenueUnit(c)+' '+Intl.NumberFormat('en',{maximumFractionDigits:2}).format(v)+'B';
  const slug = id => /^[a-z0-9-]+$/.test(id) ? id : '';
  const norm = v => String(v ?? '').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const rangeOptions = [['3','3M'],['6','6M'],['12','1Y'],['24','2Y'],['max','Max'],['min','Min'],['custom','Custom']];
  const state = {company:null, tab:'overview', range:'12', from:'', to:'', query:'', advanced:false, country:'', sector:'', ownership:'', sort:'name', minFounded:'', maxFounded:'', savedOnly:false};
  let catalog=[], byId=new Map(), pageviews={}, cohort=[], loaded=false, failed=false, saved=new Set();
  try {saved=new Set(JSON.parse(localStorage.getItem('fi-saved') || '[]'));} catch {}
  function save() {try{localStorage.setItem('fi-saved',JSON.stringify([...saved]));}catch{}}
  const isResearch = () => standalone || location.hash==='#research' || /^#company-[a-z0-9-]+$/.test(location.hash);
  function route(initial=false) {
    const show=isResearch(), was=!root.hidden;
    root.hidden=!show;
    document.body.classList.toggle('fi-mode',show);
    document.querySelectorAll('[data-fi-nav]').forEach(a=>{ if(show) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    if (!show) { if (was && !initial) {const dest = document.getElementById(location.hash.slice(1)); if(dest) requestAnimationFrame(()=>dest.scrollIntoView());} return; }
    const company=location.hash.startsWith('#company-')?location.hash.slice(9):null;
    if(state.company!==company){state.company=company;state.tab='overview';state.range='12';state.from='';state.to='';state.series='';state.grain='month';}
    render();
    if(!initial) window.scrollTo({top:0,behavior:'instant'});
    if(standalone){const button=document.getElementById('fx-export');if(button)button.disabled=!byId.has(state.company);}
  }
  function distance1(a,b) {
    if(Math.abs(a.length-b.length)>1) return false;
    for(let i=0,j=0,n=0;i<a.length||j<b.length;) {
      if(i<a.length&&j<b.length&&a[i]===b[j]) {i++;j++;continue;}
      if(++n>1) return false;
      if(a.length===b.length&&i+1<a.length&&a[i]===b[j+1]&&a[i+1]===b[j]) return a.slice(i+2)===b.slice(j+2);
      if(a.length>=b.length)i++; if(b.length>=a.length)j++;
    }
    return true;
  }
  function matches(c, q) {
    q=norm(q); if(!q) return 1;
    const names=[c.name,c.legal,c.ticker,...(c.aliases||[]),...(c.people||[]).map(p=>p[0])].filter(Boolean).map(norm);
    if(names.includes(q)) return 120;
    if(names.some(n=>n.startsWith(q)))return 95;
    const words=norm([names.join(' '),c.sector,c.country,c.products.join(' ')].join(' ')).split(/\s+/);
    let score=0;
    for(const term of q.split(/\s+/)){
      if(words.includes(term)) score+=14;
      else if(words.some(w=>w.startsWith(term))) score+=8;
      else if(term.length>=4&&words.some(w=>distance1(term,w)))score+=4;
      else return 0;
    }
    return score;
  }
  window.firmIndexSearch = query => loaded && norm(query) ? catalog.map(c=>[matches(c,query),c]).filter(x=>x[0]>0)
    .sort((a,b)=>b[0]-a[0]||a[1].name.localeCompare(b[1].name)).slice(0,4)
    .map(([score,c])=>[score>90 ? 140+score : 55+score,{kind:'Company',title:c.name,crumb:h(c.sector+' · '+c.country),href:'#company-'+c.id}]) : [];
  const monthStart = d => d.slice(0,7)+'-01';
  const shift = (date,m) => { const d=new Date(date+'T00:00:00Z');d.setUTCDate(1);d.setUTCMonth(d.getUTCMonth()+m);return d.toISOString().slice(0,10);};
  function viewSeries(id) { return pageviews[id]?.observations || []; }
  function globalMonth() {
    return Object.values(pageviews).flatMap(x=>x.observations.slice(-1).map(y=>y[0])).sort().at(-1);
  }
  function ranked(date) {
    const pairs = cohort.map(c=>[c.id,viewSeries(c.id).find(p=>p[0]===date)?.[1]]).filter(x=>Number.isFinite(x[1]));
    pairs.sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
    return pairs;
  }
  function rankAt(id,date) {
    const pairs=ranked(date), entry=pairs.find(x=>x[0]===id);
    return entry && pairs.length===cohort.length ? 1+pairs.filter(x=>x[1]>entry[1]).length : null;
  }
  const heat = x => Math.round(Math.min(100,Math.log10(x+1)/6*100));
  function comparison(c){
    const latest=globalMonth(), prev=latest&&shift(latest,-1);
    const values=viewSeries(c.id), curr=values.find(p=>p[0]===latest), last=values.find(p=>p[0]===prev);
    const rr=c.revenue||[];
    const growth=(a,b)=>b[1]>0?100*(a[1]/b[1]-1):null;
    return {latest, curr, last, growth:rr.length>=2?growth(rr.at(-1),rr.at(-2)):null,
      priorGrowth:rr.length>=3?growth(rr.at(-2),rr.at(-3)):null,
      heat:curr?heat(curr[1]):null, prevHeat:last?heat(last[1]):null,
      rank:latest?rankAt(c.id,latest):null, prevRank:prev?rankAt(c.id,prev):null};
  }
  function delta(a,b,unit='',inverted=false) {
    if(a==null||b==null) return '';
    const d=inverted?b-a:a-b;
    if(Math.abs(d)<.05)return ' <span class="fi-muted">→ same</span>';
    return ' <span class="'+(d>0?'fi-up':'fi-down')+'">'+(d>0?'↑':'↓')+' '+Math.abs(d).toFixed(unit===' pp'?1:0)+unit+'</span>';
  }
  function pickOptions(values, selected) {return values.map(v=>'<option value="'+h(v)+'"'+(v===selected?' selected':'')+'>'+h(v)+'</option>').join('');}
  const recentDirectory=()=>standalone&&location.hash==="#new-companies";
  const lastCompanyBatch=()=>catalog.reduce((latest,c)=>c.addedOn&&c.addedOn>latest?c.addedOn:latest,"");
  function resultHTML() {
    const recent=recentDirectory(), batch=recent?lastCompanyBatch():"";
    let list=catalog.map(c=>[matches(c,state.query),c]).filter(([s,c])=>s&&(!recent||batch&&c.addedOn===batch)&&(!state.country||c.country===state.country)&&(!state.sector||c.sector===state.sector)&&(!state.ownership||c.ownership===state.ownership)&&(!state.minFounded||(c.founded&&c.founded>=+state.minFounded))&&(!state.maxFounded||(c.founded&&c.founded<=+state.maxFounded))&&(!state.savedOnly||saved.has(c.id)));
    if(state.sort==='attention') { const month=globalMonth(); const reads=c=>viewSeries(c.id).find(p=>p[0]===month)?.[1]||0; list.sort((a,b)=>reads(b[1])-reads(a[1])); }
    else list.sort((a,b)=>b[0]-a[0]||a[1].name.localeCompare(b[1].name));
    const results=$('#fi-results');
    $('#fi-count').textContent=list.length+' of '+catalog.length+' profiles'+(recent?' · '+tr('Latest additions'):'')+(state.savedOnly?' · saved only':'');
    results.innerHTML=list.length?list.map(([,c])=>
      '<a class="fi-result fx-hover" href="#company-'+c.id+'" aria-label="'+h(c.name)+'">'+
      '<div class="fi-tags"><span class="fi-badge">'+h(c.sector)+'</span><span class="fi-badge">'+h(c.ownership)+'</span></div>'+
      '<div class="fx-result-title">'+(standalone?'<span class="fx-result-mark" aria-hidden="true">'+h(stamp(c))+'</span>':'')+'<h3>'+h(c.name)+'</h3></div>'+
      '<p class="fi-muted">'+h(c.country)+(c.ticker?' · '+h(c.ticker):'')+'</p><p>'+h(c.summary||c.products.join(' · '))+'</p></a>'
    ).join(''):'<p class="fi-panel">No companies match. Try another name, ticker, or filter.</p>';
  }
  function headLinks(){if(standalone) return '<nav class="fi-header-links fx-breadcrumbs" aria-label="Research navigation"><a href="#research">'+h(tr('Company directory'))+'</a>'+(state.company?'<span aria-hidden="true">›</span><span>'+h(byId.get(state.company)?.name||'Profile')+'</span>':'')+'<div class="fx-workspace"><span>'+h(tr('Split screen'))+'</span><a href="../split/?left=firm&amp;right=tech&amp;from=firm" target="_top" data-split-launch >'+h(tr('Tech Encyclopedia'))+'</a><a href="../split/?left=firm&amp;right=ai&amp;from=firm" target="_top" data-split-launch >'+h(tr('AI Encyclopedia'))+'</a></div></nav>';return '<nav class="fi-header-links" aria-label="Research navigation"><a href="#cover">Encyclopedia home</a><a href="#toc">Encyclopedia topics</a><a href="#research">Company directory</a><a href="https://github.com/abudahoom/techencyclopedia">Open source on GitHub</a></nav>';}
  function directory() {
    root.innerHTML=headLinks()+'<div class="fi-hero"><p class="fi-kicker">'+(standalone?'Independent company research':'The Tech Encyclopedia / Company research')+'</p><h1>FirmIndex</h1><p>Research companies, people, funding, and technology. Compare public signals and open the sources behind the numbers. Free, open source, and no account needed.</p></div><div class="fi-tool"><div class="fi-tools"><input type="search" id="fi-query" aria-label="Search companies, people, and tickers" placeholder="Search companies, people, and tickers…" value="'+h(state.query)+'"><button type="button" id="fi-toggle" aria-expanded="'+state.advanced+'" aria-controls="fi-advanced">Advanced filters</button><button type="button" id="fi-saved" aria-pressed="'+state.savedOnly+'">Saved ('+saved.size+')</button></div><div id="fi-advanced" class="fi-filter-grid"'+(state.advanced?'':' hidden')+'><label>Country<select data-filter="country"><option value="">All countries</option>'+pickOptions([...new Set(catalog.map(c=>c.country))].sort(),state.country)+'</select></label><label>Industry<select data-filter="sector"><option value="">All industries</option>'+pickOptions([...new Set(catalog.map(c=>c.sector))].sort(),state.sector)+'</select></label><label>Ownership<select data-filter="ownership"><option value="">Any ownership</option>'+pickOptions(['Public','Private','Subsidiary'],state.ownership)+'</select></label><label>Sort by<select data-filter="sort"><option value="name"'+(state.sort==='name'?' selected':'')+'>Relevance / name</option><option value="attention"'+(state.sort==='attention'?' selected':'')+'>Research attention</option></select></label><label>Founded from<input type="number" min="1700" max="2100" data-filter="minFounded" value="'+h(state.minFounded)+'"></label><label>Founded to<input type="number" min="1700" max="2100" data-filter="maxFounded" value="'+h(state.maxFounded)+'"></label><button type="button" id="fi-reset">Reset filters</button></div></div><div class="fx-dir-note"><p id="fi-count" class="fi-muted" aria-live="polite"></p>'+(standalone?'<nav class="fx-quick" aria-label="Featured companies">'+(recentDirectory()?'<a href="#research">'+h(tr('All companies'))+'</a>':'<a href="#new-companies">'+h(tr('Latest additions'))+'</a>')+[['consensus','Consensus'],['openai','OpenAI'],['nvidia','NVIDIA'],['amazon','Amazon'],['sony','Sony']].filter(x=>byId.has(x[0])).map(x=>'<a href="#company-'+x[0]+'">'+x[1]+'</a>').join('')+'</nav>':'')+'</div><div id="fi-results" class="fi-list"></div>';
    $('#fi-query').addEventListener('input',e=>{state.query=e.target.value;resultHTML();});
    $('#fi-toggle').onclick=e=>{state.advanced=!state.advanced;$('#fi-advanced').hidden=!state.advanced;e.currentTarget.setAttribute('aria-expanded',state.advanced);};
    $('#fi-saved').onclick=e=>{state.savedOnly=!state.savedOnly;e.currentTarget.setAttribute('aria-pressed',state.savedOnly);resultHTML();};
    root.querySelectorAll('[data-filter]').forEach(el=>el.addEventListener('change',e=>{state[e.target.dataset.filter]=e.target.value;resultHTML();}));
    $('#fi-reset').onclick=()=>{Object.assign(state,{country:'',sector:'',ownership:'',minFounded:'',maxFounded:'',sort:'name',savedOnly:false,query:''});directory();$('#fi-query').focus();};
    resultHTML();translate(root);
  }
  function fmtDate(s) {return s?.slice(0,7)||'—';}
  function dates(c){
    const all=[...viewSeries(c.id),...(c.funding||[]),...(c.revenue||[])].map(x=>x[0]).sort();
    const end=all.at(-1)||'2026-11-01';
    if(state.range==='max')return [all[0]||'',end];
    if(state.range==='custom')return [state.from,state.to];
    return [shift(monthStart(end),state.range==='min'?-1:1-Number(state.range)),end];
  }
  function section(title,html){return '<section class="fi-panel"><h2>'+h(title)+'</h2>'+html+'</section>';}
  function dl(rows){return '<dl class="fi-dl">'+rows.map(([k,v])=>'<div><dt>'+h(k)+'</dt><dd>'+String(v??h(missing))+'</dd></div>').join('')+'</dl>';}
  function table(headers,rows){return '<div class="fi-scroll"><table><thead><tr>'+headers.map(k=>'<th scope="col">'+h(k)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';}
  const dayLabel = (date, grain) => new Intl.DateTimeFormat(currentLang(), {
    timeZone:'UTC', year:'numeric', month:'short', ...(grain==='month'?{}:{day:'numeric'})
  }).format(new Date(date+'T00:00:00Z'));
  const nextDay = (date, days) => new Date(Date.parse(date+'T00:00:00Z')+days*86400000).toISOString().slice(0,10);
  const chartLabels = {
    'Wikipedia reads':'قراءات ويكيبيديا','Daily':'يومي','Monthly':'شهري','Date':'التاريخ','Value':'القيمة',
    'Use ← and → to explore the chart.':'استخدم السهمين لاستكشاف الرسم البياني.',
    'Previous observation':'القراءة السابقة','Change from previous observation':'التغيّر منذ القراءة السابقة',
    'Reported fiscal year end':'نهاية السنة المالية المعلنة','Funding announcement':'إعلان التمويل',
    'UTC day':'اليوم بتوقيت UTC','Available days are shown; missing days are not estimated.':'تظهر الأيام المتاحة فقط، من دون تقدير للأيام المفقودة.',
    'Loading daily Wikimedia readings…':'جارٍ تحميل القراءات اليومية من ويكيميديا…',
    'Daily readings could not load. Try again or switch to Monthly.':'تعذر تحميل القراءات اليومية. حاول مجددًا أو اختر العرض الشهري.',
    'Retry daily readings':'إعادة تحميل القراءات اليومية','No daily observations in this range.':'لا توجد قراءات يومية في هذا النطاق.'
  };
  const ct = t => currentLang()==='ar' ? (chartLabels[t]||tr(t)) : t;
  function plot(data,title,formatter=integer.format,invert=false,meta={}) {
    if(!data.length)return '<p class="fi-muted">'+h(tr('No observations in this range.'))+'</p>';
    const W=meta.width||690,H=214,x0=meta.left||66,x1=W-14,y0=16,y1=175;
    const values=data.map(x=>x[1]), low=Math.min(invert?1:0,...values), high=Math.max(low+1,...values);
    const y=v=>invert?y0+(y1-y0)*(v-low)/(high-low):y1-(y1-y0)*(v-low)/(high-low);
    const times=data.map(x=>Date.parse(x[0]+'T00:00:00Z'));
    const chart=data.map((p,i)=>[times[0]===times.at(-1)?(x0+x1)/2:x0+(x1-x0)*(times[i]-times[0])/(times.at(-1)-times[0]),y(p[1])]);
    const xLabels=(times[0]===times.at(-1)?[0]:(W>=480?[0,.25,.5,.75,1]:W>=320?[0,.5,1]:[0,1]));
    const shortWindow=times.at(-1)-times[0]<100*86400000;
    const tickDate=t=>{
      const iso=new Date(times[0]+t*(times.at(-1)-times[0])).toISOString().slice(0,10);
      if(times[0]===times.at(-1))return dayLabel(iso,meta.grain);
      return new Intl.DateTimeFormat(currentLang(),{timeZone:'UTC',month:'short',...(shortWindow?{day:'numeric'}:{year:'2-digit'})}).format(new Date(iso+'T00:00:00Z'));
    };
    const axis=formatter;
    const exact=meta.exact||formatter;
    const date=(value)=>dayLabel(value,meta.grain);
    const lines=(meta.grain==='day'? chart.reduce((runs,p,i)=>{if(i===0||times[i]-times[i-1]>86400000)runs.push([]);runs.at(-1).push(p);return runs;},[]):[chart]);
    return '<div class="fi-chart-frame" tabindex="0" aria-label="'+h(title+'. '+ct('Use ← and → to explore the chart.'))+'">'+
      '<svg class="fi-chart" role="img" aria-label="'+h(title)+'" viewBox="0 0 '+W+' '+H+'">'+[0,.25,.5,.75,1].map(t=>'<line x1="'+x0+'" x2="'+x1+'" y1="'+y(low+(high-low)*t)+'" y2="'+y(low+(high-low)*t)+'"></line><text x="'+(x0-6)+'" y="'+(y(low+(high-low)*t)+4)+'" text-anchor="end">'+h(axis(low+(high-low)*t))+'</text>').join('')+
      lines.map(group=>'<polyline class="fi-path" points="'+group.map(p=>p.map(x=>x.toFixed(2)).join(',')).join(' ')+'"></polyline>').join('')+
      chart.map((p,i)=>chart.length<=50||meta.grain==='day'&&(i===0||i===chart.length-1||
        times[i]-times[i-1]>86400000||times[i+1]-times[i]>86400000)?'<circle cx="'+p[0].toFixed(2)+'" cy="'+p[1].toFixed(2)+'" r="3"></circle>':'').join('')+
      xLabels.filter(t=>times[0]!==times.at(-1)||t===0).map(t=>'<text x="'+(x0+t*(x1-x0))+'" y="198" text-anchor="'+(t===0?'start':t===1?'end':'middle')+'">'+h(tickDate(t))+'</text>').join('')+
      '<g class="fi-chart-guide" hidden aria-hidden="true"><line y1="'+y0+'" y2="'+y1+'"></line><circle r="4.5"></circle></g></svg>'+
      '<div class="fi-chart-tip" hidden aria-hidden="true"></div><span class="fi-chart-live" role="status"></span></div>'+
      '<details><summary>'+h(currentLang()==='ar'?'عرض البيانات الدقيقة ('+data.length+')':'View exact data ('+data.length+')')+'</summary>'+
      table([ct('Date'),ct('Value')],data.map(x=>[h(date(x[0])),h(exact(x[1]))]))+'</details>';
  }
  function chartInteraction(parent,data,meta) {
    const frame=$('.fi-chart-frame',parent);
    if(!frame)return;
    const svg=$('svg',frame), guide=$('.fi-chart-guide',frame), line=$('line',guide), dot=$('circle',guide), tip=$('.fi-chart-tip',frame), live=$('.fi-chart-live',frame);
    const {width:W,left:x0,exact,grain,label}=meta;
    const x1=W-14,y0=16,y1=175, values=data.map(x=>x[1]), low=Math.min(meta.invert?1:0,...values), high=Math.max(low+1,...values);
    const times=data.map(p=>Date.parse(p[0]+'T00:00:00Z')), first=times[0], span=times.at(-1)-first;
    const offset=i=>span?x0+(x1-x0)*(times[i]-first)/span:(x0+x1)/2;
    let active=-1;
    function hide() { active=-1;guide.setAttribute('hidden','');tip.hidden=true;live.textContent=''; }
    function show(i, keyboard=false) {
      const row=data[i], prev=data[i-1], x=offset(i), fraction=(row[1]-low)/(high-low), y=meta.invert?y0+(y1-y0)*fraction:y1-(y1-y0)*fraction;
      line.setAttribute('x1',x);line.setAttribute('x2',x);dot.setAttribute('cx',x);dot.setAttribute('cy',y);guide.removeAttribute('hidden');
      if(active!==i||tip.hidden){
        const stamp=dayLabel(row[0],grain);
        const period=grain==='day'?ct('UTC day'):grain==='fiscal'?ct('Reported fiscal year end'):grain==='funding'?ct('Funding announcement'):'';
        const prior=prev?(grain==='funding'?ct('Previous observation')+': '+exact(prev[1]):ct('Change from previous observation')+': '+(row[1]>prev[1]?'+':row[1]<prev[1]?'−':'')+exact(Math.abs(row[1]-prev[1])).replace(/^#/,'')+(grain==='day'&&Date.parse(row[0])-Date.parse(prev[0])>86400000?' ('+dayLabel(prev[0],grain)+')':'')):'';
        tip.innerHTML='<strong>'+h(stamp)+'</strong><span><b>'+h(label)+':</b> '+h(exact(row[1]))+'</span>'+
          (row[2]?'<small>'+h(row[2])+'</small>':'')+(prior?'<small>'+h(prior)+'</small>':'')+(period?'<small>'+h(period)+'</small>':'');
        tip.hidden=false;
      }
      const point=new DOMPoint(x,y).matrixTransform(svg.getScreenCTM()), box=frame.getBoundingClientRect();
      const tipX=point.x-box.left;
      tip.style.left=Math.max(0,Math.min(box.width-tip.offsetWidth,tipX+tip.offsetWidth+12>box.width?tipX-tip.offsetWidth-12:tipX+12))+'px';
      tip.style.top=Math.max(2,Math.min(box.height-tip.offsetHeight,point.y-box.top-tip.offsetHeight-10))+'px';
      active=i;
      if(keyboard)live.textContent=tip.innerText;
    }
    function fromPointer(e) {
      const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
      if(p.x<x0-8||p.x>x1+8||p.y<0||p.y>y1+12){hide();return;}
      const target=first+(p.x-x0)/(x1-x0)*span;
      let l=0,r=times.length-1;
      while(l<r){const mid=(l+r)>>1;if(times[mid]<target)l=mid+1;else r=mid;}
      if(l>0&&target-times[l-1]<times[l]-target)l--;
      show(l);
    }
    svg.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')fromPointer(e);});
    svg.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&document.activeElement!==frame)hide();});
    svg.addEventListener('pointerup',e=>{if(e.pointerType==='touch')fromPointer(e);});
    frame.addEventListener('focus',()=>{if(frame.matches(':focus-visible'))show(data.length-1,true);});
    frame.addEventListener('blur', hide);
    frame.addEventListener('keydown',e=>{
      if(e.key==='Escape'){hide();return;}
      if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
      e.preventDefault();
      const next=e.key==='Home'?0:e.key==='End'?data.length-1:Math.max(0,Math.min(data.length-1,(active===-1?data.length-1:active)+(e.key==='ArrowRight'?1:-1)));
      show(next,true);
    });
  }
  const dailyCache=new Map();
  function dailyUrl(c,from,to) {
    const item=pageviews[c.id], series=item?.observations;
    if(!series?.length||!item.article)return '';
    const lower=from||series[0][0];
    const latest=nextDay(shift(series.at(-1)[0],1),-1);
    const end=to&&state.range==='custom'?to:latest;
    const todayUTC=new Date().toISOString().slice(0,10);
    const upper=end<todayUTC?end:nextDay(todayUTC,-1);
    if(lower>upper)return '';
    return 'https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/'+
      encodeURIComponent(item.article.replaceAll(' ','_'))+'/daily/'+lower.replaceAll('-','')+'/'+upper.replaceAll('-','');
  }
  function getDaily(url) {
    if(!dailyCache.has(url)){
      if(dailyCache.size>=24)dailyCache.delete(dailyCache.keys().next().value);
      dailyCache.set(url,fetch(url,{credentials:'omit',signal:AbortSignal.timeout(12000)})
        .then(res=>{if(res.status===404)return {items:[]};if(!res.ok)throw Error('Wikimedia '+res.status);return res.json();})
        .then(json=>json.items.filter(item=>/^\d{10}$/.test(item.timestamp)&&Number.isInteger(item.views)&&item.views>=0)
          .map(({timestamp:t,views})=>[t.slice(0,4)+'-'+t.slice(4,6)+'-'+t.slice(6,8),views]).sort((a,b)=>a[0].localeCompare(b[0])))
        .catch(error=>{dailyCache.delete(url);throw error;}));
    }
    return dailyCache.get(url);
  }
  function rangeControls(prefix='fi'){
    return '<div class="fi-controls" role="group" aria-label="Chart date range">'+rangeOptions.map(([id,name])=>'<button type="button" data-range="'+id+'" aria-pressed="'+(id===state.range)+'">'+name+'</button>').join('')+'</div><div id="'+prefix+'-custom" class="fi-controls"'+(state.range==='custom'?'':' hidden')+'><label>From <input type="date" id="'+prefix+'-from" value="'+h(state.from)+'"></label><label>To <input type="date" id="'+prefix+'-to" value="'+h(state.to)+'"></label><button type="button" id="'+prefix+'-apply">Apply dates</button> <span id="'+prefix+'-range-error" role="status"></span></div>';
  }
  function stamp(c) {
    return (c.ticker || c.name.split(/[\s-]+/).slice(0,2).map(s=>s[0]).join('') || 'FI').slice(0,4).toUpperCase();
  }
  const labels = {
    'Latest additions':'الإضافات الأخيرة','All companies':'كل الشركات','Other financing disclosures':'إفصاحات تمويل أخرى','AI Encyclopedia entry':'إدخال موسوعة الذكاء الاصطناعي','Headquarters':'المقر الرئيسي','Company directory':'دليل الشركات','Company performance':'أداء الشركة','Company details':'بيانات الشركة','Funding':'التمويل','Revenue':'الإيرادات','Heat':'الاهتمام','Rank':'الترتيب','Overview':'نظرة عامة','Financials':'البيانات المالية','People':'الأشخاص','Technology':'التقنية','Sources':'المصادر','Export':'تصدير','Profile PDF':'ملف الشركة PDF','Data CSV':'البيانات CSV','Full company ZIP':'ملف الشركة الكامل ZIP','Source code':'الشيفرة المصدرية','Tech Encyclopedia':'موسوعة التقنية','AI Encyclopedia':'موسوعة الذكاء الاصطناعي','Split screen':'تقسيم الشاشة','Related organizations':'شركات مرتبطة','Public':'عامة','Private':'خاصة','Subsidiary':'شركة تابعة','Advanced filters':'فلاتر متقدمة','Country':'الدولة','Industry':'القطاع','Ownership':'الملكية','Sort by':'ترتيب حسب','Founded from':'التأسيس من','Founded to':'التأسيس إلى','Reset filters':'إعادة ضبط الفلاتر','Official website':'الموقع الرسمي','Annual revenue growth':'نمو الإيرادات السنوية','FirmIndex Rank':'ترتيب FirmIndex','Heat Score':'مؤشر الاهتمام','Disclosed funding':'التمويل المعلن','Reported valuation':'التقييم المعلن','Employees':'الموظفون','Key people':'الشخصيات الرئيسية','Sources and methodology':'المصادر والمنهجية','View source':'عرض المصدر','No observations in this range.':'لا توجد بيانات في هذا النطاق.','Products and website':'المنتجات والموقع','Financial history':'السجل المالي','All indexed funding rounds':'جولات التمويل المفهرسة','People and leadership':'الأشخاص والقيادة','Board, advisors, and employees':'مجلس الإدارة والمستشارون والموظفون','Website and product timeline':'تاريخ الموقع والمنتجات','Research interest':'الاهتمام البحثي','How metrics work':'كيفية احتساب المؤشرات','Search companies, people, and tickers…':'ابحث عن الشركات والأشخاص ورموز التداول…','All industries':'كل القطاعات','All countries':'كل الدول','Any ownership':'كل أنواع الملكية','Compare sourced company metrics across time.':'قارن مؤشرات الشركات عبر الزمن من مصادر موثوقة.','★ Saved':'★ محفوظ','☆ Save company':'☆ احفظ الشركة'
  };
  const currentLang=()=>document.documentElement.lang==='ar'?'ar':'en';
  const tr=t=>currentLang()==='ar'?(labels[t]||t):t;
  function translate(parent) {
    if(!standalone||currentLang()!=='ar')return;
    const walker=document.createTreeWalker(parent,NodeFilter.SHOW_TEXT);
    for(let n=walker.nextNode();n;n=walker.nextNode()){
      const t=n.nodeValue.trim();if(labels[t])n.nodeValue=n.nodeValue.replace(t,labels[t]);
    }
    parent.querySelectorAll('[placeholder]').forEach(e=>{e.placeholder=tr(e.placeholder);});
  }
  function actionBar() {
    if(!standalone)return;
    const lang=document.getElementById('fx-language'), theme=document.getElementById('fx-theme');
    const exportButton=document.getElementById('fx-export'), menu=document.getElementById('fx-export-menu');
    const notice=document.getElementById('fx-notice');
    const store=(key,value)=>{try{ if(value!==undefined)localStorage.setItem(key,value); else return localStorage.getItem(key); }catch{} };
    const skin=()=>{const dark=document.documentElement.dataset.theme==='dark';theme.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');theme.title=dark?'Light mode':'Dark mode';theme.querySelector('path').setAttribute('d',dark?'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19m0-14-1.4 1.4M6.4 17.6 5 19m11-7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z':'M20 15a8 8 0 0 1-11-11A8.8 8.8 0 1 0 20 15Z');};
    document.documentElement.dataset.theme=store('te-theme')||'light';skin();
    theme.onclick=()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';store('te-theme',document.documentElement.dataset.theme);skin();};
    function setLang(code){
      document.documentElement.lang=code; document.documentElement.dir=code==='ar'?'rtl':'ltr';
      lang.querySelector('[data-code]').textContent=code.toUpperCase();
      lang.querySelector('.fx-language-other').textContent=code==='ar'?' / EN':' / AR';
      document.querySelectorAll('[data-copy]').forEach(el=>{el.textContent=tr(el.dataset.copy);});
    }
    setLang(store('te-lang')==='ar'?'ar':'en');
    lang.onclick=()=>{const next=currentLang()==='ar'?'en':'ar';setLang(next);store('te-lang',next);render();lang.focus();};
    function closeExport(){menu.hidden=true;exportButton.setAttribute('aria-expanded','false');}
    exportButton.onclick=()=>{menu.hidden=!menu.hidden;exportButton.setAttribute('aria-expanded',!menu.hidden);if(!menu.hidden)menu.querySelector('button')?.focus();};
    document.addEventListener('click',e=>{if(!e.target.closest('.fx-actions'))closeExport();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!menu.hidden){closeExport();exportButton.focus();}});
    menu.querySelectorAll('button').forEach(el=>{el.onclick=async()=>{
      const c=byId.get(state.company);closeExport();exportButton.focus();if(!c)return;
      try {
        if(!window.FirmIndexExport)throw Error('Export helper failed to load.');
        const m=comparison(c);const sources=[[c.website,'Company profile'],[c.legalSource,'Legal name'],[c.hqSource,'Headquarters'],[c.productSource,'Product information'],[c.contact,'Official business contact'],...(c.fundingNotes||[]).map(r=>[r[2],r[0]+' additional financing disclosure']),...(c.events||[]).map(r=>[r[2],r[0]+' '+r[1]]),[c.parentSource,'Ownership'],[c.employeeSource,'Headcount'],[c.revenueSource,'Revenue'],[pageviews[c.id]?.source,'Wikimedia readership'+(pageviews[c.id]?.article?' · '+pageviews[c.id].article.replaceAll('_',' '):'')],...(c.people||[]).map(p=>[p[2],p[0]]),...(c.funding||[]).map(row=>[row[5],row[0]+' '+row[1]]),...Object.entries(c.revenueSources||{}).map(([date,u])=>[u,date+' revenue filing'])].filter(x=>x[0]).map(x=>[x[1],x[0]]);
        await window.FirmIndexExport.download(el.dataset.export,{
          id:c.id,name:c.name,description:c.summary||c.about||c.sector,
          fields:[['Legal name',c.legal],['Country',c.country],['Sector',c.sector],['Ownership',c.ownership],['Founded',c.founded||'Not indexed'],['Ticker',c.ticker||'Not listed'],['Headcount',c.employees||'Not indexed'],['Products',c.products.join(', ')]],
          metrics:[['Annual revenue growth',m.growth==null?'Not indexed':m.growth.toFixed(1)+'%'],['Research attention rank',m.rank==null?'Not indexed':'#'+m.rank],['Heat Score',m.heat==null?'Not indexed':m.heat+'/100']],
          people:c.people||[],funding:c.funding||[],revenue:(c.revenue||[]).map(r=>[r[0],r[1],c.revenueSources?.[r[0]]||c.revenueSource]),revenueCurrency:revenueUnit(c),attention:viewSeries(c.id).map(r=>[r[0],r[1],pageviews[c.id]?.source]),sources,
        });
        notice.textContent=currentLang()==='ar'?'بدأ التنزيل.':'Download started.';
      }catch(ex){notice.textContent=currentLang()==='ar'?'تعذر إنشاء التنزيل.':ex.message||'Could not create download.';}
      setTimeout(()=>{notice.textContent='';},5500);
    };});
    root.addEventListener('pointermove',e=>{
      const card=e.target.closest('.fx-hover');if(!card||e.pointerType==='touch')return;
      const r=card.getBoundingClientRect();card.style.setProperty('--mx',e.clientX-r.left+'px');card.style.setProperty('--my',e.clientY-r.top+'px');
    },{passive:true});
    root.addEventListener('pointerout',e=>{
      const card=e.target.closest('.fx-hover');if(card&&!card.contains(e.relatedTarget)){card.style.removeProperty('--mx');card.style.removeProperty('--my');}
    },{passive:true});
    root.addEventListener('click',e=>{
      const button=e.target.closest('.fx-metric');if(!button)return;
      const on=button.getAttribute('aria-expanded')==='true';root.querySelectorAll('.fx-metric').forEach(b=>b.setAttribute('aria-expanded','false'));button.setAttribute('aria-expanded',!on);
    });
  }
  function graph(c) {
    const el=$('#fx-chart'); if(!el)return;
    const [from,to]=dates(c);
    const allowed=row=>(!from||row[0]>=from)&&(!to||row[0]<=to);
    const view=viewSeries(c.id);
    const choices=[
      ['attention','Wikipedia reads',view,compact.format,pageviews[c.id]?.source],
      ['heat','Heat',view.map(x=>[x[0],heat(x[1])]),integer.format,pageviews[c.id]?.source],
      ['rank','Rank',view.map(x=>[x[0],rankAt(c.id,x[0])]).filter(x=>x[1]!=null),n=>'#'+Math.round(n),pageviews[c.id]?.source,true],
      ['revenue','Revenue',c.revenue||[],n=>revenueValue(c,n),c.revenueSource],
      ['funding','Funding',(c.funding||[]).map(x=>[x[0],x[2]]),usd,c.funding?.at(-1)?.[5]],
    ].filter(x=>x[2].length);
    const choice=choices.find(x=>x[0]===state.series)||choices[0];
    if(choice)state.series=choice[0];
    const metric=choice?.[0];
    const article=pageviews[c.id]?.article?.replaceAll('_',' ');
    const caption={attention:(article?'English Wikipedia: '+article+' · ':'')+'Article reads, not visits to the company’s website.',heat:'Public-interest score derived from Wikipedia readership'+(article?' of '+article: '')+'.',rank:'Rank among equally covered companies. Smaller is better.',revenue:'Reported annual revenue in '+revenueUnit(c)+' (billions).',funding:'Amounts in indexed public funding announcements, in USD.'};
    const granularity=metric==='attention'&&article;
    const daily=granularity&&state.grain==='day';
    const dailySource=daily?dailyUrl(c,from,to):'';
    const source=daily?dailySource:choice?.[4];
    const width=Math.max(200,el.clientWidth-28||690);
    const exact=['revenue','funding'].includes(metric)
      ?v=>new Intl.NumberFormat(currentLang(),{style:'currency',currency:metric==='funding'?'USD':revenueUnit(c),currencyDisplay:'code',maximumFractionDigits:0}).format(Math.round(v*1e9))
      :metric==='rank'?choice[3]:new Intl.NumberFormat(currentLang()).format;
    const meta={width,left:['revenue','funding'].includes(metric)?79:54,exact,invert:choice?.[5],label:ct(choice?.[1]||''),
      grain:daily?'day':metric==='revenue'?'fiscal':metric==='funding'?'funding':'month'};
    const chosen=choice?.[2].filter(allowed).map(([date,value])=>[date,value,
      metric==='funding'?c.funding.find(row=>row[0]===date)?.[1]:c.events?.find(row=>row[0]===date)?.[1]]);
    const grain=granularity?'<div class="fx-grain" role="group" aria-label="'+h(currentLang()==='ar'?'الفاصل الزمني':'Readership interval')+'">'+
      [['month','Monthly'],['day','Daily']].map(([key,copy])=>'<button type="button" data-grain="'+key+'" aria-pressed="'+((state.grain||'month')===key)+'">'+h(ct(copy))+'</button>').join('')+'</div>':'';
    el.innerHTML='<div class="fx-chart-title"><h2>Company performance</h2><span class="fi-badge">'+h(choice?ct(choice[1]):'Source-backed data')+'</span></div>'+
      '<div class="fx-series" role="group" aria-label="Metric">'+choices.map(x=>'<button type="button" data-series="'+x[0]+'" aria-pressed="'+(choice&&x[0]===choice[0])+'">'+h(ct(x[1]))+'</button>').join('')+'</div>'+
      (choice?'<div class="fx-chart-options">'+rangeControls('chart')+grain+'</div><div class="fx-plot">'+(daily?'<p class="fi-muted" role="status">'+h(ct(dailySource?'Loading daily Wikimedia readings…':'No daily observations in this range.'))+'</p>':plot(chosen,meta.label,choice[3],choice[5],meta))+'</div><p class="fx-range-meta">'+h(caption[metric])+' '+(metric==='funding'?'<button type="button" data-jump-tab="financials">'+h(tr('Sources'))+'</button>':source?link(source,tr('View source')):'')+'</p>':
      '<p class="fi-muted">No source-backed time series is indexed yet. The profile and source links are still available below.</p>');
    const output=$('.fx-plot',el);
    if(!daily&&choice)chartInteraction(output,chosen,meta);
    if(dailySource)getDaily(dailySource).then(rows=>{
      if(!output.isConnected)return;
      output.innerHTML=rows.length?plot(rows,meta.label,choice[3],false,meta)+'<small class="fi-muted">'+h(ct('Available days are shown; missing days are not estimated.'))+'</small>':
        '<p class="fi-muted" role="status">'+h(ct('No daily observations in this range.'))+'</p>';
      chartInteraction(output,rows,meta);
    }).catch(()=>{
      if(!output.isConnected)return;
      output.innerHTML='<p class="fi-muted" role="status">'+h(ct('Daily readings could not load. Try again or switch to Monthly.'))+'</p><button type="button" data-daily-retry>'+h(ct('Retry daily readings'))+'</button>';
      $('[data-daily-retry]',output).onclick=()=>{graph(c);$('[data-grain=day]',el)?.focus({preventScroll:true});};
    });
    el.querySelectorAll('[data-grain]').forEach(b=>b.onclick=()=>{
      if(state.grain===b.dataset.grain)return;
      state.grain=b.dataset.grain; graph(c);$('[data-grain="'+state.grain+'"]',el)?.focus({preventScroll:true});
    });
    el.querySelectorAll('[data-series]').forEach(b=>b.onclick=()=>{
      state.series=b.dataset.series;
      if(state.range!=='custom')state.range=['funding','revenue'].includes(state.series)?'max':'12';
      graph(c);$('#fx-chart [data-series="'+state.series+'"]')?.focus({preventScroll:true});
    });
    el.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>{state.range=b.dataset.range;graph(c);$('#fx-chart [data-range="'+state.range+'"]')?.focus({preventScroll:true});});
    const apply=$('#chart-apply',el);
    if(apply)apply.onclick=()=>{
      const f=$('#chart-from',el).value,t=$('#chart-to',el).value;
      if(f&&t&&f>t){$('#chart-range-error',el).textContent='End date must be after start date.';return;}
      state.from=f;state.to=t;graph(c);$('#chart-apply')?.focus({preventScroll:true});
    };
    const jump=el.querySelector('[data-jump-tab]');
    if(jump)jump.onclick=()=>{const b=$('[data-tab=financials]');b?.click();b?.focus();b?.scrollIntoView({block:'center'});};
    translate(el);
  }
  function standaloneProfile(c) {
    const m=comparison(c), funding=c.funding||[], round=funding.findLast(row=>row[3]!=null);
    if(!state.series){
      state.series=(c.preferredMetric==='funding'&&funding.length?'funding':c.revenue?.length>1?'revenue':viewSeries(c.id).length?'attention':funding.length?'funding':'');
      state.range=['revenue','funding'].includes(state.series)?'max':'12';
    }
    function tile(label,value,change,note) {
      return '<button class="fx-metric fx-hover" type="button" aria-expanded="false" aria-label="'+h(tr(label)+' '+value)+'"><span class="fx-label">'+h(tr(label))+'</span><span class="fx-value">'+h(value)+'</span>'+change+'<small>'+h(note)+'</small><span class="fx-tooltip" aria-hidden="true">'+h(tr(label))+'</span></button>';
    }
    root.innerHTML=headLinks()+
      '<article class="fi-panel fi-profile-top fx-profile fx-hover"><span class="fx-stamp" aria-hidden="true">'+h(stamp(c))+'</span><div><div class="fx-profile-kicker"><h1>'+h(c.name)+'</h1><span class="fi-badge">'+h(tr(c.ownership))+'</span><span class="fi-badge">'+h(c.sector)+'</span></div>'+
      '<p class="fx-description">'+h(c.summary||c.products.join(' · ')||c.sector)+'</p><div class="fx-meta"><span>'+h(c.country)+(c.founded?' · '+h(c.founded):'')+'</span>'+(c.ticker?'<span class="fi-badge">'+h(c.ticker)+'</span>':'')+' '+link(c.website,tr('Official website'))+(c.encyclopediaId&&slug(c.encyclopediaId)?' <a href="../ai/#entry-'+slug(c.encyclopediaId)+'">'+h(tr('AI Encyclopedia entry'))+'</a>':'')+' <button type="button" id="fi-book" aria-pressed="'+saved.has(c.id)+'">'+h(tr(saved.has(c.id)?'★ Saved':'☆ Save company'))+'</button></div></div></article>'+
      '<div class="fx-grid"><aside class="fx-metric-rail" aria-label="Key metrics">'+[
        tile('Annual revenue growth',m.growth==null?'—':(m.growth>0?'+':'')+m.growth.toFixed(1)+'%',delta(m.growth,m.priorGrowth,' pp'),'Reported annual figures'),
        tile('FirmIndex Rank',m.rank==null?'—':'#'+m.rank,delta(m.rank,m.prevRank,' places',true),'Research attention'),
        tile('Heat Score',m.heat==null?'—':String(m.heat),delta(m.heat,m.prevHeat),fmtDate(m.latest)+' · out of 100'),
        tile('Disclosed funding',funding.length?usd(funding.reduce((s,r)=>s+r[2],0)):'—','',funding.length+' indexed rounds'),
        tile('Reported valuation',round?.[3]?usd(round[3]):'—','',round?.[0]||'Not indexed'),
      ].join('')+'</aside><section class="fi-panel fx-chart-shell" id="fx-chart" aria-label="Company performance"></section>'+
      '<aside class="fi-panel fx-snapshot"><h2>Company details</h2>'+dl([
        ['Industry',h(c.sector)],['Employees',h(c.employees||'Not indexed')],['Key people',c.people?.length?c.people.map(p=>link(p[2],p[0])).join(' · '):'Not indexed'],['Parent',c.parent?link(c.parentSource,c.parent):'Not indexed'],
      ])+'</aside></div>'+
      '<nav class="fx-section-nav" aria-label="Company sections">'+['overview','financials','people','technology','sources'].map(x=>'<button type="button" data-tab="'+x+'" aria-pressed="'+(state.tab===x)+'">'+h(tr(x[0].toUpperCase()+x.slice(1)))+'</button>').join('')+'</nav><div id="fi-tab-body"></div>';
    $('#fi-book').onclick=e=>{saved.has(c.id)?saved.delete(c.id):saved.add(c.id);save();e.currentTarget.setAttribute('aria-pressed',saved.has(c.id));e.currentTarget.textContent=tr(saved.has(c.id)?'★ Saved':'☆ Save company');};
    root.querySelectorAll('[data-tab]').forEach(el=>{el.onclick=()=>{state.tab=el.dataset.tab;root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===el));renderTab(c);};});
    graph(c);renderTab(c);translate(root);
  }
  function profile(c) {
    if(standalone)return standaloneProfile(c);
    const m=comparison(c), funding=c.funding||[], latestRound=funding.at(-1);
    const vTotal=funding.reduce((s,r)=>s+r[2],0);
    root.innerHTML=headLinks()+'<div class="fi-panel fi-profile-top"><div class="fi-tags"><span class="fi-badge">'+h(c.sector)+'</span><span class="fi-badge">'+h(c.ownership)+'</span>'+ (c.ticker?'<span class="fi-badge">'+h(c.ticker)+'</span>':'')+'</div><h1>'+h(c.name)+'</h1><p>'+h(c.summary||c.name+' · '+c.sector+' · '+c.country)+'</p>'+(c.parent?'<p>Suborganization of '+(c.parentId&&byId.has(c.parentId)?'<a href="#company-'+slug(c.parentId)+'">'+h(c.parent)+'</a>':link(c.parentSource,c.parent))+'</p>':'')+'<div class="fi-tags"><span class="fi-badge">'+h(c.country)+'</span><span class="fi-badge">Founded '+h(c.founded||'—')+'</span><span class="fi-badge">Employees: '+h(c.employees||'not in dataset')+'</span>'+link(c.website,'Official website')+' <button type="button" id="fi-book" aria-pressed="'+saved.has(c.id)+'">'+(saved.has(c.id)?'★ Saved':'☆ Save company')+'</button></div>'+(c.people?.length?'<p><strong>Key people:</strong> '+c.people.map(p=>link(p[2],p[0])+' ('+h(p[1])+')').join(' · ')+'</p>':'')+(c.about?'<details><summary>Read more about '+h(c.name)+'</summary><p>'+h(c.about)+'</p></details>':'')+'</div>'+
    '<div class="fi-metrics">'+[
      ['Growth Score',m.growth==null?'—':(m.growth>0?'+':'')+m.growth.toFixed(1)+'%',delta(m.growth,m.priorGrowth,' pp'),'Annual revenue growth · no estimate'],
      ['FirmIndex Rank',m.rank==null?'—':'#'+m.rank,delta(m.rank,m.prevRank,' places',true),'Wikipedia attention · '+(cohort.length?cohort.length+' comparable profiles':'no comparable profiles')],
      ['Heat Score',m.heat==null?'—':m.heat+'/100',delta(m.heat,m.prevHeat),'Wikipedia attention · '+fmtDate(m.latest)],
      ['Disclosed funding',funding.length?usd(vTotal):'—','',funding.length?funding.length+' indexed announcements; not lifetime total':'No rounds indexed'],
      ['Reported valuation',latestRound?.[3]?usd(latestRound[3]):'—','',latestRound?'Reported · '+latestRound[0]:'No valuation indexed']
    ].map(([label,value,change,note])=>'<div class="fi-mini"><h3>'+h(label)+'</h3><strong>'+h(value)+'</strong>'+change+'<small>'+h(note)+'</small></div>').join('')+'</div>'+
    '<nav class="fi-controls" aria-label="Company sections">'+['overview','financials','people','technology','sources'].map(x=>'<button type="button" data-tab="'+x+'" aria-pressed="'+(state.tab===x)+'">'+x[0].toUpperCase()+x.slice(1)+'</button>').join('')+'</nav><div id="fi-tab-body"></div>';
    $('#fi-book').onclick=e=>{saved.has(c.id)?saved.delete(c.id):saved.add(c.id);save();e.currentTarget.setAttribute('aria-pressed',saved.has(c.id));e.currentTarget.textContent=saved.has(c.id)?'★ Saved':'☆ Save company';};
    root.querySelectorAll('[data-tab]').forEach(el=>{el.onclick=()=>{state.tab=el.dataset.tab;root.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b===el));renderTab(c);};});
    renderTab(c);
  }
  function renderTab(c) {
    const container=$('#fi-tab-body'), [from,to]=dates(c);
    const rangeFilter=x=>(!from||x[0]>=from)&&(!to||x[0]<=to);
    const attention=viewSeries(c.id).filter(rangeFilter), revenue=(c.revenue||[]).filter(rangeFilter), funding=(c.funding||[]).filter(rangeFilter);
    if(state.tab==='overview'){
      const rankHistory=attention.map(x=>[x[0],rankAt(c.id,x[0])]).filter(x=>x[1]!=null);
      const revAll=c.revenue||[];
      const growthHistory=revAll.slice(1).map((p,i)=>[p[0],100*(p[1]/revAll[i][1]-1)]).filter(rangeFilter);
      const related=catalog.filter(o=>o.id!==c.id&&o.sector===c.sector).slice(0,7);
      const subs=catalog.filter(o=>o.parentId===c.id);
      container.innerHTML=section('Company details',dl([
        ['Legal name',c.legal?h(c.legal):null],['Also known as',c.aliases?.length?h(c.aliases.join(', ')):null],['Country',h(c.country)],...(c.hq?[['Headquarters',h(c.hq)]]:[]),['Founding year',c.founded?h(c.founded):null],['Ownership',h(c.ownership)],['Operating status',h('Operating')],['Organization type',h(c.type||'For-profit company')],['Headcount',c.employees?h(c.employees)+' · '+link(c.employeeSource,'Source'):null],['Industry / hub',h(c.sector)],['Most recent indexed round',c.funding?.length?h(c.funding.at(-1)[1]):null],['Exits',null],['Public contact',c.contact?link(c.contact,'Official contact page'):null],['Phone',null],['Contact email',null],
      ])+(Object.keys(c.social||{}).length?'<p>'+Object.entries(c.social).map(([k,v])=>link(v,k)).join(' · ')+'</p>':'')+'<p>'+link(c.website,'Company profile source')+'</p>')+
      (standalone?'':section('Performance',rangeControls()+'<div class="fi-flow"><div><h3>Heat Score</h3>'+plot(attention.map(x=>[x[0],heat(x[1])]),'Heat Score history')+'</div><div><h3>English Wikipedia reads per month</h3>'+plot(attention,'Monthly Wikipedia reads',compact.format)+'</div><div><h3>FirmIndex Rank · lower is better</h3>'+plot(rankHistory,'Monthly research attention rank',x=>'#'+Math.round(x),true)+'</div><div><h3>Annual revenue growth</h3>'+plot(growthHistory,'Annual year-over-year revenue growth',x=>x.toFixed(1)+'%')+'</div></div><p class="fi-muted">Readership is a research-interest proxy, not website traffic or a forecast. '+link(pageviews[c.id]?.source,'Raw observations')+'</p>'))+
      section('Related organizations','<p><strong>Suborganizations:</strong> '+(subs.length?subs.map(x=>'<a href="#company-'+x.id+'">'+h(x.name)+'</a>').join(' · '):'None mapped in this catalog.')+'</p><p><strong>Same industry:</strong> '+(related.length?related.map(x=>'<a href="#company-'+x.id+'">'+h(x.name)+'</a>').join(' · '):'None mapped.')+'</p>')+
      section('Frequently asked questions','<details><summary>Is any of this from Crunchbase?</summary><p>No. FirmIndex uses its own documented calculations and public sources.</p></details><details><summary>Why are some fields empty?</summary><p>The project does not guess or republish restricted data. An empty field does not mean zero.</p></details><details><summary>What does Min show?</summary><p>The latest two calendar months in the profile dataset. Annual observations may fall outside the window; select Max to see them.</p></details>');
    } else if(state.tab==='financials'){
      container.innerHTML=section('Financial history',(standalone?'':rangeControls())+'<div class="fi-flow"><div><h3>Reported annual revenue ('+revenueUnit(c)+')</h3>'+plot(revenue,'Reported annual revenue in billions',n=>revenueValue(c,n))+(c.revenueSource?'<p>'+link(c.revenueSource,'Report with exact figures')+'</p>':'')+'</div><div><h3>Funding per indexed round (USD)</h3>'+plot(funding.map(r=>[r[0],r[2]]),'Disclosed funding per indexed round in billions',usd)+'</div></div>')+
      section('All indexed funding rounds','<p class="fi-muted">This table always shows every indexed announcement, regardless of chart window. It may not be a complete financing history. Committed capital and closed cash are not the same.</p>'+(c.funding?.length?table(['Announced','Round','Amount','Reported valuation','Investors','Source'],c.funding.slice().reverse().map(r=>[h(r[0]),h(r[1]),h(usd(r[2])),r[3]?h(usd(r[3])):'—',h(r[4]||'See announcement'),link(r[5],'Announcement')])):'<p>No rounds indexed.</p>')+(c.cik?'<p>'+link('https://www.sec.gov/edgar/browse/?CIK='+c.cik,'SEC filings for this company')+'</p>':''));
      if(c.fundingNotes?.length)container.insertAdjacentHTML('beforeend',section('Other financing disclosures',
        '<p class="fi-muted">These amounts are excluded from the chart and indexed funding total when they are lower bounds, cumulative disclosures, or announcements without confirmed closing.</p>'+
        table(['Announced','Disclosure','Source'],c.fundingNotes.map(r=>[h(r[0]),h(r[1]),link(r[2],'Announcement')]))));
    } else if(state.tab==='people'){
      container.innerHTML=section('People and leadership',c.people?.length?table(['Name','Role','Source'],c.people.map(p=>[h(p[0]),h(p[1]),link(p[2],'Official source')])):'<p>No leadership records indexed yet.</p>')+
        section('Board, advisors, and employees',dl([['Board',c.board?link(c.board,'Official board information'):null],['Advisors',null],['Employee profiles',null],['Reported headcount',c.employees?h(c.employees)+' · '+link(c.employeeSource,'Source'):null],['Contact',c.contact?link(c.contact,'Official business contact'):null]]));
    } else if(state.tab==='technology'){
      container.innerHTML=section('Products and website',dl([['Products and services',h(c.products.join(' · '))],['Official site',link(c.website,c.name)],['Active website technologies',null],['Patents',null],['Trademarks',null],['Monthly total website visits',null],['Desktop web visits',null],['Mobile web visits',null],['Mobile app visits',null],['App installs',null],['Search-interest score',null]]))+
        section('Website and product timeline',c.events?.length?table(['Date','Update','Source'],c.events.map(p=>[h(p[0]),h(p[1]),link(p[2],'Official source')])):'<p>No dated changes indexed yet.</p>')+
        section('Research interest','<p>'+link(pageviews[c.id]?.source,'Wikimedia pageview dataset')+' records reads of the English Wikipedia article, not traffic to the company’s website or app.</p>');
    } else{
      const sources=[[c.website,'Company profile'],[c.legalSource,'Legal name'],[c.hqSource,'Headquarters'],[c.productSource,'Product information'],[c.contact,'Official business contact'],...(c.fundingNotes||[]).map(r=>[r[2],r[0]+' additional financing disclosure']),...(c.events||[]).map(r=>[r[2],r[0]+' '+r[1]]),[c.parentSource,'Ownership'],[c.employeeSource,'Headcount'],[c.revenueSource,'Revenue'],[pageviews[c.id]?.source,'Wikipedia observations'],...(c.people||[]).map(p=>[p[2],p[0]]),...(c.funding||[]).map(r=>[r[5],r[0]+' funding announcement']),...Object.entries(c.revenueSources||{}).map(([date,u])=>[u,date+' revenue filing'])].filter(x=>x[0]);
      container.innerHTML=section('Sources','<ul>'+sources.map(([url,label])=>'<li>'+link(url,label)+'</li>').join('')+'</ul><p>Links identify the original publisher and raw data where available. Historical figures are as of the displayed period, not live estimates.</p>')+
      section('How metrics work','<ul><li><strong>Growth:</strong> percentage change between the latest two comparable fiscal years; the arrow compares it to the prior growth rate in percentage points.</li><li><strong>Heat:</strong> 100 × log₁₀(monthly Wikipedia reads + 1) ÷ 6, rounded and capped at 100. Change compares the latest two complete months present in the dataset.</li><li><strong>Rank:</strong> one plus the number of companies in the fixed cohort with more reads that month. Cohort members have readings for both comparison months, and ties share a rank.</li></ul><p>'+link('https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html','Wikimedia Analytics API documentation')+' · <a href="'+dataPath+'companies.tsv" download>Download catalog TSV</a> · <a href="'+dataPath+'pageviews.json" download>Download pageviews JSON</a></p>');
    }
    container.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>{state.range=b.dataset.range;renderTab(c);$('[data-range="'+state.range+'"]')?.focus({preventScroll:true});});
    const apply=$('#fi-apply',container);
    if(apply)apply.onclick=()=>{const f=$('#fi-from').value,t=$('#fi-to').value;if(f&&t&&f>t){$('#fi-range-error').textContent='End date must be after start date.';return;}state.from=f;state.to=t;renderTab(c);$('#fi-apply')?.focus({preventScroll:true});};
    translate(container);
  }
  function render() {
    if(!loaded){root.innerHTML=headLinks()+'<p class="fi-panel" role="status">'+(failed?'Company data couldn’t load. Reload to retry.':'Loading company data…')+'</p>';return;}
    if(!state.company){directory();return;}
    const c=byId.get(state.company);
    if(c)profile(c);else root.innerHTML=headLinks()+'<p class="fi-panel">This profile is not in the catalog. <a href="#research">Return to company directory</a>.</p>';
  }
  window.addEventListener('hashchange',()=>route());
  actionBar();
  if(standalone && 'serviceWorker' in navigator && (location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')) navigator.serviceWorker.register('../sw.js').catch(()=>{});
  route(true);
  const get = path=>fetch(dataPath+path).then(r=>{if(!r.ok)throw Error(path);return r;});
  Promise.all([get('companies.tsv').then(x=>x.text()),get('details.json').then(x=>x.json()),get('pageviews.json').then(x=>x.json()).catch(()=>({}))]).then(([rows,details,views])=>{
    pageviews=views;
    catalog=rows.trim().split(/\r?\n/).filter(Boolean).map(line=>{
      const [id,name,legal,cc,sector,ownership,founded,website,_article,products,ticker,cik]=line.split('\t');
      return {id:slug(id),name,legal,country:country[cc]||regionNames.of(cc)||cc,sector,ownership,founded:founded?+founded:null,website,products:(products||'').split(',').filter(Boolean),ticker,cik,...details[id]};
    }).filter(x=>x.id);
    byId=new Map(catalog.map(c=>[c.id,c]));
    const latest=globalMonth(), prev=latest&&shift(latest,-1);
    cohort=catalog.filter(c=>latest&&viewSeries(c.id).some(p=>p[0]===latest)&&viewSeries(c.id).some(p=>p[0]===prev));
    loaded=true;
    if(isResearch())route(true);
  }).catch(()=>{failed=true;if(isResearch())render();});
})();

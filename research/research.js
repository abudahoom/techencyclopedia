(() => {
  'use strict';
  const root = document.querySelector('#research');
  if (!root) return;
  const $ = (selector, parent=root) => parent.querySelector(selector);
  const h = text => String(text ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[ch]);
  const href = url => /^https:\/\/[^ ]+$/i.test(url || '') ? h(url) : null;
  const link = (url, title) => href(url) ? '<a href="'+href(url)+'" target="_blank" rel="noopener noreferrer">'+h(title)+'</a>' : h(title);
  const country = {US:'United States',SA:'Saudi Arabia',CN:'China',TW:'Taiwan',KR:'South Korea',GB:'United Kingdom',NL:'Netherlands',JP:'Japan'};
  const missing = 'Not publicly available in this catalog';
  const compact = Intl.NumberFormat('en',{notation:'compact',maximumFractionDigits:1});
  const integer = Intl.NumberFormat('en');
  const usd = v => '$'+Intl.NumberFormat('en',{maximumFractionDigits:3}).format(v)+'B';
  const slug = id => /^[a-z0-9-]+$/.test(id) ? id : '';
  const norm = v => String(v ?? '').normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const rangeOptions = [['3','3M'],['6','6M'],['12','1Y'],['24','2Y'],['max','Max'],['min','Min'],['custom','Custom']];
  const state = {company:null, tab:'overview', range:'12', from:'', to:'', query:'', advanced:false, country:'', sector:'', ownership:'', sort:'name', minFounded:'', maxFounded:'', savedOnly:false};
  let catalog=[], byId=new Map(), pageviews={}, cohort=[], loaded=false, failed=false, saved=new Set();
  try {saved=new Set(JSON.parse(localStorage.getItem('fi-saved') || '[]'));} catch {}
  function save() {try{localStorage.setItem('fi-saved',JSON.stringify([...saved]));}catch{}}
  const isResearch = () => location.hash==='#research' || /^#company-[a-z0-9-]+$/.test(location.hash);
  function route(initial=false) {
    const show=isResearch(), was=!root.hidden;
    root.hidden=!show;
    document.body.classList.toggle('fi-mode',show);
    document.querySelectorAll('[data-fi-nav]').forEach(a=>{ if(show) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current'); });
    if (!show) { if (was && !initial) {const dest = document.getElementById(location.hash.slice(1)); if(dest) requestAnimationFrame(()=>dest.scrollIntoView());} return; }
    const company=location.hash.startsWith('#company-')?location.hash.slice(9):null;
    if(state.company!==company){state.company=company;state.tab='overview';state.range='12';state.from='';state.to='';}
    render();
    if(!initial) window.scrollTo({top:0,behavior:'instant'});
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
  function resultHTML() {
    let list=catalog.map(c=>[matches(c,state.query),c]).filter(([s,c])=>s&&(!state.country||c.country===state.country)&&(!state.sector||c.sector===state.sector)&&(!state.ownership||c.ownership===state.ownership)&&(!state.minFounded||(c.founded&&c.founded>=+state.minFounded))&&(!state.maxFounded||(c.founded&&c.founded<=+state.maxFounded))&&(!state.savedOnly||saved.has(c.id)));
    if(state.sort==='attention') { const month=globalMonth(); const reads=c=>viewSeries(c.id).find(p=>p[0]===month)?.[1]||0; list.sort((a,b)=>reads(b[1])-reads(a[1])); }
    else list.sort((a,b)=>b[0]-a[0]||a[1].name.localeCompare(b[1].name));
    const results=$('#fi-results');
    $('#fi-count').textContent=list.length+' of '+catalog.length+' profiles'+(state.savedOnly?' · saved only':'');
    results.innerHTML=list.length?list.map(([,c])=>'<article class="fi-result"><div class="fi-tags"><span class="fi-badge">'+h(c.sector)+'</span><span class="fi-badge">'+h(c.ownership)+'</span></div><h3><a href="#company-'+c.id+'">'+h(c.name)+'</a></h3><p class="fi-muted">'+h(c.country)+(c.ticker?' · '+h(c.ticker):'')+'</p><p>'+h(c.summary||c.products.join(' · '))+'</p></article>').join(''):'<p class="fi-panel">No companies match. Try another name, ticker, or filter.</p>';
  }
  function headLinks(){return '<nav class="fi-header-links" aria-label="Research navigation"><a href="#cover">Encyclopedia home</a><a href="#toc">Encyclopedia topics</a><a href="#research">Company directory</a><a href="https://github.com/abudahoom/techencyclopedia">Open source on GitHub</a></nav>';}
  function directory() {
    root.innerHTML=headLinks()+'<div class="fi-hero"><p class="fi-kicker">The Tech Encyclopedia / Company research</p><h1>FirmIndex</h1><p>Research companies, people, funding, and technology. Compare public signals and open the sources behind the numbers. Free, open source, and no account needed.</p></div><div class="fi-tool"><div class="fi-tools"><input type="search" id="fi-query" aria-label="Search companies, people, and tickers" placeholder="Search companies, people, and tickers…" value="'+h(state.query)+'"><button type="button" id="fi-toggle" aria-expanded="'+state.advanced+'" aria-controls="fi-advanced">Advanced filters</button><button type="button" id="fi-saved" aria-pressed="'+state.savedOnly+'">Saved ('+saved.size+')</button></div><div id="fi-advanced" class="fi-filter-grid"'+(state.advanced?'':' hidden')+'><label>Country<select data-filter="country"><option value="">All countries</option>'+pickOptions([...new Set(catalog.map(c=>c.country))].sort(),state.country)+'</select></label><label>Industry<select data-filter="sector"><option value="">All industries</option>'+pickOptions([...new Set(catalog.map(c=>c.sector))].sort(),state.sector)+'</select></label><label>Ownership<select data-filter="ownership"><option value="">Any ownership</option>'+pickOptions(['Public','Private','Subsidiary'],state.ownership)+'</select></label><label>Sort by<select data-filter="sort"><option value="name"'+(state.sort==='name'?' selected':'')+'>Relevance / name</option><option value="attention"'+(state.sort==='attention'?' selected':'')+'>Research attention</option></select></label><label>Founded from<input type="number" min="1700" max="2100" data-filter="minFounded" value="'+h(state.minFounded)+'"></label><label>Founded to<input type="number" min="1700" max="2100" data-filter="maxFounded" value="'+h(state.maxFounded)+'"></label><button type="button" id="fi-reset">Reset filters</button></div></div><p id="fi-count" class="fi-muted" aria-live="polite"></p><div id="fi-results" class="fi-list"></div>';
    $('#fi-query').addEventListener('input',e=>{state.query=e.target.value;resultHTML();});
    $('#fi-toggle').onclick=e=>{state.advanced=!state.advanced;$('#fi-advanced').hidden=!state.advanced;e.currentTarget.setAttribute('aria-expanded',state.advanced);};
    $('#fi-saved').onclick=e=>{state.savedOnly=!state.savedOnly;e.currentTarget.setAttribute('aria-pressed',state.savedOnly);resultHTML();};
    root.querySelectorAll('[data-filter]').forEach(el=>el.addEventListener('change',e=>{state[e.target.dataset.filter]=e.target.value;resultHTML();}));
    $('#fi-reset').onclick=()=>{Object.assign(state,{country:'',sector:'',ownership:'',minFounded:'',maxFounded:'',sort:'name',savedOnly:false,query:''});directory();$('#fi-query').focus();};
    resultHTML();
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
  function plot(data,title,formatter=integer.format,invert=false) {
    if(!data.length)return '<p class="fi-muted">No observations in this range.</p>';
    const W=690,H=186,x0=84,x1=674,y0=16,y1=143;
    const values=data.map(x=>x[1]), low=Math.min(0,...values), high=Math.max(1,...values), ceiling=high+(high-low)*.07; const y=v=>invert?y0+(y1-y0)*(v-low)/(ceiling-low):y1-(y1-y0)*(v-low)/(ceiling-low);
    const times=data.map(x=>Date.parse(x[0]+'T00:00:00Z'));
    const chart=data.map((p,i)=>[times[0]===times.at(-1)?(x0+x1)/2:x0+(x1-x0)*(times[i]-times[0])/(times.at(-1)-times[0]),y(p[1])]);
    return '<svg class="fi-chart" role="img" aria-label="'+h(title)+'" viewBox="0 0 '+W+' '+H+'">'+[0,.5,1].map(t=>'<line x1="'+x0+'" x2="'+x1+'" y1="'+(y(low+(ceiling-low)*t))+'" y2="'+(y(low+(ceiling-low)*t))+'"></line><text x="'+(x0-5)+'" y="'+(y(low+(ceiling-low)*t)+4)+'" text-anchor="end">'+h(formatter(low+(ceiling-low)*t))+'</text>').join('')+'<polyline class="fi-path" points="'+chart.map(p=>p.map(x=>x.toFixed(1)).join(',')).join(' ')+'"></polyline>'+chart.map((p,i)=>'<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="4"><title>'+h(data[i][0]+': '+formatter(data[i][1]))+'</title></circle>').join('')+'<text x="'+x0+'" y="169">'+fmtDate(data[0][0])+'</text><text x="'+x1+'" y="169" text-anchor="end">'+fmtDate(data.at(-1)[0])+'</text></svg><details><summary>View exact data ('+data.length+')</summary>'+table(['Date','Value'],data.map(x=>[h(x[0]),h(formatter(x[1]))]))+'</details>';
  }
  function rangeControls(){
    return '<div class="fi-controls" role="group" aria-label="Chart date range">'+rangeOptions.map(([id,name])=>'<button type="button" data-range="'+id+'" aria-pressed="'+(id===state.range)+'">'+name+'</button>').join('')+'</div><div id="fi-custom" class="fi-controls"'+(state.range==='custom'?'':' hidden')+'><label>From <input type="date" id="fi-from" value="'+h(state.from)+'"></label><label>To <input type="date" id="fi-to" value="'+h(state.to)+'"></label><button type="button" id="fi-apply">Apply dates</button> <span id="fi-range-error" role="status"></span></div>';
  }
  function profile(c) {
    const m=comparison(c), funding=c.funding||[], latestRound=funding.at(-1);
    const vTotal=funding.reduce((s,r)=>s+r[2],0);
    root.innerHTML=headLinks()+'<div class="fi-panel fi-profile-top"><div class="fi-tags"><span class="fi-badge">'+h(c.sector)+'</span><span class="fi-badge">'+h(c.ownership)+'</span>'+ (c.ticker?'<span class="fi-badge">'+h(c.ticker)+'</span>':'')+'</div><h1>'+h(c.name)+'</h1><p>'+h(c.summary||c.name+' · '+c.sector+' · '+c.country)+'</p>'+(c.parent?'<p>Suborganization of '+(c.parentId&&byId.has(c.parentId)?'<a href="#company-'+slug(c.parentId)+'">'+h(c.parent)+'</a>':link(c.parentSource,c.parent))+'</p>':'')+'<div class="fi-tags"><span class="fi-badge">'+h(c.country)+'</span><span class="fi-badge">Founded '+h(c.founded||'—')+'</span><span class="fi-badge">Employees: '+h(c.employees||'not in dataset')+'</span>'+link(c.website,'Official website')+' <button type="button" id="fi-book" aria-pressed="'+saved.has(c.id)+'">'+(saved.has(c.id)?'★ Saved':'☆ Save company')+'</button></div>'+(c.people?.length?'<p><strong>Key people:</strong> '+c.people.map(p=>link(p[2],p[0])+' ('+h(p[1])+')').join(' · ')+'</p>':'')+(c.about?'<details><summary>Read more about '+h(c.name)+'</summary><p>'+h(c.about)+'</p></details>':'')+'</div>'+
    '<div class="fi-metrics">'+[
      ['Growth Score',m.growth==null?'—':(m.growth>0?'+':'')+m.growth.toFixed(1)+'%',delta(m.growth,m.priorGrowth,' pp'),'Annual revenue growth · no estimate'],
      ['FirmIndex Rank',m.rank==null?'—':'#'+m.rank,delta(m.rank,m.prevRank,' places',true),'Wikipedia attention · '+(cohort.length?cohort.length+' comparable profiles':'no comparable profiles')],
      ['Heat Score',m.heat==null?'—':m.heat+'/100',delta(m.heat,m.prevHeat),'Wikipedia attention · '+fmtDate(m.latest)],
      ['Disclosed funding',funding.length?usd(vTotal):'—','',funding.length?funding.length+' indexed announcements; not lifetime total':'No rounds indexed'],
      ['Reported valuation',latestRound?.[3]?usd(latestRound[3]):'—','',latestRound?'Post-money · '+latestRound[0]:'No valuation indexed']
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
        ['Legal name',h(c.legal)],['Also known as',c.aliases?.length?h(c.aliases.join(', ')):null],['Country',h(c.country)],['Founding year',c.founded?h(c.founded):null],['Ownership',h(c.ownership)],['Operating status',h('Operating')],['Organization type',h(c.type||'For-profit company')],['Headcount',c.employees?h(c.employees)+' · '+link(c.employeeSource,'Source'):null],['Industry / hub',h(c.sector)],['Most recent indexed round',c.funding?.length?h(c.funding.at(-1)[1]):null],['Exits',null],['Public contact',c.contact?link(c.contact,'Official contact page'):null],['Phone',null],['Contact email',null],
      ])+(Object.keys(c.social||{}).length?'<p>'+Object.entries(c.social).map(([k,v])=>link(v,k)).join(' · ')+'</p>':'')+'<p>'+link(c.website,'Company profile source')+'</p>')+
      section('Performance',rangeControls()+'<div class="fi-flow"><div><h3>Heat Score</h3>'+plot(attention.map(x=>[x[0],heat(x[1])]),'Heat Score history')+'</div><div><h3>English Wikipedia reads per month</h3>'+plot(attention,'Monthly Wikipedia reads',compact.format)+'</div><div><h3>FirmIndex Rank · lower is better</h3>'+plot(rankHistory,'Monthly research attention rank',x=>'#'+Math.round(x),true)+'</div><div><h3>Annual revenue growth</h3>'+plot(growthHistory,'Annual year-over-year revenue growth',x=>x.toFixed(1)+'%')+'</div></div><p class="fi-muted">Readership is a research-interest proxy, not website traffic or a forecast. '+link(pageviews[c.id]?.source,'Raw observations')+'</p>')+
      section('Related organizations','<p><strong>Suborganizations:</strong> '+(subs.length?subs.map(x=>'<a href="#company-'+x.id+'">'+h(x.name)+'</a>').join(' · '):'None mapped in this catalog.')+'</p><p><strong>Same industry:</strong> '+(related.length?related.map(x=>'<a href="#company-'+x.id+'">'+h(x.name)+'</a>').join(' · '):'None mapped.')+'</p>')+
      section('Frequently asked questions','<details><summary>Is any of this from Crunchbase?</summary><p>No. FirmIndex uses its own documented calculations and public sources.</p></details><details><summary>Why are some fields empty?</summary><p>The project does not guess or republish restricted data. An empty field does not mean zero.</p></details><details><summary>What does Min show?</summary><p>The latest two calendar months in the profile dataset. Annual observations may fall outside the window; select Max to see them.</p></details>');
    } else if(state.tab==='financials'){
      container.innerHTML=section('Financial history',rangeControls()+'<div class="fi-flow"><div><h3>Reported annual revenue (USD)</h3>'+plot(revenue,'Reported annual revenue in billions',usd)+(c.revenueSource?'<p>'+link(c.revenueSource,'Report with exact figures')+'</p>':'')+'</div><div><h3>Funding per indexed round (USD)</h3>'+plot(funding.map(r=>[r[0],r[2]]),'Disclosed funding per indexed round in billions',usd)+'</div></div>')+
      section('All indexed funding rounds','<p class="fi-muted">This table always shows every indexed announcement, regardless of chart window. It may not be a complete financing history. Committed capital and closed cash are not the same.</p>'+(c.funding?.length?table(['Announced','Round','Amount','Post-money','Investors','Source'],c.funding.slice().reverse().map(r=>[h(r[0]),h(r[1]),h(usd(r[2])),r[3]?h(usd(r[3])):'—',h(r[4]||'See announcement'),link(r[5],'Announcement')])):'<p>No rounds indexed.</p>')+(c.cik?'<p>'+link('https://www.sec.gov/edgar/browse/?CIK='+c.cik,'SEC filings for this company')+'</p>':''));
    } else if(state.tab==='people'){
      container.innerHTML=section('People and leadership',c.people?.length?table(['Name','Role','Source'],c.people.map(p=>[h(p[0]),h(p[1]),link(p[2],'Official source')])):'<p>No leadership records indexed yet.</p>')+
        section('Board, advisors, and employees',dl([['Board',c.board?link(c.board,'Official board information'):null],['Advisors',null],['Employee profiles',null],['Reported headcount',c.employees?h(c.employees)+' · '+link(c.employeeSource,'Source'):null],['Contact',c.contact?link(c.contact,'Official business contact'):null]]));
    } else if(state.tab==='technology'){
      container.innerHTML=section('Products and website',dl([['Products and services',h(c.products.join(' · '))],['Official site',link(c.website,c.name)],['Active website technologies',null],['Patents',null],['Trademarks',null],['Monthly total website visits',null],['Desktop web visits',null],['Mobile web visits',null],['Mobile app visits',null],['App installs',null],['Search-interest score',null]]))+
        section('Website and product timeline',c.events?.length?table(['Date','Update','Source'],c.events.map(p=>[h(p[0]),h(p[1]),link(p[2],'Official source')])):'<p>No dated changes indexed yet.</p>')+
        section('Research interest','<p>'+link(pageviews[c.id]?.source,'Wikimedia pageview dataset')+' records reads of the English Wikipedia article, not traffic to the company’s website or app.</p>');
    } else{
      const sources=[[c.website,'Company profile'],[c.parentSource,'Ownership'],[c.employeeSource,'Headcount'],[c.revenueSource,'Revenue'],[pageviews[c.id]?.source,'Wikipedia observations'],...(c.people||[]).map(p=>[p[2],p[0]]),...(c.funding||[]).map(r=>[r[5],r[0]+' funding announcement'])].filter(x=>x[0]);
      container.innerHTML=section('Sources','<ul>'+sources.map(([url,label])=>'<li>'+link(url,label)+'</li>').join('')+'</ul><p>Links identify the original publisher and raw data where available. Historical figures are as of the displayed period, not live estimates.</p>')+
      section('How metrics work','<ul><li><strong>Growth:</strong> percentage change between the latest two comparable fiscal years; the arrow compares it to the prior growth rate in percentage points.</li><li><strong>Heat:</strong> 100 × log₁₀(monthly Wikipedia reads + 1) ÷ 6, rounded and capped at 100. Change compares the latest two complete months present in the dataset.</li><li><strong>Rank:</strong> one plus the number of companies in the fixed cohort with more reads that month. Cohort members have readings for both comparison months, and ties share a rank.</li></ul><p>'+link('https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/getting-started.html','Wikimedia Analytics API documentation')+' · <a href="research/companies.tsv" download>Download catalog TSV</a> · <a href="research/pageviews.json" download>Download pageviews JSON</a></p>');
    }
    container.querySelectorAll('[data-range]').forEach(b=>b.onclick=()=>{state.range=b.dataset.range;renderTab(c);$('[data-range="'+state.range+'"]')?.focus({preventScroll:true});});
    const apply=$('#fi-apply');
    if(apply)apply.onclick=()=>{const f=$('#fi-from').value,t=$('#fi-to').value;if(f&&t&&f>t){$('#fi-range-error').textContent='End date must be after start date.';return;}state.from=f;state.to=t;renderTab(c);$('#fi-apply')?.focus({preventScroll:true});};
  }
  function render() {
    if(!loaded){root.innerHTML=headLinks()+'<p class="fi-panel" role="status">'+(failed?'Company data couldn’t load. Reload to retry.':'Loading company data…')+'</p>';return;}
    if(!state.company){directory();return;}
    const c=byId.get(state.company);
    if(c)profile(c);else root.innerHTML=headLinks()+'<p class="fi-panel">This profile is not in the catalog. <a href="#research">Return to company directory</a>.</p>';
  }
  window.addEventListener('hashchange',()=>route());
  route(true);
  const get = path=>fetch('research/'+path).then(r=>{if(!r.ok)throw Error(path);return r;});
  Promise.all([get('companies.tsv').then(x=>x.text()),get('details.json').then(x=>x.json()),get('pageviews.json').then(x=>x.json()).catch(()=>({}))]).then(([rows,details,views])=>{
    pageviews=views;
    catalog=rows.trim().split(/\r?\n/).filter(Boolean).map(line=>{
      const [id,name,legal,cc,sector,ownership,founded,website,_article,products,ticker,cik]=line.split('\t');
      return {id:slug(id),name,legal,country:country[cc]||cc,sector,ownership,founded:founded?+founded:null,website,products:(products||'').split(',').filter(Boolean),ticker,cik,...details[id]};
    }).filter(x=>x.id);
    byId=new Map(catalog.map(c=>[c.id,c]));
    const latest=globalMonth(), prev=latest&&shift(latest,-1);
    cohort=catalog.filter(c=>latest&&viewSeries(c.id).some(p=>p[0]===latest)&&viewSeries(c.id).some(p=>p[0]===prev));
    loaded=true;
    if(isResearch())render();
  }).catch(()=>{failed=true;if(isResearch())render();});
})();

/* FirmIndex offline company export. MIT; no dependencies. */
(() => {
  'use strict';
  const text = value => value == null ? '' : String(value);
  const rows = value => Array.isArray(value) ? value.filter(Array.isArray) : [];
  const encoder = new TextEncoder();
  const utf8 = s => encoder.encode(s);
  const mime = {pdf:'application/pdf',csv:'text/csv;charset=utf-8',zip:'application/zip'};
  const missing = 'Not published in FirmIndex';
  const digits = new Intl.NumberFormat('en-US',{maximumFractionDigits:4});
  const money = v => v==null || v==='' ? missing : typeof v==='number' && Number.isFinite(v) ? '$'+digits.format(v)+'B' : text(v)+' USD B';
  const numeric = v => typeof v==='number' && Number.isFinite(v);
  const revenueCurrency = data => /^[A-Z]{3}$/.test(text(data.revenueCurrency).trim().toUpperCase()) ? text(data.revenueCurrency).trim().toUpperCase() : 'USD';
  const revenueAmount = (v, c) => v==null || v==='' ? missing : c==='USD' ? money(v) : c+' '+(numeric(v)?digits.format(v):text(v))+'B';
  const display = v => v==null || v==='' ? missing : text(v);
  const titleDate = () => new Date().toISOString().slice(0,10);
  const stem = data => ('firmindex-'+(text(data.id || data.name).normalize('NFKD').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,65)||'company'));
  function csvCell(v){
    // Neutralize spreadsheet formulas in strings, without changing genuine signed numbers.
    let s=text(v);
    if(!numeric(v)&&/^(?:\s*[=+\-@]|[\t\r\n])/.test(s))s="'"+s;
    return '"'+s.replace(/"/g,'""')+'"';
  }
  const csv = list => '\ufeff'+list.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';
  function companyCsv(d){
    const currency=revenueCurrency(d);
    const out=[['Section','Date','Name','Value','Unit','Valuation','Valuation unit','Details','Source URL']];
    const add=(s,dt,k,value='',unit='',val='',vu='',detail='',src='')=>out.push([s,dt,k,value,unit,val,vu,detail,src]);
    add('Profile','','Company',d.name);
    add('Profile','','Description',d.description);
    for(const [k,v,s] of rows(d.fields)) add('Profile','',k,v,'','','','',s);
    for(const [k,v,s] of rows(d.metrics)) add('Metric','',k,v,'','','','',s);
    for(const [k,v,s] of rows(d.people)) add('People','',k,v,'','','','',s);
    for(const [dt,k,a,v,i,s] of rows(d.funding)) add('Funding',dt,k,a,'USD billions',v,'USD billions',i,s);
    for(const [dt,a,s] of rows(d.revenue)) add('Revenue',dt,'Annual reported revenue',a,currency+' billions','','','',s);
    for(const [dt,a,s] of rows(d.attention)) add('Research attention',dt,'English Wikipedia article reads',a,'reads','','','Not company website traffic',s);
    for(const [k,s] of rows(d.sources)) add('Source','',k,'','','','','',s);
    return csv(out);
  }
  function ascii(s) { return utf8(s); }
  function pdfFromJpegs(pages) {
    const parts=[], offsets=[0];
    let offset=0;
    const append=v=>{const b=typeof v==='string'?ascii(v):v;parts.push(b);offset+=b.byteLength;};
    const begin=id=>{offsets[id]=offset;append(id+' 0 obj\n');};
    const end=()=>append('\nendobj\n');
    append('%PDF-1.4\n');
    append(new Uint8Array([37,226,227,207,211,10]));
    begin(1);append('<< /Type /Catalog /Pages 2 0 R >>');end();
    begin(2);append('<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');end();
    pages.forEach((p,i)=>{
      const id=3+i*3;
      begin(id);append('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /XObject << /PageImage '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');end();
      begin(id+1);append('<< /Type /XObject /Subtype /Image /Width '+p.width+' /Height '+p.height+' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+p.bytes.length+' >>\nstream\n');append(p.bytes);append('\nendstream');end();
      const instructions='q\n612 0 0 792 0 0 cm\n/PageImage Do\nQ\n';
      begin(id+2);append('<< /Length '+instructions.length+' >>\nstream\n'+instructions+'endstream');end();
    });
    const xref=offset;
    append('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
    for(let i=1;i<offsets.length;i++)append(String(offsets[i]).padStart(10,'0')+' 00000 n \n');
    append('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');
    return new Blob(parts,{type:mime.pdf});
  }
  async function companyPdf(d){
    const W=612,H=792,P=44,SCALE=2;
    const accents={navy:'#142844',ink:'#1b2f4c',muted:'#52647a',blue:'#1458d6',line:'#dce5f3',pale:'#eef4fd'};
    const pages=[];
    if(document.fonts) await Promise.allSettled([document.fonts.load('600 11px "Source Sans 3"'),document.fonts.load('400 11px "Source Sans 3"')]);
    let canvas,ctx,y,page=0;
    const date=titleDate(), currency=revenueCurrency(d);
    const font=(size,weight=400)=>weight+' '+size+'px "Source Sans 3", "Noto Sans Arabic", "Arial", sans-serif';
    function draw(str,x,top,sz,color,weight=400,isRtl=false){
      ctx.font=font(sz,weight); ctx.fillStyle=color; ctx.textBaseline='top';
      ctx.direction=isRtl?'rtl':'ltr'; ctx.textAlign=isRtl?'right':'left';
      ctx.fillText(str,x,top);
    }
    function finish(){
      draw('FirmIndex  |  Company research  |  '+date,P,H-30,9,accents.muted);
      ctx.font=font(9);
      const pg='Page '+page;
      draw(pg,W-P-ctx.measureText(pg).width,H-30,9,accents.muted);
      pages.push(new Promise((resolve,reject)=>canvas.toBlob(async blob=>{
        if(!blob){reject(Error('PDF page could not be rendered.'));return;}
        try {resolve({width:W*SCALE,height:H*SCALE,bytes:new Uint8Array(await blob.arrayBuffer())});}
        catch(e){reject(e);}
      },'image/jpeg',0.93)));
    }
    function newPage(){
      if(canvas)finish();
      page++;
      canvas=document.createElement('canvas');canvas.width=W*SCALE;canvas.height=H*SCALE;
      ctx=canvas.getContext('2d',{alpha:false});ctx.scale(SCALE,SCALE);
      ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
      ctx.fillStyle=accents.navy;ctx.fillRect(0,0,W,10);
      draw(page===1?'F I R M I N D E X   /   C O M P A N Y   R E P O R T':'F I R M I N D E X   /   C O N T I N U E D',P,24,10,accents.blue,700);
      y=51;
    }
    function room(amount){
      if(y+amount>H-50)newPage();
    }
    const rtl=s=>/^\s*[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(s);
    function chunks(str,maxWidth){
      const segments=[];
      let buffer='';
      const segmenter=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
      const letters=segmenter?[...segmenter.segment(str)].map(x=>x.segment):Array.from(str);
      for(const ch of letters){
        if(buffer&&ctx.measureText(buffer+ch).width>maxWidth){segments.push(buffer);buffer='';}
        buffer+=ch;
      }
      if(buffer)segments.push(buffer);
      return segments;
    }
    function wrap(s,maxWidth){
      const out=[];
      for(const paragraph of text(s).split(/\r?\n/)){
        let current='';
        for(const word of paragraph.trim().split(/\s+/u).filter(Boolean)){
          const candidate=current?current+' '+word:word;
          if(ctx.measureText(candidate).width<=maxWidth){current=candidate;continue;}
          if(current){out.push(current);current='';}
          const v=ctx.measureText(word).width>maxWidth?chunks(word,maxWidth):[word];
          out.push(...v.slice(0,-1));current=v.at(-1)||'';
        }
        out.push(current);
      }
      return out;
    }
    function para(content,{size=11,weight=400,color=accents.ink,indent=0,after=4}={}){
      const chars=text(content), bidi=rtl(chars), leading=Math.ceil(size*1.37);
      ctx.font=font(size,weight);
      const lines=wrap(chars,W-P*2-indent);
      for(const line of lines){
        room(leading);
        draw(line,bidi?W-P:P+indent,y,size,color,weight,bidi);
        y+=leading;
      }
      y+=after;
    }
    function section(t) {
      room(48);
      y+=7;
      ctx.strokeStyle=accents.line;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(P,y);ctx.lineTo(W-P,y);ctx.stroke();
      y+=8;
      para(t,{size:15,weight:700,color:accents.blue,after:8});
    }
    function labelValue(label,value,source) {
      const key=display(label), val=display(value);
      if(rtl(val)){
        para(key+':',{weight:700,after:0});
        para(val,{after:2});
      } else {
        para(key+': '+val,{after:2});
      }
      if(source)para(source,{size:8,color:accents.muted,after:4,indent:8});
    }
    function plot(input,metric,formatter){
      const sequence=input.filter(r=>numeric(r[1])).slice().sort((a,b)=>text(a[0]).localeCompare(text(b[0])));
      if(sequence.length<2)return;
      room(121);
      const L=P+6,R=W-P-6,Y=y+20,HEIGHT=58;
      ctx.fillStyle=accents.pale;ctx.fillRect(P,y,W-P*2,110);
      draw(metric,P+6,y+4,10,accents.ink,700);
      const values=sequence.map(x=>x[1]),min=Math.min(...values),max=Math.max(...values), range=(max-min)||1;
      const dates=sequence.map(x=>Date.parse(x[0])), valid=dates.every(Number.isFinite)&&dates.at(-1)!==dates[0];
      const point=(v,i)=>[L+(R-L)*(valid?(dates[i]-dates[0])/(dates.at(-1)-dates[0]):i/(sequence.length-1)),Y+HEIGHT-(v-min)/range*HEIGHT];
      ctx.strokeStyle=accents.blue;ctx.lineWidth=1.6;ctx.beginPath();
      values.forEach((v,i)=>{const [xx,yy]=point(v,i);if(i)ctx.lineTo(xx,yy);else ctx.moveTo(xx,yy);});ctx.stroke();
      draw(text(sequence[0][0])+'   '+formatter(values[0]),L,Y+HEIGHT+12,8,accents.muted);
      const last=text(sequence.at(-1)[0])+'   '+formatter(values.at(-1));
      ctx.font=font(8);draw(last,R-ctx.measureText(last).width,Y+HEIGHT+12,8,accents.muted);
      y+=120;
    }
    newPage();
    para(d.name || 'Company profile',{size:30,weight:700,color:accents.navy,after:8});
    if(d.description)para(d.description,{size:13,after:12});
    for(const [n,v,s] of rows(d.metrics))labelValue(n,v,s);
    if(rows(d.fields).length){
      section('Profile details');
      for(const [n,v,s] of rows(d.fields))labelValue(n,v,s);
    }
    const attention=rows(d.attention),revenue=rows(d.revenue),funding=rows(d.funding),people=rows(d.people),sources=rows(d.sources);
    if(funding.length||revenue.length||attention.length){
      section('Trends and financial history');
      plot(revenue,'Annual reported revenue  /  '+currency+' billions',n=>revenueAmount(n,currency));
      plot(attention,'English Wikipedia article reads  /  not company traffic',n=>digits.format(n));
      plot(funding.map(([dt,,a])=>[dt,a]),'Funding per indexed round  /  USD billions',money);
      for(const [dt,n,a,v,i,s] of funding) labelValue(dt+'  '+display(n),money(a)+' announced'+(v==null||v===''?'':'  /  '+money(v)+' reported valuation')+(i?'  /  '+i:''),s);
      for(const [dt,a,s] of revenue)labelValue(dt+' annual revenue',revenueAmount(a,currency),s);
      if(attention.length){
        para('Monthly research attention (English Wikipedia article reads)',{weight:700});
        for(const [dt,a,s] of attention)labelValue(dt,numeric(a)?digits.format(a):a,s);
      }
    } else {
      section('Trends and financial history');
      para('No funded rounds, revenue observations, or readership series are present in this export.',{color:accents.muted});
    }
    if(people.length){
      section('People');
      for(const [n,v,s] of people)labelValue(n,v,s);
    }
    section('Sources and coverage');
    para('Company facts and readership may cover different periods. Empty fields do not mean zero. No proprietary data or forecasts are substituted.',{color:accents.muted,after:8});
    for(const [n,s] of sources) {
      para(n,{weight:700,after:0});
      if (s)para(s,{size:9,color:accents.blue,after:4,indent:8});
    }
    finish();
    canvas=null;ctx=null;
    return pdfFromJpegs(await Promise.all(pages));
  }
  const crcTable=new Uint32Array(256).map((_,n)=>{
    for(let i=0;i<8;i++)n=(n&1)?(0xedb88320^(n>>>1)):(n>>>1);
    return n>>>0;
  });
  function crc32(bytes){
    let c=0xffffffff;
    for(const byte of bytes)c=crcTable[(c^byte)&255]^(c>>>8);
    return (c^0xffffffff)>>>0;
  }
  function set(h,offset,n,bytes=2){const v=new DataView(h.buffer);if(bytes===4)v.setUint32(offset,n,true);else v.setUint16(offset,n,true);}
  function zip(files) {
    const parts=[],directory=[];
    let offset=0, centralSize=0;
    const now=new Date(), y=Math.min(2107,Math.max(1980,now.getUTCFullYear())),
      date=((y-1980)<<9)|((now.getUTCMonth()+1)<<5)|now.getUTCDate(),
      time=(now.getUTCHours()<<11)|(now.getUTCMinutes()<<5)|Math.floor(now.getUTCSeconds()/2);
    for(const [name,body] of files) {
      const filename=utf8(name), checksum=crc32(body);
      const local=new Uint8Array(30);
      set(local,0,0x04034b50,4);set(local,4,20);set(local,6,0x0800);set(local,10,time);set(local,12,date);
      set(local,14,checksum,4);set(local,18,body.byteLength,4);set(local,22,body.byteLength,4);set(local,26,filename.length);
      const central=new Uint8Array(46);
      set(central,0,0x02014b50,4);set(central,4,20);set(central,6,20);set(central,8,0x0800);set(central,12,time);set(central,14,date);
      set(central,16,checksum,4);set(central,20,body.byteLength,4);set(central,24,body.byteLength,4);set(central,28,filename.length);
      set(central,42,offset,4);
      parts.push(local,filename,body);directory.push(central,filename);
      offset+=local.length+filename.length+body.byteLength;
      centralSize+=central.length+filename.length;
    }
    const end=new Uint8Array(22);
    set(end,0,0x06054b50,4);set(end,8,files.length);set(end,10,files.length);
    set(end,12,centralSize,4);set(end,16,offset,4);
    return new Blob([...parts,...directory,end],{type:mime.zip});
  }
  async function build(kind,data) {
    if(!data || !text(data.name).trim())throw Error('Open a company profile before exporting.');
    if(kind==='csv')return new Blob([companyCsv(data)],{type:mime.csv});
    if(kind==='pdf')return companyPdf(data);
    if(kind!=='zip')throw Error('Unknown export format.');
    const pdf=await companyPdf(data);
    const scope='FirmIndex company research export\n\n'+text(data.name)+'\nExported UTC: '+titleDate()+'\n\ncompany.pdf: readable report and charts. PDF typography is rendered into each page to preserve multilingual names; its text is not selectable.\ncompany.csv: profile, metrics, financials, people and research attention in one sortable table.\nsources.csv: links and labels from the published record.\n\nFunding amounts are USD billions. Revenue uses the reporting currency shown in the report and CSV. An indexed funding announcement is not a claim of all historical fundraising or confirmed cash. Research attention is Wikipedia article readership, not traffic to the company. Blanks mean not published, not zero.\n';
    return zip([
      ['company.pdf',new Uint8Array(await pdf.arrayBuffer())],
      ['company.csv',utf8(companyCsv(data))],
      ['sources.csv',utf8(csv([['Source','URL'],...rows(data.sources).map(row=>row.slice(0,2))]))],
      ['README.txt',utf8(scope)]
    ]);
  }
  async function download(kind,data) {
    const blob=await build(kind,data);
    const anchor=document.createElement('a'),url=URL.createObjectURL(blob);
    anchor.href=url;anchor.download=stem(data)+'.'+kind;anchor.hidden=true;
    document.body.append(anchor);anchor.click();anchor.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60_000);
    return true;
  }
  window.FirmIndexExport=Object.freeze({build,download});
})();

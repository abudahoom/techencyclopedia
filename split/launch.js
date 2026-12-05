(() => {
  "use strict";
  const valid=s=>typeof s==="string"&&/^#[^\s<>]{1,240}$/.test(s);
  const label=()=>{
    const ar=document.documentElement.lang==="ar";
    document.querySelectorAll("[data-split-label]").forEach(link=>link.textContent=ar?"تقسيم الشاشة":"Split screen");
  };
  new MutationObserver(label).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
  label();
  document.addEventListener("click",e=>{
    const link=e.target.closest?.("a[data-split-launch]");
    if(!link) return;
    const url=new URL(link.href);
    const source=url.searchParams.get("from");
    const side=url.searchParams.get("left")===source?"leftAt":"rightAt";
    if(valid(location.hash)) url.searchParams.set(side,location.hash);
    else url.searchParams.delete(side);
    link.href=url.href;
  },true);
})();

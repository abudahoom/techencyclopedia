(() => {
  const b=document.getElementById('theme');
  const apply=dark=>{document.documentElement.dataset.theme=dark?'dark':'light';b.textContent=dark?'Light mode':'Dark mode';b.setAttribute('aria-pressed',String(dark));};
  let saved;try{saved=localStorage.getItem('te-theme');}catch{}
  apply(saved?saved==='dark':matchMedia('(prefers-color-scheme: dark)').matches);
  b.addEventListener('click',()=>{const dark=document.documentElement.dataset.theme!=='dark';apply(dark);try{localStorage.setItem('te-theme',dark?'dark':'light');}catch{}});
})();

/* Loaded in <head> so a saved theme applies before first paint. */
(()=>{
  const KEY='aaf-theme', root=document.documentElement, ok=['light','dark','earth','premium'];
  const apply=v=>ok.includes(v)?root.dataset.theme=v:delete root.dataset.theme;
  let saved='system';
  try{saved=localStorage.getItem(KEY)||'system'}catch(e){}
  apply(saved);
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('[data-theme-select]').forEach(s=>{
      s.value=ok.includes(saved)?saved:'system';
      s.addEventListener('change',()=>{
        saved=s.value; apply(saved);
        try{localStorage.setItem(KEY,saved)}catch(e){}
      });
    });
  });
})();

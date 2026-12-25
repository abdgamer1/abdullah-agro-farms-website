(()=>{
  const header=document.querySelector('.site-header'), top=document.querySelector('.to-top');
  const onScroll=()=>{
    header?.classList.toggle('scrolled',scrollY>20);
    top?.classList.toggle('show',scrollY>500);
  };
  addEventListener('scroll',onScroll,{passive:true}); onScroll();
  top?.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
  document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();
/* subtle hero parallax: desktop pointers only */
(()=>{
  const bg=document.querySelector('.hero-bg');
  if(!bg||!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;
  addEventListener('scroll',()=>{if(scrollY<innerHeight)bg.style.setProperty('--shift',scrollY*.04+'px')},{passive:true});
})();

(()=>{
  const items=[...document.querySelectorAll('[data-full]')], box=document.querySelector('.lightbox');
  if(!items.length||!box)return;
  const img=box.querySelector('img'); let i=0;
  const show=n=>{i=(n+items.length)%items.length;img.src=items[i].querySelector('img').src;img.alt=items[i].querySelector('img').alt};
  items.forEach((b,n)=>b.addEventListener('click',()=>{show(n);box.showModal()}));
  box.addEventListener('click',e=>{
    if(e.target===box||e.target.closest('[data-close]'))box.close();
    const s=e.target.closest('[data-step]'); if(s)show(i+Number(s.dataset.step));
  });
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(i+1);if(e.key==='ArrowLeft')show(i-1)});
})();

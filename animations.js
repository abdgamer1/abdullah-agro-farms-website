(()=>{
  const bar=document.createElement('div');
  bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.append(bar);
  const progress=()=>{
    const max=document.documentElement.scrollHeight-innerHeight;
    bar.style.transform=`scaleX(${max>0?Math.min(scrollY/max,1):0})`;
  };
  addEventListener('scroll',progress,{passive:true});addEventListener('resize',progress);progress();

  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;

  if('IntersectionObserver' in window){
    /* observe the parent for masks: a fully clipped element never counts as visible */
    const targets=new Map();
    const io=new IntersectionObserver(entries=>entries.forEach(en=>{
      if(!en.isIntersecting)return;
      targets.get(en.target).forEach(el=>el.classList.add('in'));
      io.unobserve(en.target);
    }),{threshold:.01,rootMargin:'0px 0px -40px'});
    const add=(sel,cls)=>document.querySelectorAll(sel).forEach(el=>{
      el.classList.add(cls);
      const watch=cls==='reveal'?el:el.parentElement;
      if(!targets.has(watch))targets.set(watch,[]);
      targets.get(watch).push(el);
      io.observe(watch);
    });
    add('main section:not(.hero) h2','clip');
    add('.split>img','mask');
    add('main .grid>*, .masonry>button, .split>div, .split>form','reveal');
    document.querySelectorAll('.grid, .masonry').forEach(g=>[...g.children].forEach((el,i)=>el.style.setProperty('--delay',(i%3)*120+'ms')));
  }

  if(matchMedia('(pointer: fine)').matches){
    document.querySelectorAll('main .btn').forEach(b=>{
      b.addEventListener('pointermove',e=>{
        const r=b.getBoundingClientRect();
        b.style.translate=`${(e.clientX-r.left-r.width/2)*.12}px ${(e.clientY-r.top-r.height/2)*.2}px`;
      });
      b.addEventListener('pointerleave',()=>b.style.translate='');
    });
  }
})();

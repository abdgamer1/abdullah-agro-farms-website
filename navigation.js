(()=>{
  const header=document.querySelector('.site-header');
  if(!header)return;
  const toggle=header.querySelector('.nav-toggle'), drop=header.querySelector('.drop-toggle');
  const set=(btn,open)=>btn&&btn.setAttribute('aria-expanded',open);
  const isOpen=btn=>btn&&btn.getAttribute('aria-expanded')==='true';

  toggle.addEventListener('click',()=>set(toggle,!isOpen(toggle)));
  drop.addEventListener('click',()=>set(drop,!isOpen(drop)));
  document.addEventListener('click',e=>{if(!e.target.closest('.has-drop'))set(drop,false)});
  drop.parentElement.addEventListener('focusout',e=>{if(!drop.parentElement.contains(e.relatedTarget))set(drop,false)});
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(isOpen(drop)){set(drop,false);drop.focus()}
    else if(isOpen(toggle)){set(toggle,false);toggle.focus()}
  });

  const page=location.pathname.split('/').pop()||'index.html';
  header.querySelectorAll('nav a').forEach(a=>{
    if(a.getAttribute('href')===page){
      a.setAttribute('aria-current','page');
      if(a.closest('.drop'))drop.classList.add('active');
    }
  });
})();
/* one page: close the mobile menu after a tap and mark the section in view */
(()=>{
  const toggle=document.querySelector('.nav-toggle'), links=[...document.querySelectorAll('.nav a[href^="#"]')];
  links.forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');document.querySelector('.drop-toggle').setAttribute('aria-expanded','false')}));
  const spy=()=>{
    let cur=links[0];
    links.forEach(a=>{const t=document.querySelector(a.getAttribute('href'));if(t&&t.getBoundingClientRect().top<innerHeight*.4)cur=a});
    links.forEach(a=>a===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
    document.querySelector('.drop-toggle').classList.toggle('active',!!cur.closest('.drop'));
  };
  addEventListener('scroll',spy,{passive:true});spy();
})();

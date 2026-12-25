(()=>{
  const form=document.getElementById('contact-form'); if(!form)return;
  const status=document.getElementById('status');
  const check=el=>{
    const v=el.value.trim();
    let msg='';
    if(!v)msg={name:'Enter your name.',phone:'Enter your phone number.',message:'Write your message.'}[el.name];
    else if(el.name==='phone'&&!(/^\+?[\d\s-]+$/.test(v)&&v.replace(/\D/g,'').length>=10))msg='Enter a phone number with at least 10 digits.';
    document.getElementById(el.id+'-err').textContent=msg;
    el.setAttribute('aria-invalid',msg?'true':'false');
    return !msg;
  };
  const fields=[...form.querySelectorAll('input,textarea')];
  fields.forEach(el=>el.addEventListener('input',()=>{status.textContent='';if(el.getAttribute('aria-invalid')==='true')check(el)}));
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const bad=fields.filter(el=>!check(el));
    if(bad.length){status.textContent='Check the highlighted fields.';bad[0].focus();return}
    const [name,phone,message]=fields.map(el=>el.value.trim());
    const url='https://wa.me/923460394094?text='+encodeURIComponent(`Name: ${name}\nPhone: ${phone}\n\n${message}`);
    window.open(url,'_blank','noopener');
    status.innerHTML='Not sent yet. Press send in WhatsApp. ';
    const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.textContent='Open WhatsApp if it did not appear';
    status.append(a);
  });
})();


(()=>{'use strict';
 const body=document.body, lang=document.documentElement.lang, kind=body.dataset.page;
 const here=kind==='home'||kind==='cases';
 const caseNames=['pichincha-behavior','pichincha-insurance','pichincha-meta','toyota','bgr','lutz-law','telefonica','usfq'];
 const tail=lang==='en'?'-en':'';
 function legacy(){
   if(!here)return false;
   const params=new URLSearchParams(location.search), requested=params.get('lang');
   const language=requested==='en'||requested==='es'?requested:lang, en=language==='en', h=location.hash.slice(1);
   const leaf={about:en?'about.html':'sobre-mi.html','sobre-mi':en?'about.html':'sobre-mi.html',cv:en?'cv-en.html':'cv.html',contact:en?'contact.html':'contacto.html',contacto:en?'contact.html':'contacto.html',thanks:(en?'contact.html':'contacto.html')+'#thanks'};
   if(caseNames.includes(h)){location.replace((en?'en-':'')+'caso-'+h+'.html');return true;}
   if(Object.hasOwn(leaf,h)){location.replace(leaf[h]);return true;}
   if(language!==lang){location.replace((kind==='home'?'index':'casos')+(en?'-en':'')+'.html'+location.hash);return true;}
   if(h==='work'||h==='casos')document.getElementById(h)?.scrollIntoView();
   return false;
 }
 if(legacy())return;
 if(here)addEventListener('hashchange',legacy);
 const form=document.getElementById('contact-form');
 if(form){
  const done=document.getElementById('form-done'), again=document.getElementById('form-again'), send=form.querySelector('button[type=submit]'), next=form.elements._next;
  const normal=send.textContent;
  const thanks=()=>location.hash==='#thanks'&&kind==='contact';
  function feedback(){
   form.hidden=thanks();done.hidden=!thanks();
   if(!done.hidden)done.focus({preventScroll:true});
  }
  function returnPath(){if(location.protocol!=='file:')next.value=new URL((lang==='es'?'contacto.html':'contact.html')+'#thanks',location.href).href;}
  returnPath();feedback();
  addEventListener('hashchange',feedback);
  form.addEventListener('submit',()=>{returnPath();send.disabled=true;send.textContent=send.dataset.sending;});
  addEventListener('pageshow',()=>{send.disabled=false;send.textContent=normal;});
  if(again)again.addEventListener('click',()=>{try{history.replaceState(null,'',location.pathname+location.search+'#contact-form');}catch(e){location.hash='#contact-form';}feedback();form.elements.name.focus();});
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 if(!reduced.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(items=>{items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('run');io.unobserve(item.target);}})},{threshold:.43});document.querySelectorAll('.thread').forEach(el=>io.observe(el));}
 for(const box of document.querySelectorAll('.embed')){
  box.hidden=false;
  const frame=box.querySelector('.proto-frame'),width=Number(frame.dataset.w),height=Number(frame.dataset.h),key=frame.dataset.proto;
  if(!width||!height||!/^\w+$/.test(key))continue;
  function resize(){
   const inner=frame.querySelector('iframe');if(!inner||!box.open)return;
   const factor=Math.min(1,frame.clientWidth/width);
   inner.style.transform='scale('+factor+')';frame.style.height=(height*factor)+'px';
  }
  box.addEventListener('toggle',()=>{if(!box.open)return;if(!frame.querySelector('iframe')){
   const i=document.createElement('iframe');i.width=width;i.height=height;i.title=frame.dataset.title||'Marvel prototype';i.src='https://marvelapp.com/prototype/'+key+'?emb=1&iosapp=false&frameless=false';i.loading='lazy';frame.append(i);frame.hidden=false;
  }resize();});
  addEventListener('resize',resize,{passive:true});
 }
})();

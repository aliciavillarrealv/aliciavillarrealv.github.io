
(()=>{'use strict';
 const mq=matchMedia('(max-width:52rem)'), reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const evo=document.querySelector('[data-evo]');
 if(evo){
  const chapters=[...evo.querySelectorAll('.evo-chapter')], tabs=[...evo.querySelectorAll('[data-step]')], box=evo.querySelector('.evo-layout'), art=evo.querySelector('.evo-art'), indicator=evo.querySelector('.evo-count'), controls=evo.querySelector('.evo-controls'), prev=evo.querySelector('[data-prev]'), next=evo.querySelector('[data-next]'), prevnext=evo.querySelector('.evo-prevnext'), live=evo.querySelector('.evo-announcement');
  let current=0, queued=false, skipUntil=0;
  function render(i=0, {announce=false, animate=false, force=false}={}){
    const old=current;
    current=Math.max(0,Math.min(i,chapters.length-1));
    const ch=chapters[current];
    tabs.forEach((button,i)=>button.setAttribute('aria-current', i===current?'step':'false'));
    chapters.forEach((c,i)=>{c.classList.toggle('is-current',i===current);c.hidden=mq.matches&&i!==current;});
    prev.setAttribute('aria-disabled',String(current===0));
    next.setAttribute('aria-disabled',String(current===chapters.length-1));
    indicator.textContent=(evo.dataset.progress||'{current} / {total}').replace('{current}',String(current+1)).replace('{total}',String(chapters.length));
    if(force||old!==current){art.getAnimations?.().forEach(animation=>animation.cancel());art.innerHTML=ch.querySelector('.evo-fallback').innerHTML;
      if(!reduce.matches && art.animate)art.animate([{opacity:.7,transform:'translateY(3px)'},{opacity:1,transform:'translateY(0)'}],{duration:190,easing:'ease-out'});
    }
    if(announce)live.textContent=indicator.textContent+'. '+ch.querySelector('h3').textContent;
  }
  function set(i){
    if(i<0||i>=chapters.length)return;
    render(i,{announce:true,animate:true});
    if(!mq.matches){skipUntil=performance.now()+750;chapters[i].scrollIntoView({block:'start',behavior:reduce.matches?'instant':'smooth'});}
  }
  function scroll(){
    if(queued||mq.matches)return;
    queued=true;requestAnimationFrame(()=>{
     queued=false;if(performance.now()<skipUntil)return;
     const y=innerHeight*.50, starts=chapters.map(c=>c.getBoundingClientRect().top);let i=0;
     for(let n=0;n<starts.length;n++)if(starts[n]<=y)i=n;
     if(i!==current)render(i,{animate:false});

    });
  }
  tabs.forEach((el,i)=>el.addEventListener('click',()=>set(i)));prev.addEventListener('click',()=>set(current-1));next.addEventListener('click',()=>set(current+1));
  box.classList.add('evo-enhanced');controls.hidden=false;prevnext.hidden=false;
  render(0,{force:true});addEventListener('scroll',scroll,{passive:true});mq.addEventListener('change',()=>{render(current,{force:true});scroll()});reduce.addEventListener('change',()=>render(current,{force:true}));scroll();
 }
 const proof=document.querySelector('[data-proof]');
 if(proof){
  const rail=proof.querySelector('.proof-rail'), tabs=[...rail.querySelectorAll('button')], panels=[...proof.querySelectorAll('.card')];
  function select(i,focus=false){tabs.forEach((t,k)=>{t.setAttribute('aria-selected',String(i===k));t.tabIndex=i===k?0:-1;}); panels.forEach((p,k)=>p.hidden=i!==k);if(focus)tabs[i].focus();}
  for(const [i,t] of tabs.entries()){t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{
   let j=e.key==='Home'?0:e.key==='End'?tabs.length-1:e.key==='ArrowDown'||e.key==='ArrowRight'?(i+1)%tabs.length:e.key==='ArrowUp'||e.key==='ArrowLeft'?(i-1+tabs.length)%tabs.length:-1;
   if(j>=0){e.preventDefault();select(j,true);}
  });}
  panels.forEach((p,i)=>{p.setAttribute('role','tabpanel');p.setAttribute('aria-labelledby',tabs[i].id);});rail.hidden=false;proof.classList.add('enhanced');select(0);
 }
 for(const nav of document.querySelectorAll('[data-chapters]')){
  const links=[...nav.querySelectorAll('a')], targets=links.map(link=>document.getElementById(link.hash.slice(1)));
  let frame=0;
  function update(){frame=0;let active=-1;targets.forEach((el,i)=>{if(el.getBoundingClientRect().top<innerHeight*.40)active=i;});
    links.forEach((link,i)=>{if(i===active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
  }
  function scroll(){if(!frame)frame=requestAnimationFrame(update);}
  addEventListener('scroll',scroll,{passive:true});addEventListener('resize',scroll);scroll();
 }
 for(const ex of document.querySelectorAll('[data-path-switch]')){
  const choices=[...ex.querySelectorAll('button')],panels=[...ex.querySelectorAll('.case-path')],ctrl=ex.querySelector('.case-choose');
  const show=i=>{choices.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)));panels.forEach((p,n)=>p.hidden=i!==n);};
  ctrl.hidden=false;choices.forEach((b,i)=>b.addEventListener('click',()=>show(i)));show(0);
 }
})();


/* Language switch for the portfolio (English / Spanish).
   The page is written in English. Spanish text lives in es.js:
   each English text maps to its Spanish version. If a text is missing
   from es.js, the English one stays, so nothing ever breaks. */
(function(){
 var D=window.ES||{}, lang="en", units=[], attrs=[], ready=false;
 var ATTRS=["alt","aria-label","title","placeholder","data-title"];
 function norm(s){return String(s).replace(/\s+/g," ").trim();}
 function tr(s){var k=norm(s); return (lang==="es"&&D[k])||null;}
 function directText(el){for(var n=el.firstChild;n;n=n.nextSibling) if(n.nodeType===3&&n.nodeValue.trim()) return true; return false;}
 function collect(el){
  for(var c=el.firstElementChild;c;c=c.nextElementSibling){
   if(/^(SCRIPT|STYLE|IFRAME|svg)$/i.test(c.tagName)||c.hasAttribute("data-i18n-skip")) continue;
   ATTRS.forEach(function(a){ if(c.hasAttribute(a)) attrs.push({el:c,a:a,en:c.getAttribute(a)}); });
   if(directText(c)){
    if(c.querySelector("input,select,textarea,img,iframe")){
     for(var n=c.firstChild;n;n=n.nextSibling) if(n.nodeType===3&&n.nodeValue.trim()) units.push({node:n,en:n.nodeValue});
     collect(c);
    } else units.push({el:c,en:c.innerHTML});
   } else collect(c);
  }
 }
 function setup(){ if(ready) return; ready=true; collect(document.body); units.title=document.title; }
 function apply(l){
  setup(); lang=(l==="es")?"es":"en";
  units.forEach(function(u){ var s=tr(u.en)||u.en; if(u.node){ if(u.node.nodeValue!==s) u.node.nodeValue=s; } else if(u.el.innerHTML!==s) u.el.innerHTML=s; });
  attrs.forEach(function(x){ x.el.setAttribute(x.a, tr(x.en)||x.en); });
  document.title=tr(units.title)||units.title;
  document.documentElement.lang=lang;
  var cv=document.getElementById("cv-dl"); if(cv) cv.href=lang==="es"?"Alicia_Villarreal_CV_ES.pdf":"Alicia_Villarreal_CV_EN.pdf";
  var b=document.getElementById("lang-toggle");
  if(b){ b.textContent=lang==="es"?"EN":"ES"; b.setAttribute("lang",lang==="es"?"en":"es"); b.setAttribute("aria-label",lang==="es"?"View in English":"Ver en español"); }
  try{ localStorage.setItem("lang",lang); }catch(e){}
  try{ var u=new URL(location.href); u.searchParams.set("lang",lang); history.replaceState(null,"",u.pathname+u.search+u.hash); }catch(e){}
 }
 function initial(){
  var q=null; try{ q=new URL(location.href).searchParams.get("lang"); }catch(e){}
  if(q==="es"||q==="en") return q;
  try{ var s=localStorage.getItem("lang"); if(s==="es"||s==="en") return s; }catch(e){}
  return /^es\b/i.test(navigator.language||"")?"es":"en";
 }
 window.i18n={ t:function(s){return tr(s)||s;}, get lang(){return lang;}, set:apply };
 var start=initial(); if(start==="es") apply("es"); else { setup(); var b=document.getElementById("lang-toggle"); if(b) b.textContent="ES"; }
 document.addEventListener("click",function(e){ var b=e.target.closest&&e.target.closest("#lang-toggle"); if(b) apply(lang==="es"?"en":"es"); });
})();

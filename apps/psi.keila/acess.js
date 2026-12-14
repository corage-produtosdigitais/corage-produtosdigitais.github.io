(function(){
var KEY="acess_tam",NIV=[1,1.15,1.3,1.5],i=0;
try{i=parseInt(localStorage.getItem(KEY)||"0",10)||0}catch(e){}
if(i<0||i>=NIV.length)i=0;
function aplica(){document.body.style.zoom=NIV[i];}
function el(t,txt,lb,css){var b=document.createElement(t);b.type="button";b.textContent=txt;b.setAttribute("aria-label",lb);b.style.cssText="min-width:52px;min-height:52px;padding:0 14px;border-radius:99px;border:2px solid #17357A;background:#fff;color:#17357A;font:600 18px system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 8px rgba(23,53,122,.25)"+(css||"");return b}
var box=document.createElement("div");
box.style.cssText="position:fixed;right:12px;bottom:12px;z-index:9000;display:flex;gap:8px";
var a=el("button","A+","Aumentar as letras");
a.onclick=function(){i=(i+1)%NIV.length;try{localStorage.setItem(KEY,String(i))}catch(e){}aplica()};
var o=el("button","Ouvir","Ouvir esta página");
var falando=false;
function parar(){try{speechSynthesis.cancel()}catch(e){}falando=false;o.textContent="Ouvir"}
o.onclick=function(){
 if(!("speechSynthesis" in window)){alert("Seu aparelho não tem leitura em voz alta.");return}
 if(falando){parar();return}
 var m=document.querySelector("main")||document.body;
 var txt=(m.innerText||"").replace(/\s+/g," ").trim();
 if(!txt)return;
 var partes=txt.match(/[^.!?]+[.!?]*/g)||[txt];
 falando=true;o.textContent="Parar";
 var fila=[],atual="";
 partes.forEach(function(p){if((atual+p).length>180){if(atual)fila.push(atual);atual=p}else atual+=p});
 if(atual)fila.push(atual);
 fila.forEach(function(t,k){var u=new SpeechSynthesisUtterance(t);u.lang="pt-BR";u.rate=0.95;if(k===fila.length-1)u.onend=parar;speechSynthesis.speak(u)});
};
box.appendChild(a);box.appendChild(o);
function ini(){document.body.appendChild(box);aplica()}
if(document.body)ini();else document.addEventListener("DOMContentLoaded",ini);
window.addEventListener("pagehide",parar);
})();

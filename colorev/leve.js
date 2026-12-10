/* Colorev leve: sonzinhos suaves e florzinhas. Sem música de fundo. */
(function(){
var AC=null,mudo=false;try{mudo=localStorage.getItem("cv_mudo")==="1"}catch(e){}
function ctx(){if(!AC){var A=window.AudioContext||window.webkitAudioContext;if(A)AC=new A()}if(AC&&AC.state==="suspended")AC.resume();return AC}
function nota(f,t,d,v){var a=ctx();if(!a||mudo)return;var o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.value=f;
 var s=a.currentTime+t;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(v||.05,s+.02);g.gain.exponentialRampToValueAtTime(.0001,s+d);o.connect(g);g.connect(a.destination);o.start(s);o.stop(s+d+.05)}
var SONS={toque:function(){nota(880,0,.25,.04)},troca:function(){nota(660,0,.3,.04);nota(880,.09,.35,.04)},ok:function(){nota(660,0,.3,.05);nota(830,.1,.3,.05);nota(1100,.2,.5,.05)}};
window.somCV=function(n){(SONS[n]||SONS.toque)()};
/* flores em SVG de linha e cor */
var F=[
function(c){return '<svg viewBox="0 0 40 40"><g fill="'+c+'" opacity=".92">'+[0,60,120,180,240,300].map(function(a){return '<ellipse cx="20" cy="9" rx="4.2" ry="7.5" transform="rotate('+a+' 20 20)"/>'}).join('')+'</g><circle cx="20" cy="20" r="4" fill="#E8C98A"/></svg>'},
function(c){return '<svg viewBox="0 0 40 40"><g fill="'+c+'">'+[0,72,144,216,288].map(function(a){return '<circle cx="20" cy="9.5" r="6" transform="rotate('+a+' 20 20)"/>'}).join('')+'</g><circle cx="20" cy="20" r="3.6" fill="#F6EFE4"/></svg>'},
function(c){return '<svg viewBox="0 0 40 40"><path d="M20 38V18" stroke="#6E8B5E" stroke-width="2" fill="none"/><path d="M20 4c-8 3-9 14 0 17 9-3 8-14 0-17z" fill="'+c+'"/><path d="M20 4c-3 5-3 11 0 17" stroke="#F6EFE4" stroke-width="1" fill="none" opacity=".6"/></svg>'},
function(c){var k="";[[20,6],[17,11],[23,13],[16,18],[24,20],[18,25],[22,27]].forEach(function(p){k+='<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="2.8" ry="4" fill="'+c+'" transform="rotate('+(p[0]<20?-18:18)+' '+p[0]+' '+p[1]+')"/>'});return '<svg viewBox="0 0 40 40"><path d="M20 38V14" stroke="#6E8B5E" stroke-width="2" fill="none"/><path d="M20 34c-5-2-8-5-9-9M20 30c5-2 8-5 9-9" stroke="#6E8B5E" stroke-width="1.6" fill="none"/>'+k+'</svg>'},
function(c){return '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="9" fill="'+c+'"/><path d="M20 20m-6 0a6 6 0 1 1 6 6M20 20m-3 0a3 3 0 1 1 3 3" stroke="#F6EFE4" stroke-width="1.4" fill="none"/><path d="M13 34c3-5 11-5 14 0" stroke="#6E8B5E" stroke-width="2" fill="none"/></svg>'}
];
var COR=["#C9768A","#E8A3B5","#B9A3D6","#8F73B8","#E8C98A","#D98A62","#F2C6D0","#A8C4E8"];
function flor(i,c){return F[i%F.length](c||COR[Math.floor(Math.random()*COR.length)])}
window.florCV=flor;
/* buquê fixo nos cantos */
function buque(lado){var d=document.createElement("div");d.setAttribute("aria-hidden","true");
 d.style.cssText="position:fixed;bottom:0;"+lado+":0;width:96px;height:96px;transform:scale(.72);transform-origin:bottom "+lado+";pointer-events:none;z-index:2;opacity:.85";
 var h="";[[0,2,"#B9A3D6",34,6,58],[1,0,"#E8A3B5",40,0,30],[3,1,"#8F73B8",34,36,8],[0,3,"#F2C6D0",30,56,52],[2,4,"#C9768A",30,10,60]].forEach(function(p){
  h+='<div style="position:absolute;left:'+p[4]+'px;top:'+p[5]+'px;width:'+p[3]+'px;height:'+p[3]+'px;transform:rotate('+(lado==="left"?p[1]*8-8:-(p[1]*8-8))+'deg)">'+flor(p[0],p[2])+'</div>'});
 d.innerHTML=h;return d}
function init(){if(document.getElementById("cv-flores"))return;var w=document.createElement("div");w.id="cv-flores";w.appendChild(buque("left"));w.appendChild(buque("right"));document.body.appendChild(w);
 var st=document.createElement("style");st.textContent="@keyframes cvsobe{0%{transform:translate(0,0) rotate(0) scale(.5);opacity:0}15%{opacity:1}100%{transform:translate(var(--dx),-120px) rotate(var(--r)) scale(1);opacity:0}}.cvf{position:fixed;width:26px;height:26px;pointer-events:none;z-index:99;animation:cvsobe 1.1s ease-out forwards}@media(prefers-reduced-motion:reduce){.cvf{display:none}}";document.head.appendChild(st)}
function chuva(x,y,n){for(var i=0;i<n;i++){var e=document.createElement("div");e.className="cvf";e.style.left=(x-13)+"px";e.style.top=(y-13)+"px";
 e.style.setProperty("--dx",(Math.random()*120-60)+"px");e.style.setProperty("--r",(Math.random()*160-80)+"deg");e.innerHTML=flor(Math.floor(Math.random()*F.length));document.body.appendChild(e);setTimeout(function(el){el.remove()},1200,e)}}
window.chuvaCV=function(){chuva(innerWidth/2,innerHeight/2,10)};
document.addEventListener("click",function(ev){var t=ev.target.closest&&ev.target.closest("button,a,.btn,[role=tab],[onclick]");if(!t)return;
 var tab=t.matches("nav button,.tabs button,[role=tab],nav a");somCV(tab?"troca":"toque");chuva(ev.clientX,ev.clientY,tab?3:5)},true);
if(document.readyState!=="loading")init();else document.addEventListener("DOMContentLoaded",init);
})();

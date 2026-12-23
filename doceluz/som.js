// "pililili" original ao tocar em fotos e botões
(function(){
function ler(k){try{return localStorage.getItem(k)}catch(e){return null}}
function save(k,v){try{localStorage.setItem(k,v)}catch(e){}}
var on=ler("dl-som")!=="off",nivel=+ler("dl-nivel")||3,a=new Audio("pili"+nivel+".mp3");a.preload="auto";
var bar=document.createElement("div"),b=document.createElement("button"),r=document.createElement("input"),nv=document.querySelector("nav");
bar.id="barsom";bar.style.cssText="width:100%;display:flex;gap:12px;justify-content:center;align-items:center;padding:8px 14px 0;box-sizing:border-box";
b.type="button";r.type="range";r.min=1;r.max=5;r.step=1;r.value=nivel;r.setAttribute("aria-label","Volume");r.style.cssText="width:150px;accent-color:#d98a94";
function pinta(){b.textContent=(on?"🔊":"🔇")+" Som";b.setAttribute("aria-pressed",on);b.style.cssText="border:1.5px solid #6b3226;border-radius:99px;padding:7px 16px;font:600 13px Poppins,system-ui,sans-serif;cursor:pointer;background:"+(on?"#6b3226":"#fff")+";color:"+(on?"#fff":"#6b3226")}
function pili(){if(!on)return;try{if(navigator.audioSession)navigator.audioSession.type="playback"}catch(e){}a.currentTime=0;var p=a.play();if(p)p.catch(function(){})}
b.onclick=function(){on=!on;save("dl-som",on?"on":"off");pinta();if(on)pili();else a.pause()};
r.onchange=function(){nivel=+r.value;save("dl-nivel",nivel);a.src="pili"+nivel+".mp3";pili()};
bar.append(b,r);
if(nv){var w=document.createElement("div");w.style.cssText="position:sticky;top:0;z-index:30;background:#fff;padding-bottom:8px";nv.before(w);w.append(nv,bar);nv.style.position="static"}else document.body.prepend(bar);
document.addEventListener("click",function(e){if(bar.contains(e.target))return;if(e.target.closest("img,a,button,summary,figure"))pili()});
pinta();
})();

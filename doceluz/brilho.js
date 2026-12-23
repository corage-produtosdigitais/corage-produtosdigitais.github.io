(function(){
var calma=matchMedia("(prefers-reduced-motion: reduce)").matches,st=document.createElement("style");
st.textContent=".est{position:absolute;pointer-events:none;color:#aeb4c2;text-shadow:0 0 4px #fff,0 0 9px #fff;animation:cint 3.8s ease-in-out infinite}header{position:relative}header>*:not(.est){position:relative;z-index:1}@keyframes cint{0%,100%{opacity:0;transform:scale(.3) rotate(0)}50%{opacity:.9;transform:scale(1) rotate(0)}}"+
".faisca{position:fixed;pointer-events:none;z-index:60;color:#aeb4c2;text-shadow:0 0 6px #fff;animation:voa .7s ease-out forwards}@keyframes voa{to{transform:translate(var(--x),var(--y)) scale(.2) rotate(120deg);opacity:0}}"+
".btn,.soc a,summary,#bolos img,#doces img{transition:transform .15s,box-shadow .2s;-webkit-tap-highlight-color:transparent}.btn{min-height:52px;box-shadow:0 8px 20px rgba(107,50,38,.25)}.btn:active,.soc a:active,summary:active{transform:scale(.95)}#bolos img,#doces img{cursor:pointer}#bolos img:active,#doces img:active{transform:scale(.97)}"+
"header .btn.baixa{background:linear-gradient(100deg,#6b3226,#a9606c,#6b3226);background-size:200%;animation:passa 3s linear infinite;color:#fff;display:block;margin:14px auto 0;max-width:280px;width:100%}@keyframes passa{to{background-position:200%}}"+
"#zoom{position:fixed;inset:0;z-index:50;background:rgba(50,22,16,.88);display:flex;flex-direction:column;gap:14px;align-items:center;justify-content:center;padding:20px}#zoom[hidden]{display:none}#zoom img{max-width:100%;max-height:62vh;border-radius:20px}#zoom .btn{background:#fff;color:#6b3226}#zoom .fecha{background:none;border:0;color:#fff;font-size:15px;padding:10px;cursor:pointer}"+
"#convite{position:fixed;left:10px;right:10px;bottom:10px;z-index:40;max-width:460px;margin:0 auto;background:#fff;border:1.5px solid #d98a94;border-radius:20px;padding:10px 12px;display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px rgba(107,50,38,.3)}#convite[hidden]{display:none}#convite img{width:44px;height:44px;border-radius:12px}#convite span{flex:1;font-size:13px;line-height:1.3}#convite .btn{padding:10px 18px;min-height:44px}#convite .x{border:0;background:none;font-size:22px;color:#6b3226;cursor:pointer}footer{padding-bottom:100px}@media(prefers-reduced-motion:reduce){.est,header .btn.baixa{animation:none}}";
document.head.appendChild(st);
var topo=document.querySelector("header"),cv=document.createElement("canvas"),x=cv.getContext("2d"),W=0,H=0,L=[];
cv.setAttribute("aria-hidden","true");cv.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0";topo.prepend(cv);
function mede(){var k=Math.min(devicePixelRatio||1,2);W=topo.clientWidth;H=topo.clientHeight;cv.width=W*k;cv.height=H*k;x.setTransform(k,0,0,k,0,0);L=[];
// poeira de estrelas em onda
[[.04,30],[.52,34]].forEach(function(o){for(var i=0;i<o[1];i++){var px=i/o[1]+Math.random()*.03;L.push({x:px*W,y:H*o[0]+Math.sin(px*7+o[0]*9)*18+(Math.random()-.5)*24,r:1.5+Math.pow(Math.random(),2)*5,f:Math.random()*6.3,v:1.4+Math.random()*2,g:0})}});
// brilhos grandes com raios, nas laterais
[[.1,.12,15],[.88,.08,19],[.93,.34,11],[.07,.4,10]].forEach(function(p,i){L.push({x:p[0]*W,y:p[1]*H,r:p[2],f:i*1.7,v:1.1,g:1})})}
function estrela(s,a){x.globalAlpha=a;var r=s.r*(.6+.4*a),c=r*.16;x.beginPath();x.moveTo(s.x,s.y-r);x.quadraticCurveTo(s.x+c,s.y-c,s.x+r,s.y);x.quadraticCurveTo(s.x+c,s.y+c,s.x,s.y+r);x.quadraticCurveTo(s.x-c,s.y+c,s.x-r,s.y);x.quadraticCurveTo(s.x-c,s.y-c,s.x,s.y-r);x.fill();
if(s.g){var R=r*2.6,h=x.createRadialGradient(s.x,s.y,0,s.x,s.y,R);h.addColorStop(0,"rgba(255,255,255,.9)");h.addColorStop(.25,"rgba(255,246,232,.35)");h.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=h;x.beginPath();x.arc(s.x,s.y,R,0,7);x.fill();x.strokeStyle="rgba(255,255,255,.7)";x.lineWidth=.8;x.beginPath();[[1,1],[1,-1]].forEach(function(d){x.moveTo(s.x-d[0]*R*.8,s.y-d[1]*R*.8);x.lineTo(s.x+d[0]*R*.8,s.y+d[1]*R*.8)});x.stroke();x.fillStyle="#fff"}}
function quadro(t){x.clearRect(0,0,W,H);x.fillStyle="#fff";x.shadowColor="#fff";x.shadowBlur=6;L.forEach(function(s){estrela(s,Math.pow((Math.sin(t/1000*s.v+s.f)+1)/2,2))});if(!calma)requestAnimationFrame(quadro)}
new ResizeObserver(function(){mede();if(calma)quadro(1500)}).observe(topo);if(!calma)requestAnimationFrame(quadro);
if(!calma){document.addEventListener("click",function(e){if(!e.clientX&&!e.clientY)return;for(var k=0;k<5;k++){var f=document.createElement("span"),g=k*72*Math.PI/180;f.className="faisca";f.textContent="✦";f.style.cssText="font-size:10px;left:"+(e.clientX-7)+"px;top:"+(e.clientY-10)+"px";f.style.setProperty("--x",Math.cos(g)*30+"px");f.style.setProperty("--y",Math.sin(g)*30+"px");document.body.appendChild(f);setTimeout(f.remove.bind(f),750)}})}
var sec=document.getElementById("app"),inst=document.getElementById("inst"),dentro=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
function baixar(){sec.scrollIntoView({behavior:"smooth",block:"center"});inst.click()}
if(!dentro){var h=document.createElement("button");h.type="button";h.className="btn baixa";h.textContent="📲 Baixe o aplicativo";h.onclick=baixar;document.querySelector("header").appendChild(h);
var c=document.createElement("div");c.id="convite";c.innerHTML='<img src="logo.jpg" alt=""><span><b>Baixe o app da Doceluz</b><br>Os docinhos sempre à mão</span><button type="button" class="btn">Baixar</button><button type="button" class="x" aria-label="Fechar">×</button>';c.hidden=true;document.body.appendChild(c);
var fechado=false;c.querySelector(".btn").onclick=function(){fechado=true;c.hidden=true;baixar()};c.querySelector(".x").onclick=function(){fechado=true;c.hidden=true};
addEventListener("scroll",function(){if(!fechado)c.hidden=scrollY<500},{passive:true})}
var z=document.createElement("div");z.id="zoom";z.hidden=true;z.setAttribute("role","dialog");z.innerHTML='<img alt=""><button type="button" class="btn">✨ Quero um assim</button><button type="button" class="fecha">Fechar</button>';document.body.appendChild(z);
var zi=z.querySelector("img"),nome="";
document.querySelectorAll("#bolos img,#doces img").forEach(function(im){im.onclick=function(){zi.src=im.src;zi.alt=im.alt;var fg=im.parentElement.textContent.trim();nome=fg||im.alt;z.hidden=false}});
z.querySelector(".fecha").onclick=function(){z.hidden=true};z.onclick=function(e){if(e.target===z)z.hidden=true};
z.querySelector(".btn").onclick=function(){z.hidden=true;var t=document.querySelector("#f [name=t]");t.value=nome;document.getElementById("encomenda").scrollIntoView({behavior:"smooth"})};
})();

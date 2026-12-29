/* Menu lateral e estampas nas cores da cliente */
(function(){
var d=document,$=function(i){return d.getElementById(i)};
var css=d.createElement("style");css.textContent="#iasmin .tag{display:none!important}#result .tabs{display:none!important}.wrap>header{padding-left:44px!important}#cvb{position:absolute;left:6px;top:12px;border:0;background:none;color:#7A2E3B;font-size:28px;cursor:pointer;padding:6px 10px;z-index:5}#cvm{position:fixed;top:0;bottom:0;left:0;width:264px;z-index:100001;background:#FFFDF9;border-right:1px solid #E4D5C0;padding:14px 12px;overflow:auto;transform:translateX(-105%);visibility:hidden;transition:transform .2s}#cvm button,#cvm a{display:block;box-sizing:border-box;width:100%;text-align:left;border:0;background:none;padding:13px 10px;border-radius:12px;font:700 17px system-ui,sans-serif;color:#5E2230;text-decoration:none;cursor:pointer}#cvm #cvx{width:48px;margin-left:auto;text-align:center}#cvm .sep{border-top:1px solid #E4D5C0;border-radius:0;margin-top:10px;padding-top:18px}#cvv{position:fixed;inset:0;z-index:100000;background:rgba(40,20,20,.4);display:none}body.cv-on #cvm{transform:none;visibility:visible}body.cv-on #cvv{display:block}";
d.head.appendChild(css);
var m=d.createElement("nav");m.id="cvm";m.setAttribute("aria-label","Menu principal");var v=d.createElement("div");v.id="cvv";
function fecha(){d.body.classList.remove("cv-on")}v.onclick=fecha;d.addEventListener("keydown",function(e){if(e.key==="Escape")fecha()});
function item(t,fn,id){var b=d.createElement("button");b.type="button";b.textContent=t;if(id)b.id=id;b.onclick=function(){fecha();fn&&fn()};m.appendChild(b);return b}
item("✕",null,"cvx").setAttribute("aria-label","Fechar menu");
item("Início",function(){scrollTo(0,0)});
[["cartela","Cartela"],["comb","Combinações"],["compras","Compras"],["est","Estampas"],["make","Make"],["cab","Cabelo"],["aces","Acessórios"],["livros","Livros"],["parc","Parceiras"]].forEach(function(x){item(x[1],function(){
  var r=$("result");if(!r||r.hidden){alert("Primeiro escolha a sua cartela 🤎");return}
  d.querySelector('.tab[data-tab="'+x[0]+'"]').click();$("tab-"+x[0]).scrollIntoView()})});
var a=d.createElement("a");a.href="curso.html";a.textContent="Curso de cores";a.className="sep";m.appendChild(a);
d.body.appendChild(v);d.body.appendChild(m);
var t=d.createElement("button");t.id="cvb";t.type="button";t.textContent="☰";t.setAttribute("aria-label","Menu");t.onclick=function(){d.body.classList.add("cv-on")};
var w=d.querySelector(".wrap");w.style.position="relative";w.insertBefore(t,w.firstChild);
var F=["Listras","Xadrez","Poá","Floral","Folhagem","Animal print","Geométrica","Étnica","Abstrata","Paisley","Pied de poule","Tie dye","Frutas"];
function extra(){
  var box=$("tab-est"),c=[].map.call(d.querySelectorAll("#tab-cartela .sw .chip"),function(el){var k=getComputedStyle(el).backgroundImage.match(/rgb\([^)]*\)/)||[getComputedStyle(el).backgroundColor];return k[0]});
  if(!box||$("cv-est"))return;if(!c.length)c=["#7A2E3B"];
  var h='<h2 class="sub">Estampas nas suas cores</h2><div class="grid">'+F.map(function(n,i){var k=c[i%c.length];return'<a class="sw" style="text-decoration:none;color:inherit" target="_blank" rel="noopener" href="https://www.google.com/search?tbm=shop&q='+encodeURIComponent("roupa estampa "+n)+'"><div class="chip" style="background:url(estampas/'+i+'.jpg) center/cover,'+k+';background-blend-mode:screen;height:120px"></div><div style="padding:8px;font-weight:700">'+n+'</div></a>'}).join("")+'</div>';
  var s=d.createElement("div");s.id="cv-est";s.innerHTML=h;box.insertBefore(s,box.firstChild);
}
var o=window.buildEstampas;if(o){window.buildEstampas=function(){o.apply(this,arguments);setTimeout(extra,0)}}
setTimeout(function(){if($("result")&&!$("result").hidden)extra()},300);
})();

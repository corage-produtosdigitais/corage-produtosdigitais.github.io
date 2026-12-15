/* Botões de voltar e avançar. No site da CorAge aparecem sempre;
   nos outros apps, só para quem chegou lá pelo site. */
(function(){
  if(window.top!==window)return;
  var site=location.pathname==="/"||location.pathname==="/index.html";
  var veio=false;
  try{if(site)sessionStorage.setItem("cg_nav","1");else veio=sessionStorage.getItem("cg_nav")==="1";}catch(e){}
  if(!site&&!veio)return;
  /* links do próprio domínio abrem na mesma janela, para o voltar funcionar */
  document.addEventListener("click",function(e){
    var a=e.target.closest&&e.target.closest('a[target="_blank"]');
    if(a&&a.origin===location.origin&&!a.hasAttribute("download"))a.target="_self";
  },true);
  var st=document.createElement("style");
  st.textContent="#cgnav{position:fixed;left:12px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9000;display:flex;gap:8px}#cgnav button{width:46px;height:46px;border-radius:50%;border:1.5px solid #6e2539;background:rgba(251,248,243,.94);color:#6e2539;display:flex;align-items:center;justify-content:center;padding:0;margin:0;box-shadow:0 4px 14px rgba(0,0,0,.18);cursor:pointer}#cgnav svg{width:22px;height:22px}#cgnav button:active{transform:scale(.92)}@media print{#cgnav{display:none}}";
  document.head.appendChild(st);
  var d=document.createElement("div");d.id="cgnav";
  function bt(rot,caminho,fn){var b=document.createElement("button");b.type="button";b.setAttribute("aria-label",rot);
    b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="'+caminho+'"/></svg>';
    b.onclick=fn;d.appendChild(b);}
  bt("Voltar","M15 5l-7 7 7 7",function(){
    if(site){history.back();return;}
    if(history.length>1)history.back();else location.href="/";
  });
  bt("Avançar","M9 5l7 7-7 7",function(){history.forward();});
  document.body.appendChild(d);
  /* fica logo acima do menu de baixo, quando a tela tem um */
  function acima(){
    var sobe=14,h=window.innerHeight,w=window.innerWidth;
    [8,30,60].forEach(function(k){
      var el=document.elementFromPoint(w/2,h-k);
      while(el&&el!==document.body&&el!==document.documentElement){
        var p=getComputedStyle(el).position,r=el.getBoundingClientRect();
        if((p==="fixed"||p==="sticky")&&r.width>w*.6&&r.height<160){sobe=Math.max(sobe,h-r.top+8);break;}
        el=el.parentElement;
      }
    });
    d.style.bottom=sobe+"px";
  }
  acima();setInterval(acima,700);window.addEventListener("resize",acima);
})();

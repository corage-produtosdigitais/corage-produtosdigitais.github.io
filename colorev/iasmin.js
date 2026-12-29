(function(){
var WA="https://wa.me/5511981004617?text=";
function wa(t){return WA+encodeURIComponent(t)}
var CSS='#iasmin{position:fixed;right:10px;top:10px;z-index:99999;font:16px/1.45 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#3E2A20}'
+'#iasmin .fab{width:64px;height:64px;border:0;border-radius:50%;padding:0;cursor:pointer;background:linear-gradient(145deg,#fff,#EBDDD0);box-shadow:0 8px 22px rgba(62,42,32,.3);position:relative;transition:transform .15s}'
+'#iasmin .fab:active{transform:scale(.93)}#iasmin .fab svg{width:100%;height:100%;animation:iaFlut 3.2s ease-in-out infinite}'
+'#iasmin .tag{position:absolute;right:70px;top:14px;background:#fff;border-radius:14px 14px 4px 14px;padding:8px 12px;box-shadow:0 6px 16px rgba(62,42,32,.2);font-weight:600;font-size:14.5px;white-space:nowrap;animation:iaFlut 3.2s ease-in-out infinite}'
+'@keyframes iaCor{to{filter:hue-rotate(360deg)}}@keyframes iaFlut{50%{transform:translateY(-4px)}}'
+'#iasmin .box{display:none;position:fixed;right:10px;left:10px;top:10px;max-width:420px;margin-left:auto;height:min(78vh,620px);background:#FFFBF5;border-radius:22px;box-shadow:0 14px 40px rgba(62,42,32,.4);overflow:hidden;flex-direction:column}'
+'#iasmin.open .box{display:flex}#iasmin.open .fab,#iasmin.open .tag{display:none}'
+'#iasmin header{display:flex;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#7A2E3B,#B5654A);color:#fff}'
+'#iasmin header svg{width:46px;height:46px;background:#fff3;border-radius:50%;}#iasmin header b{display:block;font-size:17px}#iasmin header small{opacity:.9}'
+'#iasmin header button{margin-left:auto;background:#fff3;border:0;color:#fff;width:36px;height:36px;border-radius:50%;font-size:20px;cursor:pointer}'
+'#iasmin .msgs{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:8px}'
+'#iasmin .m{max-width:88%;padding:10px 13px;border-radius:16px;white-space:pre-wrap}#iasmin .b{background:#fff;border:1px solid #E4D5C0;border-bottom-left-radius:4px;align-self:flex-start}#iasmin .u{background:#7A2E3B;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}'
+'#iasmin .ch{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start}#iasmin .ch button,#iasmin .cta a{font:600 14.5px inherit;font-family:inherit;border-radius:999px;padding:9px 13px;cursor:pointer;text-decoration:none;transition:transform .12s}'
+'#iasmin .ch button{background:#fff;border:1.5px solid #7A2E3B;color:#7A2E3B}#iasmin .ch button:active,#iasmin .cta a:active{transform:scale(.95)}'
+'#iasmin .cta{display:flex;flex-direction:column;gap:6px;align-self:stretch}#iasmin .cta a{text-align:center;background:#7A2E3B;color:#fff;border:0}#iasmin .cta a.s{background:#EFE5D6;color:#5E2230;border:1.5px solid #7A2E3B}'
+'#iasmin form{display:flex;gap:8px;padding:10px;border-top:1px solid #E4D5C0;background:#fff}#iasmin input{flex:1;min-width:0;font:inherit;padding:11px 14px;border-radius:999px;border:1.5px solid #E4D5C0}#iasmin form button{border:0;border-radius:999px;background:#7A2E3B;color:#fff;font-weight:700;padding:0 18px;cursor:pointer}'
+'@media(prefers-reduced-motion:reduce){#iasmin *{animation:none!important}}';
var BOT='<svg xmlns="http://www.w3.org/2000/svg"  viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="iab" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4A1C2B"/><stop offset=".55" stop-color="#1D1424"/><stop offset="1" stop-color="#4A1C2B"/></linearGradient><radialGradient id="iah" cx=".36" cy=".26" r=".85"><stop offset="0" stop-color="#FBE3E8"/><stop offset=".6" stop-color="#EBAFBF"/><stop offset="1" stop-color="#C9778D"/></radialGradient><linearGradient id="iav" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7FE3E0"/><stop offset=".28" stop-color="#2F6F8F"/><stop offset=".55" stop-color="#2A1B45"/><stop offset=".8" stop-color="#8A2F63"/><stop offset="1" stop-color="#F0A37C"/></linearGradient><clipPath id="iao"><circle cx="100" cy="100" r="98"/></clipPath></defs><circle cx="100" cy="100" r="98" fill="url(#iab)"/><g clip-path="url(#iao)"><path d="M48 204c3-36 26-46 52-46s49 10 52 46z" fill="#8E2F4A"/><path d="M78 170l7 16M122 170l-7 16" stroke="#FBE3E8" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="98" r="66" fill="url(#iah)"/><circle cx="100" cy="100" r="51" fill="#8E2F4A"/><circle cx="100" cy="100" r="42" fill="url(#iav)"/><path d="M70 86q8-19 28-23" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" opacity=".75"/><path d="M76 102q9-12 18 0M106 102q9-12 18 0" stroke="#EFFFFE" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M91 116q9 8 18 0" stroke="#EFFFFE" stroke-width="4" fill="none" stroke-linecap="round"/></g><circle cx="100" cy="100" r="96" fill="none" stroke="#E8C98A" stroke-width="3"/></svg>';
var CTA_AG=['Quero agendar a minha coloração',"Oi, Eve! A Iasmin me indicou. Quero agendar a minha coloração pessoal."];
function ctas(extra){var h='<div class="cta"><a href="'+wa(CTA_AG[1])+'" target="_blank" rel="noopener">Agendar com a Eve no WhatsApp</a>'+(extra||'<a class="s" href="curso.html">Ver a Experiência Colorev</a>')+'</div>';return h}
var K=[
[/(prepar|sem make|levar|o que usar na)/,"Vá sem make, sem base e sem autobronzeador, com roupa confortável e sem gola alta. Se tiver tinta no cabelo, avise a Eve. Luz natural ajuda bastante."],
[/(dura[çc]|demora|quanto tempo|horas)/,"Em geral a análise leva de 1h30 a 2 horas. A Eve combina com você a duração do seu atendimento."],
[/(filtro|intelig|tiktok|funciona mesmo|confi[aá]vel|precis)/,"Apps e filtros ajudam a brincar, mas não substituem a análise: o que importa é como a cor reflete no seu rosto, e a tela mostra isso mal. O teste grátis é um primeiro passo, e a Eve confirma ao vivo."],
[/(muda|mudar|envelhec|grisalh|bronze)/,"A base costuma ficar. O que muda é o cabelo e a pele (sol, idade), e a Eve ajusta a sua análise se algo mudar muito."],
[/(trocar|guarda-roupa|jogar fora|fora da (minha )?cartela|preto|branco)/,"Não precisa trocar tudo. Comece pelas cores perto do rosto e deixe as de fora para calça, sapato e bolsa. Cada cartela tem versões de preto e branco."],
[/(oi|ola|olá|bom dia|boa tarde|boa noite|^e ai|tudo bem)/,"Oi! Que bom ter você aqui 🤎 Eu sou a Iasmin, assistente virtual de coloração pessoal da Eve. Posso te ajudar com cartela, make, cabelo, roupas e acessórios."],
[/(pre[cç]o|valor|quanto|custa|pagar|parcel)/,"A Experiência Colorev inclui a sua coloração pessoal com a Eve, o acesso ao app e o curso de cores.\n\nOn-line: R$ 397 (depois R$ 697)\nPresencial: R$ 697 (depois R$ 897)\n\nO preço de lançamento vale para as 5 primeiras vagas."],
[/(agend|marcar|hor[aá]rio|vaga|reserv|quando)/,"Para agendar é só chamar a Eve no WhatsApp. Ela combina data e horário com você, em até 60 dias depois da compra. Hoje ainda temos vagas no preço de lançamento."],
[/(presencial|on-?line|a dist|remot|como funciona|como [eé] a colora)/,"Na coloração pessoal a Eve observa o seu contraste e testa cores perto do seu rosto. Pode ser presencial ou on-line, por vídeo. No fim você sai com a sua cartela e sabe o que usar."],
[/(curso|aula|aprender|v[ií]deo)/,"O curso de cores ensina o que é coloração pessoal, contraste, como entender a sua cartela, make, esmalte, cabelo, roupas, estampas e acessórios. Ele vem junto com a coloração na Experiência Colorev."],
[/(c[oó]digo|acesso|senha|entrar|app)/,"O app tem uma parte aberta (o teste grátis) e outra com código, que a Eve envia para quem faz a Experiência Colorev. Quer o seu? É só agendar."],
[/(teste|descobr|minha cartela|qual.*(cor|cartela)|n[aã]o sei)/,"Dá para começar pelo teste grátis do app: você manda uma foto, vê o contraste e responde algumas perguntas. Ele ajuda, mas não substitui a análise da Eve, que confirma a sua cartela ao vivo.",'<a class="s" href="metodo-colorev.html">Fazer o teste grátis</a>'],
[/(contraste)/,"Contraste é a diferença entre a luz e a sombra do seu rosto: pele, cabelo e olhos. Quem tem contraste alto fica bem com combinações marcadas. Quem tem baixo, com tons mais próximos. Na coloração a Eve mede o seu de verdade."],
[/(cabelo|tintura|tinta|loir|morena|mecha|n[uú]mero)/,"Na aba Cabelo você vê tons de tintura com número e a tabela de alturas. Mas tudo depende da estrutura e do estado do seu fio, então procure sempre um cabeleireiro visagista. Com a sua cartela definida, ele acerta muito mais."],
[/(make|maquiag|batom|blush|sombra|esmalte|unha)/,"Batom, blush, sombra e esmalte ficam na aba Make, em cores da sua cartela. A escolha final do produto e do tom é com a sua maquiadora ou consultora. Quer saber o seu tom ideal? A coloração mostra."],
[/(roupa|estampa|lenço|lenco|acess|bolsa|sapato|brinco|colar|[oó]culos|joia)/,"Perto do rosto vale mais: brincos, colares, lenços e óculos. Bolsas e sapatos podem ter outra cor. Veja as abas Acessórios e Estampas do app. Com a cartela certa, tudo combina com muito menos esforço."],
[/(eve|quem|forma|certific|experi|gradua)/,"A Eve tem mais de 8 anos de experiência em consultoria de imagem. É formada pelo Studio Immagine, tem formação internacional em psicologia da autoimagem, psicanálise e arteterapia, e base em marketing e personal branding. Eu sou a assistente virtual dela: tiro dúvidas e levo você até ela."],
[/(obrigad|valeu|legal|gostei|amei)/,"Que bom! 🤎 Se quiser dar o próximo passo, a Eve te espera."]
];
var FALL="Boa pergunta! Eu ajudo com cartela, contraste, make, cabelo, roupas, acessórios, preços e agendamento. Para algo mais pessoal, a Eve responde direto pelo WhatsApp.";
var CH=["Como funciona a coloração?","Quanto custa?","Quero agendar","Como descobrir minha cartela?","O que tem no curso?"];
function init(){
 if(document.getElementById("iasmin"))return;
 var st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
 var d=document.createElement("div");d.id="iasmin";
 d.innerHTML='<span class="tag">Posso ajudar? 🤎</span><button class="fab" aria-label="Falar com a Iasmin, assistente virtual">'+BOT+'</button><div class="box" role="dialog" aria-label="Iasmin, assistente virtual"><header>'+BOT.replace(/id="iaM"/g,'id="iaM2"').replace(/id="iaV"/g,'id="iaV2"').replace(/#iaM\)/g,'#iaM2)').replace(/#iaV\)/g,'#iaV2)')+'<div><b>Iasmin</b><small>Assistente virtual de coloração pessoal</small></div><button aria-label="Fechar">×</button></header><div class="msgs"></div><form><input aria-label="Escreva a sua pergunta" placeholder="Escreva a sua pergunta" autocomplete="off"><button>Enviar</button></form></div>';
 document.body.appendChild(d);
 var box=d.querySelector(".msgs"),inp=d.querySelector("input"),started=false;
 function add(c,h,isHtml){var m=document.createElement("div");m.className="m "+c;if(isHtml)m.innerHTML=h;else m.textContent=h;box.appendChild(m);box.scrollTop=box.scrollHeight;return m}
 function chips(){var w=document.createElement("div");w.className="ch";CH.forEach(function(t){var b=document.createElement("button");b.type="button";b.textContent=t;b.onclick=function(){ask(t)};w.appendChild(b)});box.appendChild(w);box.scrollTop=box.scrollHeight}
 function answer(q){var t=q.toLowerCase();for(var i=0;i<K.length;i++){if(K[i][0].test(t))return K[i]}return [0,FALL]}
 function ask(q){add("u",q);var w=add("b","…");setTimeout(function(){w.remove();var a=answer(q);add("b",a[1]);var c=document.createElement("div");c.innerHTML=ctas(a[2]);box.appendChild(c.firstChild);box.scrollTop=box.scrollHeight;chips()},450)}
 function open(){d.classList.add("open");if(!started){started=true;add("b","Oi! Eu sou a Iasmin 🤎 assistente virtual de coloração pessoal da Eve. Posso tirar dúvidas sobre cores, cabelo, make e roupas, e te ajudo a agendar a sua coloração. Como posso ajudar?");chips()}}
 d.querySelector(".fab").onclick=open;d.querySelector(".tag").onclick=open;
 d.querySelector("header button").onclick=function(){d.classList.remove("open")};
 d.querySelector("form").onsubmit=function(e){e.preventDefault();var v=inp.value.trim();if(!v)return;inp.value="";ask(v)};
}
if(document.body)init();else document.addEventListener("DOMContentLoaded",init);
})();

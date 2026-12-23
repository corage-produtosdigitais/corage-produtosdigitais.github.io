// Yasmin, assistente virtual da Doce Luz: respostas prontas, sem internet
(function(){
var W="https://wa.me/5511958645220";
var P=[
{q:"Como faço um pedido?",a:"Escolha o que você quer no formulário “Encomendar”, preencha a data e envie pelo WhatsApp. A confirmação é feita pela Doce Luz por lá."},
{q:"Com quanto tempo de antecedência preciso pedir?",a:"Os pedidos precisam ser feitos com pelo menos 48 horas de antecedência."},
{q:"Como funciona o sinal?",a:"Para confirmar o pedido, é pago um sinal de 50%. O restante você combina com a Doce Luz."},
{q:"Quais as formas de pagamento?",a:"Pix, dinheiro ou cartão (com taxa)."},
{q:"Quanto custam os bolos?",a:"O bolo é cobrado por kg. Sabores como ninho, brigadeiro e doce de leite custam R$ 80 o kg; com morango ou Nutella, a partir de R$ 90. Veja a lista completa em “Sabores de bolo”."},
{q:"Quanto custam os docinhos?",a:"Cento tradicional R$ 140, cento gourmet R$ 180 e cento personalizado R$ 190. Cupcake R$ 7,50 e pirulito R$ 7,00. Caixa com 25 doces R$ 45."},
{q:"Quanto custa a Festa na Caixa?",a:"R$ 219,99. Vem bolo de 1 kg personalizado, docinhos variados, cupcakes, pirulitos e decoração temática."},
{q:"Os topos têm preço?",a:"Topo simples R$ 20 e topo 3D R$ 30."},
{q:"Vocês fazem tema diferente?",a:"Sim! Se o tema não estiver no site, escolha “Pedido personalizado” no formulário e explique pelo WhatsApp."},
{q:"Onde fica a Doce Luz e fazem entrega?",a:"A Doce Luz fica em Campo Limpo e trabalha com envio local. Para saber se chega até você e o valor, fale pelo WhatsApp."},
{q:"Quantas vagas têm por semana?",a:"As vagas são limitadas. Para saber se ainda há data disponível, fale pelo WhatsApp."},
{q:"Como encontro o catálogo?",a:"O catálogo está no próprio site, em cada seção. Para receber a versão para imprimir, peça pelo WhatsApp."}
];
var css=".yas{position:fixed;right:14px;bottom:70px;z-index:45;border:0;border-radius:99px;background:linear-gradient(100deg,#6b3226,#a9606c);color:#fff;padding:12px 18px;font:600 14px Poppins,system-ui,sans-serif;box-shadow:0 10px 24px rgba(63,26,20,.3);cursor:pointer}.yasp{position:fixed;right:10px;left:10px;bottom:10px;z-index:46;max-width:420px;margin:0 auto;max-height:78vh;overflow:auto;background:#fff;border:1.5px solid #c9a24a;border-radius:20px;padding:16px;box-shadow:0 18px 40px rgba(63,26,20,.35);font:15px Poppins,system-ui,sans-serif;color:#2a120d}.yasp[hidden]{display:none}.yasp h3{font:italic 500 20px 'Playfair Display',Georgia,serif;margin:0 0 2px;color:#3f1a14}.yasp .s{font-size:13px;color:#4a1f18;margin:0 0 10px}.yasp .x{float:right;border:0;background:none;font-size:24px;color:#3f1a14;cursor:pointer}.yasp .q{display:block;width:100%;text-align:left;border:1px solid #e3c98a;background:#fdf8f6;color:#3f1a14;border-radius:12px;padding:11px 12px;margin:6px 0;font:14px Poppins,system-ui,sans-serif;cursor:pointer}.yasp .r{background:#f8e7e9;border-radius:14px;padding:12px;margin:8px 0;line-height:1.5;font-size:14px}.yasp .w{display:inline-block;margin-top:8px;background:#4a1f18;color:#fff;text-decoration:none;border-radius:99px;padding:10px 16px;font-weight:600;font-size:13px}";
var st=document.createElement("style");st.textContent=css+".yasTop{position:absolute;left:50%;top:-34px;transform:translateX(-50%);width:76px;height:76px;z-index:3;cursor:pointer;filter:drop-shadow(0 6px 10px rgba(63,26,20,.3));animation:yb 3.6s ease-in-out infinite}@keyframes yb{50%{transform:translateX(-50%) translateY(-4px)}}";document.head.appendChild(st);
var hd=document.querySelector('header');if(hd){hd.style.position='relative';var t=document.createElement('img');t.src='yasmin-avatar.svg';t.alt='Yasmin, assistente virtual';t.className='yasTop';t.style.cssText='position:absolute;right:-16px;top:-14px;width:58px;height:58px;z-index:5;cursor:pointer;filter:drop-shadow(0 3px 6px rgba(63,26,20,.25))';var ap=hd.querySelector('.logoWrap')||hd;ap.appendChild(t);t.onclick=function(){p.hidden=false;b.hidden=true}}
var b=document.createElement("button");b.type="button";b.className="yas";b.innerHTML='<img src="yasmin-avatar.svg" alt="" style="width:30px;height:30px;vertical-align:middle;margin-right:6px">Fale com a Yasmin';
var p=document.createElement("div");p.className="yasp";p.hidden=true;p.setAttribute("role","dialog");p.setAttribute("aria-label","Yasmin, assistente virtual da Doce Luz");
var x=document.createElement("button");x.type="button";x.className="x";x.textContent="×";x.setAttribute("aria-label","Fechar");
var h=document.createElement("h3");h.innerHTML='<img src="yasmin-avatar.svg" alt="" style="width:34px;height:34px;vertical-align:middle;margin-right:6px">Oi, eu sou a Yasmin!';
var s=document.createElement("p");s.className="s";s.textContent="Assistente virtual da Doce Luz. Escolha uma dúvida:";
var area=document.createElement("div");
function resp(item){area.textContent="";var r=document.createElement("div");r.className="r";r.textContent=item.a;var w=document.createElement("a");w.className="w";w.href=W;w.target="_blank";w.rel="noopener";w.textContent="Falar com a Doce Luz";var v=document.createElement("button");v.type="button";v.className="q";v.textContent="← Outras dúvidas";v.onclick=lista;area.append(r,w,v)}
function lista(){area.textContent="";P.forEach(function(i){var q=document.createElement("button");q.type="button";q.className="q";q.textContent=i.q;q.onclick=function(){resp(i)};area.appendChild(q)});var o=document.createElement("a");o.className="w";o.href=W;o.target="_blank";o.rel="noopener";o.textContent="Outra pergunta? Chame no WhatsApp";area.appendChild(o)}
p.append(x,h,s,area);lista();document.body.append(b,p);
b.onclick=function(){p.hidden=false;b.hidden=true};x.onclick=function(){p.hidden=true;b.hidden=false};
})();

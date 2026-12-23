// tema do ano: muda sozinho pela data do aparelho
(function(){
function dia(y,m,d){return new Date(y,m-1,d)}
function pascoa(y){var a=y%19,b=y/100|0,c=y%100,d=b/4|0,e=b%4,f=(b+8)/25|0,g=(b-f+1)/3|0,h=(19*a+b-d-g+15)%30,i=c/4|0,k=c%4,l=(32+2*e+2*i-h-k)%7,m=(a+11*h+22*l)/451|0,n=h+l-7*m+114;return dia(y,n/31|0,n%31+1)}
function domingo2(y,m){var w=dia(y,m,1).getDay();return dia(y,m,(w?15-w:8))}
var T={
natal:["Natal na Doceluz","Adoce as suas festas","gorro"],
ano:["Feliz Ano Novo","Brinde com doces","🥂"],
verao:["Festinhas de verão","Praia, sol e docinhos","🌴"],
carnaval:["É Carnaval","Docinhos para a sua folia","🎭"],
mulher:["Mês da Mulher","Presenteie com doçura","🌷"],
pascoa:["Páscoa Doceluz","Encomende os seus doces","🐰"],
maes:["Dia das Mães","Um carinho em forma de bolo","💐"],
namorados:["Dia dos Namorados","Surpreenda quem você ama","❤️"],
junina:["Arraiá da Doceluz","Doces para a sua festa junina","🌽"],
ferias:["Férias doces","Festinhas em casa","🎈"],
pais:["Dia dos Pais","Um doce presente","🎁"],
primavera:["Primavera Doceluz","Festas floridas","🌸"],
criancas:["Mês das Crianças","Festa colorida e gostosa","🍭"],
bruxinhas:["Doces ou travessuras","Docinhos de Halloween","🎃"],
fimdeano:["Já pensou no Natal?","Reserve a sua data","✨"]};
function qual(h){var y=h.getFullYear(),m=h.getMonth()+1,d=h.getDate(),p=pascoa(y),cinzas=new Date(p);cinzas.setDate(cinzas.getDate()-46);
if(m===12)return d<=25?"natal":"ano";if(m===1)return "verao";
if(h<=cinzas)return "carnaval";if(h<dia(y,3,9))return "mulher";if(h<=p)return "pascoa";
if(h<=domingo2(y,5))return "maes";if(h<=dia(y,6,12))return "namorados";if(m===6)return "junina";if(m===7)return "ferias";
if(h<=domingo2(y,8))return "pais";if(m<=9)return "primavera";if(m===10)return d<=12?"criancas":"bruxinhas";return "fimdeano"}
window.temaDoceluz=qual;
var q=(location.hash.match(/tema-(\w+)/)||[])[1],id=T[q]?q:qual(new Date(new Date().setHours(0,0,0,0))),t=T[id],hd=document.querySelector("header"),lg=hd.querySelector("img");
var st=document.createElement("style");
st.textContent="html body header{overflow:hidden;background:radial-gradient(80% 42% at 50% 14%,rgba(255,255,255,.75),rgba(255,255,255,0) 70%),linear-gradient(180deg,#d9929d 0%,#e9b4bc 45%,#fbe7e9 100%)!important}header h1{color:#5a2820}header p{color:#3f1d17}.selo{display:inline-block;padding:6px 16px;border-radius:99px;border:1px solid #6b3226;background:rgba(255,255,255,.75);color:#6b3226;font-weight:600;font-size:14px}.moldura{position:relative;display:inline-block;margin-top:14px}.moldura>img{display:block;box-shadow:0 0 28px rgba(255,255,255,.9)}.enfeite{position:absolute;pointer-events:none}header .btn.baixa{border:1.5px solid #fff}";
document.head.appendChild(st);
var mo=document.createElement("div");mo.className="moldura";lg.before(mo);mo.appendChild(lg);
var e=document.createElement("span");e.className="enfeite";e.setAttribute("aria-hidden","true");
if(t[2]==="gorro"){mo.style.marginTop="52px";e.style.cssText="left:0;top:-50%;width:100%;height:100%;filter:drop-shadow(0 3px 4px rgba(90,20,30,.35))";e.innerHTML='<svg viewBox="0 -50 100 100" width="100%" height="100%" style="overflow:visible"><path d="M24 7C27-22 45-40 64-36C79-32 87-18 89-1C83-12 77-16 71-15C75-8 77 0 77 7Q50-9 24 7Z" fill="#c8102e"/><path d="M71-15C65-22 57-24 50-22C60-27 74-27 83-12C79-15 75-16 71-15Z" fill="#9c0b22"/><path d="M21 11Q50-10 79 11" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="89" cy="2" r="7.500" fill="#fff"/></svg>'}
else{e.style.cssText="right:-8px;bottom:-4px;font-size:44px;filter:drop-shadow(0 3px 6px rgba(0,0,0,.35))";e.textContent=t[2]}
mo.appendChild(e);
var s=document.createElement("div");s.innerHTML='<span class="selo"></span>';s.firstChild.textContent=t[0]+" · "+t[1];s.style.margin="14px 0 6px";mo.after(s);
})();

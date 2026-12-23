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
st.textContent="html body header{overflow:hidden;background:radial-gradient(70% 34% at 50% 16%,rgba(255,255,255,.55),rgba(255,255,255,0) 70%),linear-gradient(180deg,#b87884 0%,#dcaaae 46%,#f8ebe8 100%)!important;padding-bottom:36px}header::before{content:\"\";position:absolute;inset:12px;border:1px solid rgba(255,255,255,.7);border-radius:180px 180px 18px 18px;pointer-events:none}html body header h1{font-family:'Playfair Display',Georgia,serif;font-style:italic;font-weight:500;font-size:29px;line-height:1.3;color:#3f1a14}header p{color:#3f1a14;font-size:14px}.selo{display:inline-block;font-size:11px;font-weight:500;letter-spacing:.2em;text-transform:uppercase;color:#3f1a14;padding:8px 2px;border-top:1px solid rgba(63,26,20,.45);border-bottom:1px solid rgba(63,26,20,.45);max-width:80%;line-height:1.8}.moldura{position:relative;display:inline-block;margin-top:22px}html body header .moldura>img{display:block;width:128px;height:128px;box-shadow:0 0 0 1px #fff,0 0 0 7px rgba(255,255,255,.3),0 14px 34px rgba(90,30,40,.3)}.enfeite{position:absolute;pointer-events:none}html body header>.btn:not(.baixa){background:#4a1f18;color:#fff;font-size:12px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;box-shadow:0 10px 24px rgba(74,31,24,.25)}html body header .soc a{background:rgba(255,255,255,.55);border:1px solid rgba(74,31,24,.45);font-size:13px;font-weight:500;padding:9px 18px}html body header .btn.baixa{background:none;animation:none;box-shadow:none;border:0;border-radius:0;color:#3f1a14;font-size:13px;font-weight:500;text-decoration:underline;text-underline-offset:5px;min-height:44px;padding:10px}";
document.head.appendChild(st);
var mo=document.createElement("div");mo.className="moldura";lg.before(mo);mo.appendChild(lg);
var e=document.createElement("span");e.className="enfeite";e.setAttribute("aria-hidden","true");
if(t[2]==="gorro"){mo.style.marginTop="56px";e.style.cssText="left:13%;top:-37%;width:74%;height:74%;filter:drop-shadow(0 3px 4px rgba(90,20,30,.35))";e.innerHTML='<svg viewBox="0 -50 100 100" width="100%" height="100%" style="overflow:visible"><path d="M24 7C27-22 45-40 64-36C79-32 87-18 89-1C83-12 77-16 71-15C75-8 77 0 77 7Q50-9 24 7Z" fill="#8e1c30"/><path d="M71-15C65-22 57-24 50-22C60-27 74-27 83-12C79-15 75-16 71-15Z" fill="#6d1022"/><path d="M21 11Q50-10 79 11" fill="none" stroke="#fbf5ef" stroke-width="12" stroke-linecap="round"/><circle cx="89" cy="2" r="7" fill="#fbf5ef"/></svg>'}
mo.appendChild(e);
var s=document.createElement("div");s.innerHTML='<span class="selo"></span>';s.firstChild.textContent=t[0];s.style.margin="14px 0 6px";mo.after(s);
})();

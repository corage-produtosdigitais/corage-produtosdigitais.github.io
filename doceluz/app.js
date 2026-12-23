(function(){
function ler(){try{return JSON.parse(localStorage.getItem("dl-reservas"))||[]}catch(e){return []}}
function grava(v){try{localStorage.setItem("dl-reservas",JSON.stringify(v))}catch(e){}}
var lista=ler(),ul=document.getElementById("dl"),vazio=document.getElementById("vazio");
function quando(d){if(!d)return "data a combinar";var p=d.split("-"),h=new Date();h.setHours(0,0,0,0);var n=Math.round((new Date(p[0],p[1]-1,+p[2])-h)/864e5),t=p[2]+"/"+p[1];return t+(n<0?" · já passou":n===0?" · é hoje! 🎉":n===1?" · é amanhã":" · faltam "+n+" dias")}
function pinta(){ul.textContent="";vazio.hidden=lista.length>0;lista.slice().sort(function(a,b){return (a.d||"9").localeCompare(b.d||"9")}).forEach(function(i){
var li=document.createElement("li"),s=document.createElement("span"),a=document.createElement("a"),x=document.createElement("button"),br=document.createElement("br");
s.append(i.o+(i.t?" · "+i.t:""),br,quando(i.d));
a.textContent="Falar";a.target="_blank";a.rel="noopener";a.href="https://wa.me/5511958645220?text="+encodeURIComponent("Oi, Doceluz! É sobre a minha reserva: "+i.o+(i.t?", tema "+i.t:"")+(i.d?", dia "+i.d.split("-").reverse().join("/"):"")+".");
x.textContent="×";x.type="button";x.setAttribute("aria-label","Tirar da lista");x.onclick=function(){if(!confirm("Tirar da sua lista? Para cancelar o pedido, fale com a Doceluz."))return;lista.splice(lista.indexOf(i),1);grava(lista);pinta()};
li.append(s,a,x);ul.appendChild(li)})}
document.getElementById("f").addEventListener("submit",function(){var x=this.elements;if(x.d.value&&x.d.value<x.d.min){alert("Pedidos precisam de pelo menos 48 horas de antecedência.");return}lista.push({o:x.o.value,t:x.t.value.trim(),d:x.d.value});grava(lista);pinta();calendario()});
function calendario(){var c=document.getElementById("cal");if(!c)return;var h=new Date();h.setHours(0,0,0,0);var ano=h.getFullYear(),mes=h.getMonth();var nomes=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];
var marc={};lista.forEach(function(i){if(i.d)marc[i.d]=1});
var g=document.createElement("div");g.className="g";["D","S","T","Q","Q","S","S"].forEach(function(x){var b=document.createElement("b");b.textContent=x;g.appendChild(b)});
var p=new Date(ano,mes,1).getDay(),n=new Date(ano,mes+1,0).getDate();for(var k=0;k<p;k++)g.appendChild(document.createElement("span"));
for(var d=1;d<=n;d++){var ds=ano+"-"+String(mes+1).padStart(2,"0")+"-"+String(d).padStart(2,"0"),e=document.createElement("span"),dt=new Date(ano,mes,d);e.className="d";e.textContent=d;if(dt<h)e.classList.add("x");if(marc[ds])e.classList.add("r");if(dt.getTime()===h.getTime())e.classList.add("h");g.appendChild(e)}
c.textContent="";var t=document.createElement("h3");t.textContent=nomes[mes]+" de "+ano;c.append(t,g)}
var fd=document.getElementById("f");if(fd&&fd.elements.d){var m=new Date();m.setDate(m.getDate()+2);fd.elements.d.min=m.toISOString().slice(0,10)}
pinta();calendario();
var ev,bt=document.getElementById("inst"),sec=document.getElementById("app");
if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)sec.hidden=true;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e});
bt.onclick=function(){if(ev){ev.prompt();ev=null}else document.getElementById("como").hidden=false};
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(function(){});
})();

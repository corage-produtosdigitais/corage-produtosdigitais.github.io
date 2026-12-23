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
document.getElementById("f").addEventListener("submit",function(){var x=this.elements;lista.push({o:x.o.value,t:x.t.value.trim(),d:x.d.value});grava(lista);pinta()});
pinta();
var ev,bt=document.getElementById("inst"),sec=document.getElementById("app");
if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)sec.hidden=true;
addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e});
bt.onclick=function(){if(ev){ev.prompt();ev=null}else document.getElementById("como").hidden=false};
if("serviceWorker" in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(function(){});
})();

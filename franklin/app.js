(function () {
  var wa = document.body.getAttribute("data-wa");
  var form = document.getElementById("lead");
  var msg = document.getElementById("msg");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.replace(/[^\p{L}\s'-]/gu, "").trim();
    var tel = form.tel.value.replace(/\D/g, "");
    if (nome.length < 2) { msg.textContent = "Digite seu nome."; return; }
    if (tel.length < 10 || tel.length > 11) { msg.textContent = "Digite o WhatsApp com DDD."; return; }
    if (!document.getElementById("lgpd").checked) { msg.textContent = "Marque a autorização para continuar."; return; }
    var texto = "Olá, Franklin! Sou " + nome + " (" + tel + "). Quero saber mais sobre a conta Personnalité. Melhor horário: " + form.hora.value + ".";
    window.location.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent(texto);
    msg.textContent = "Abrindo o WhatsApp…";
    form.reset();
  });

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();

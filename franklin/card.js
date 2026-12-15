(function () {
  var btn = document.getElementById("share");
  var msg = document.getElementById("msg");
  btn.addEventListener("click", function () {
    var data = { title: "Franklin Carneiro | Banker Personnalité", text: "Cartão digital do Franklin Carneiro", url: location.href };
    if (navigator.share) {
      navigator.share(data).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(location.href).then(function () { msg.textContent = "Link copiado."; });
    } else {
      msg.textContent = "Copie o endereço na barra do navegador.";
    }
  });
})();

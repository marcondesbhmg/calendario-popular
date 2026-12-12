// Calendário Popular — interações leves (sem dependências)
// Seletor de final de NIS / benefício: destaca a linha da tabela e mostra a resposta.
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("[data-seletor]").forEach(function (grupo) {
    var alvoId = grupo.getAttribute("data-seletor");
    var saida = document.querySelector("[data-saida='" + alvoId + "']");
    grupo.querySelectorAll("button[data-final]").forEach(function (botao) {
      botao.addEventListener("click", function () {
        grupo.querySelectorAll("button").forEach(function (b) { b.classList.remove("ativo"); });
        botao.classList.add("ativo");
        var final = botao.getAttribute("data-final");
        document.querySelectorAll("[data-tabela='" + alvoId + "'] tr[data-finais]").forEach(function (linha) {
          var finais = linha.getAttribute("data-finais").split(",");
          linha.classList.toggle("destaque", finais.indexOf(final) !== -1);
        });
        if (saida) {
          saida.innerHTML = "Final <strong>" + final + "</strong>: pagamento em <strong>" +
            botao.getAttribute("data-data") + "</strong>.";
          saida.hidden = false;
        }
      });
    });
  });

  // Alternância de faixa do INSS (até 1 salário mínimo / acima)
  document.querySelectorAll("[data-faixa-btn]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      var faixa = botao.getAttribute("data-faixa-btn");
      document.querySelectorAll("[data-faixa-btn]").forEach(function (b) {
        b.classList.toggle("ativo", b === botao);
      });
      document.querySelectorAll("[data-faixa]").forEach(function (bloco) {
        bloco.hidden = bloco.getAttribute("data-faixa") !== faixa;
      });
    });
  });
});

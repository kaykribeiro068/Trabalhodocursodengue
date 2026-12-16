// pega os cards e o aviso
var cardsCombate = document.querySelectorAll(".combate-card");
var avisoCombate = document.getElementById("combate-aviso");

// total de ações
var totalAcoes = cardsCombate.length;

// clique em cada card
for (var i = 0; i < cardsCombate.length; i++) {
    cardsCombate[i].addEventListener("click", marcarAcao);
}

// marca ou desmarca
function marcarAcao() {
    if (this.getAttribute("aria-pressed") == "true") {
        this.setAttribute("aria-pressed", "false");
    } else {
        this.setAttribute("aria-pressed", "true");
    }
    mostrarAvisoCombate();
}

// mensagem do aviso
function mostrarAvisoCombate() {
    var marcadas = document.querySelectorAll(".combate-card[aria-pressed='true']").length;

    avisoCombate.className = "combate-aviso";

    if (marcadas == 0) {
        avisoCombate.textContent = "Nenhuma ação marcada ainda.";
    } else if (marcadas == totalAcoes) {
        avisoCombate.className = "combate-aviso completo";
        avisoCombate.textContent = "Parabéns! Você já faz as " + totalAcoes + " ações. Continue assim e incentive a vizinhança!";
    } else if (marcadas == 1) {
        avisoCombate.textContent = "Você já faz 1 de " + totalAcoes + " ações. Veja as outras e comece hoje!";
    } else {
        avisoCombate.textContent = "Você já faz " + marcadas + " de " + totalAcoes + " ações. Falta pouco!";
    }
}

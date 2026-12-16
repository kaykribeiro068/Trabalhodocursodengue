// pega todos os botões de sintoma e a caixa de aviso
var botoes = document.querySelectorAll(".sintoma");
var aviso = document.getElementById("aviso");

// quantidade de sintomas para mostrar o aviso
var LIMITE = 4;

// coloca o clique em cada botão
for (var i = 0; i < botoes.length; i++) {
    botoes[i].addEventListener("click", marcarSintoma);
}

// marca ou desmarca o sintoma clicado
function marcarSintoma() {
    if (this.getAttribute("aria-pressed") == "true") {
        this.setAttribute("aria-pressed", "false");
    } else {
        this.setAttribute("aria-pressed", "true");
    }
    mostrarAviso();
}

// motra a mensagem de acordo com o que foi marcado
function mostrarAviso() {
    var marcados = document.querySelectorAll(".sintoma[aria-pressed='true']");
    var total = marcados.length;
    var temGrave = false;

    for (var i = 0; i < marcados.length; i++) {
        if (marcados[i].dataset.grave == "true") {
            temGrave = true;
        }
    }

    aviso.className = "aviso";

    if (total == 0) {
        aviso.textContent = "Nenhum sintoma marcado.";
    } else if (temGrave) {
        aviso.className = "aviso urgente";
        aviso.textContent = "Você marcou um sinal de dengue grave. Procure uma unidade de saúde agora.";
    } else if (total > LIMITE) {
        aviso.className = "aviso atencao";
        aviso.textContent = total + " sintomas marcados. Procure uma unidade de saúde próxima de você.";
    } else if (total == 1) {
        aviso.textContent = "1 sintoma marcado.";
    } else {
        aviso.textContent = total + " sintomas marcados.";
    }
}

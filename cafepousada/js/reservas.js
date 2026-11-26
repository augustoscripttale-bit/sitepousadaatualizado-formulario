
let formulario = document.querySelector(".form-reserva");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let acomodacao = document.getElementById("acomodacao").value;
    let entrada = document.getElementById("entrada").value;
    let saida = document.getElementById("saida").value;
    let hospedes = Number(document.getElementById("hospedes").value);

    let diaria = 0;
    let hospedesInclusos = 0;
    let nomeAcomodacao = "";

    if (acomodacao == "solteiro") {
        diaria = 120;
        hospedesInclusos = 1;
        nomeAcomodacao = "Suíte Solteiro";
    } else if (acomodacao == "casal") {
        diaria = 180;
        hospedesInclusos = 2;
        nomeAcomodacao = "Suíte Casal";
    } else if (acomodacao == "familia") {
        diaria = 280;
        hospedesInclusos = 4;
        nomeAcomodacao = "Suíte Família";
    } else if (acomodacao == "bangalo") {
        diaria = 350;
        hospedesInclusos = 2;
        nomeAcomodacao = "Bangalô";
    }

    let dataEntrada = new Date(entrada + "T00:00:00");
    let dataSaida = new Date(saida + "T00:00:00");

    let diferenca = dataSaida - dataEntrada;
    let diarias = diferenca / (1000 * 60 * 60 * 24);

    let resultado = document.getElementById("resultado");

    if (diarias <= 0) {
        resultado.style.display = "block";
        resultado.innerHTML = "A saída deve ser depois da entrada.";
        return;
    }

    let adicionais = hospedes - hospedesInclusos;

    if (adicionais < 0) {
        adicionais = 0;
    }

    let valorAdicional = adicionais * 30;
    let totalDiaria = diaria + valorAdicional;
    let total = totalDiaria * diarias;

    resultado.style.display = "block";

    resultado.innerHTML =
        "<h2>Resumo da reserva</h2>" +
        "<p>Olá, " + nome + "!</p>" +
        "<p>Acomodação: " + nomeAcomodacao + "</p>" +
        "<p>Hóspedes: " + hospedes + "</p>" +
        "<p>Diárias: " + diarias + "</p>" +
        "<p>Valor por diária: R$ " + totalDiaria.toFixed(2) + "</p>" +
        "<h3>Valor total</h3>" +
        "<p class='valor-total'>R$ " + total.toFixed(2) + "</p>";
});

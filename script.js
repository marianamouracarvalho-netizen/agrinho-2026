const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const banhos = Number(document.getElementById("banhos").value);
    const tempoBanho = Number(document.getElementById("tempoBanho").value);
    const torneira = Number(document.getElementById("torneira").value);
    const descargas = Number(document.getElementById("descargas").value);

    const consumoBanho = banhos * tempoBanho * 12;
    const consumoTorneira = torneira * 6;
    const consumoDescarga = descargas * 10;

    const consumoTotal =
        consumoBanho +
        consumoTorneira +
        consumoDescarga;

    const economiaMensal =
        consumoTotal * 0.20 * 30;

    document.getElementById("resultado").style.display = "block";

    document.getElementById("consumo").innerHTML =
        `<strong>Consumo diário:</strong> ${consumoTotal.toFixed(0)} litros`;

    document.getElementById("economia").innerHTML =
        `<strong>Economia possível por mês:</strong> ${economiaMensal.toFixed(0)} litros`;

    const barra = document.getElementById("nivel");
    const mensagem = document.getElementById("mensagem");

    barra.className = "";

    if (consumoTotal < 200) {

        barra.style.width = "30%";
        barra.classList.add("baixo");

        mensagem.innerHTML =
            "🌱 Excelente! Você utiliza a água de forma consciente.";

    } else if (consumoTotal < 500) {

        barra.style.width = "65%";
        barra.classList.add("medio");

        mensagem.innerHTML =
            "⚠️ Consumo moderado. Pequenas mudanças podem ajudar.";

    } else {

        barra.style.width = "100%";
        barra.classList.add("alto");

        mensagem.innerHTML =
            "🚨 Consumo elevado! Tente reduzir o tempo dos banhos e evitar desperdícios.";

    }

});
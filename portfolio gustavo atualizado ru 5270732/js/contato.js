const formContato = document.getElementById("form-contato");

formContato.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();
    const statusEnvio = document.getElementById("status-envio");

    if (nome === "" || email === "" || mensagem === "") {
        statusEnvio.textContent = "Por favor, preencha todos os campos.";
        statusEnvio.style.color = "#ffcc00";
        return;
    }

    if (!email.includes("@") || !email.includes(".")) {
        statusEnvio.textContent = "Digite um e-mail válido.";
        statusEnvio.style.color = "#ffcc00";
        return;
    }

    statusEnvio.textContent = "Enviando mensagem...";
    statusEnvio.style.color = "#ffffff";

    setTimeout(() => {
        statusEnvio.textContent = "Mensagem enviada com sucesso! Obrigado pelo contato.";
        statusEnvio.style.color = "#00ff88";

        formContato.reset();
    }, 1500);
});

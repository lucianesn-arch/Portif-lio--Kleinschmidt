// Troca de tema

function trocarTema() {
    document.body.classList.toggle("tema-escuro");
}

// Formulário

let formulario = document.getElementById("formulario");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        let nome = document.getElementById("nome").value.trim();
        let email = document.getElementById("email").value.trim();
        let mensagem = document.getElementById("mensagem").value.trim();

        if (nome === "" || email === "" || mensagem === "") {

            alert("Preencha todos os campos!");
            return;
        }

        if (!email.includes("@") || !email.includes(".")) {

            alert("Digite um e-mail válido!");
            return;
        }

        alert("Mensagem enviada com sucesso!");

        formulario.reset();

    });

}
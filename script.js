const showError = (elementId, message) => {
    const errorElement = document.querySelector(elementId);
    errorElement.textContent = message;
}

const clearErrors = () => {
    const errorMessages = document.querySelectorAll(".error-message")

    errorMessages.forEach((element) => {
        element.textContent = "";
    });
}


const emailRegex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

const btnConfirmar = document.querySelector("#btn-confirm");

const meuFormulario = document.querySelector("#data-form");

if (meuFormulario) {
    meuFormulario.addEventListener("submit", (evento) => {
        evento.preventDefault();
        clearErrors();

        let isFormValid = true;

        const inputNome = document.querySelector("#inome");
        const inputSobrenome = document.querySelector("#isobrenome");

        const inputEmail = document.querySelector("#iemail");
        const inputIdade = document.querySelector("#iidade");

        const nome = inputNome.value.trim();
        const sobrenome = inputSobrenome.value.trim();
        console.log("Você enviou! (Interceptado com sucesso);");

        const email = inputEmail.value.trim();
        const idade = inputIdade.value.trim();

        if (nome === "") {
            showError("#nome-error", "O nome não pode ficar vazio");
            isFormValid = false;
        } else if (nome.length < 3 || nome.length > 50) {
            showError("#nome-error", "O nome não pode ser menor que 3 caracteres e maior que 50!");
            isFormValid = false;
        }

        if (sobrenome === "") {
            showError("#sobrenome-error", "O sobrenome não pode ficar vazio");
            isFormValid = false;
        } else if (sobrenome.length < 3 || sobrenome.length > 50) {
            showError("#sobrenome-error", "O sobrenome não pode ser menor que 3 caracteres e maior que 50!");
            isFormValid = false;
        }

        if (email === "") {
            showError("#email-error", "O email não pode ser vazio")
            isFormValid = false;
        } else if (!emailRegex.test(email)) {
            showError("#email-error", "O email não tem o formato válido!");
            isFormValid = false;
        }

        if (idade === "") {
            showError("#idade-error", "A idade não pode ser vazia");
            isFormValid = false;
        } else {
            const idadeInteira = parseInt(idade)
            if (isNaN(idadeInteira)) {
                showError("#idade-error", "Idade deve ser um numero válido");
                isFormValid = false;
            }
            else if (idadeInteira <= 0 || idadeInteira >= 120) {
                showError("#idade-error", "Idade deve ser positiva e menor que 120. Até porque, seria mentirada");
                isFormValid = false;
            }
        }

        if (isFormValid) {
            console.log("FORMULÁRIO VÁLIDO! Salvando e redirecionando...");

            const dadosUsuario = {
                nome: nome,
                sobrenome: sobrenome,
                email: email,
                idade: parseInt(idade) // Salva a idade como número
            };
            localStorage.setItem("formData", JSON.stringify(dadosUsuario));

            window.location.href = "confirmation.html";

        } else {
            console.log("Formulário contém erros. Não será enviado.");
        }

        // (Pode manter os console.log("Dados coletados:") no final, se quiser)
        console.log("Dados coletados:");
        console.log("Nome:", nome);
        console.log("Sobrenome:", sobrenome);
        console.log("Email: ", email);
        console.log("Idade: ", idade);
    })
}else if(btnConfirmar) {
    const btnEditar = document.querySelector("#btn-edit");

    const dadosString = localStorage.getItem("formData");

    const dados = JSON.parse(dadosString);

    document.querySelector("#confirm-nome").textContent = dados.nome;
    document.querySelector("#confirm-sobrenome").textContent = dados.sobrenome;
    document.querySelector("#confirm-email").textContent = dados.email;
    document.querySelector("#confirm-idade").textContent = dados.idade;

    btnEditar.addEventListener("click", () => {        
        window.location.href = "form.html";
    })

    btnConfirmar.addEventListener("click", () =>{
        localStorage.removeItem("formData");
        window.location.href = "index.html";
    })
}

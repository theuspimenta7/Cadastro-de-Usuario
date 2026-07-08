document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("formCadastro");

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const nascimento = document.getElementById("nascimento");
    const telefone = document.getElementById("telefone");
    const senha = document.getElementById("senha");
    const confirmarSenha = document.getElementById("confirmarSenha");
    const perfil = document.getElementById("perfil");
    const termos = document.getElementById("termos");

    const msgNome = document.getElementById("msgNome");
    const msgEmail = document.getElementById("msgEmail");
    const msgNascimento = document.getElementById("msgNascimento");
    const msgTelefone = document.getElementById("msgTelefone");
    const msgSenha = document.getElementById("msgSenha");
    const msgConfirmarSenha = document.getElementById("msgConfirmarSenha");
    const msgPerfil = document.getElementById("msgPerfil");
    const msgTermos = document.getElementById("msgTermos");
    const msgFinal = document.getElementById("msgFinal");

    function marcarErro(campo, mensagemElemento, texto) {
        campo.classList.add("erro-campo");
        campo.classList.remove("sucesso-campo");
        mensagemElemento.textContent = texto;
    }

    function marcarSucesso(campo, mensagemElemento) {
        campo.classList.remove("erro-campo");
        campo.classList.add("sucesso-campo");
        mensagemElemento.textContent = "";
    }

    function validarNome() {
        const valor = nome.value.trim();

        if (valor === "") {
            marcarErro(nome, msgNome, "O nome completo é obrigatório.");
            return false;
        }

        if (valor.length < 3) {
            marcarErro(nome, msgNome, "Digite pelo menos 3 caracteres.");
            return false;
        }

        marcarSucesso(nome, msgNome);
        return true;
    }

    function validarEmail() {
        const valor = email.value.trim();
        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (valor === "") {
            marcarErro(email, msgEmail, "O e-mail é obrigatório.");
            return false;
        }

        if (!regexEmail.test(valor)) {
            marcarErro(email, msgEmail, "Digite um e-mail válido.");
            return false;
        }

        marcarSucesso(email, msgEmail);
        return true;
    }

    function validarNascimento() {
        if (nascimento.value === "") {
            marcarErro(nascimento, msgNascimento, "Informe sua data de nascimento.");
            return false;
        }

        marcarSucesso(nascimento, msgNascimento);
        return true;
    }

    function validarTelefone() {
        const valor = telefone.value.trim();

        if (valor === "") {
            marcarErro(telefone, msgTelefone, "O telefone é obrigatório.");
            return false;
        }

        if (valor.length < 10) {
            marcarErro(telefone, msgTelefone, "Digite um telefone válido.");
            return false;
        }

        marcarSucesso(telefone, msgTelefone);
        return true;
    }

    function validarSenha() {
        const valor = senha.value;
        const regexSenha = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

        if (valor === "") {
            marcarErro(senha, msgSenha, "A senha é obrigatória.");
            return false;
        }

        if (!regexSenha.test(valor)) {
            marcarErro(
                senha,
                msgSenha,
                "A senha deve ter no mínimo 8 caracteres, com letra maiúscula, minúscula e número."
            );
            return false;
        }

        marcarSucesso(senha, msgSenha);
        return true;
    }

    function validarConfirmarSenha() {
        if (confirmarSenha.value === "") {
            confirmarSenha.setCustomValidity("Confirme sua senha.");
            marcarErro(confirmarSenha, msgConfirmarSenha, "Confirme sua senha.");
            return false;
        }

        if (senha.value !== confirmarSenha.value) {
            confirmarSenha.setCustomValidity("As senhas não coincidem.");
            marcarErro(confirmarSenha, msgConfirmarSenha, "As senhas não coincidem.");
            return false;
        }

        confirmarSenha.setCustomValidity("");
        marcarSucesso(confirmarSenha, msgConfirmarSenha);
        return true;
    }

    function validarPerfil() {
        if (perfil.value === "") {
            marcarErro(perfil, msgPerfil, "Selecione um perfil de cadastro.");
            return false;
        }

        marcarSucesso(perfil, msgPerfil);
        return true;
    }

    function validarTermos() {
        if (!termos.checked) {
            msgTermos.textContent = "Você precisa aceitar os termos de uso.";
            return false;
        }

        msgTermos.textContent = "";
        return true;
    }

    nome.addEventListener("input", validarNome);
    email.addEventListener("input", validarEmail);
    nascimento.addEventListener("change", validarNascimento);
    telefone.addEventListener("input", validarTelefone);
    senha.addEventListener("input", function () {
        validarSenha();
        validarConfirmarSenha();
    });
    confirmarSenha.addEventListener("input", validarConfirmarSenha);
    perfil.addEventListener("change", validarPerfil);
    termos.addEventListener("change", validarTermos);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nomeValido = validarNome();
        const emailValido = validarEmail();
        const nascimentoValido = validarNascimento();
        const telefoneValido = validarTelefone();
        const senhaValida = validarSenha();
        const confirmarSenhaValida = validarConfirmarSenha();
        const perfilValido = validarPerfil();
        const termosValidos = validarTermos();

        if (
            nomeValido &&
            emailValido &&
            nascimentoValido &&
            telefoneValido &&
            senhaValida &&
            confirmarSenhaValida &&
            perfilValido &&
            termosValidos
        ) {
            msgFinal.textContent = "Cadastro realizado com sucesso!";
            msgFinal.classList.remove("erro-texto");
            msgFinal.classList.add("sucesso-texto");

            form.reset();

            nome.classList.remove("sucesso-campo");
            email.classList.remove("sucesso-campo");
            nascimento.classList.remove("sucesso-campo");
            telefone.classList.remove("sucesso-campo");
            senha.classList.remove("sucesso-campo");
            confirmarSenha.classList.remove("sucesso-campo");
            perfil.classList.remove("sucesso-campo");
        } else {
            msgFinal.textContent = "Corrija os campos destacados antes de continuar.";
            msgFinal.classList.remove("sucesso-texto");
            msgFinal.classList.add("erro-texto");
        }
    });
});
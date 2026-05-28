// Escreva seu script aqui

function entrar() {
    // Lógica de login
    alert('Login realizado!');
}

function loginGoogle() {
    // Lógica de login com Google
    alert('Login com Google!');
}

function recuperarSenha() {
    // Lógica para recuperar senha
    const email = document.getElementById('email').value;
    if (email) {
        alert('Email de recuperação enviado para: ' + email);
    } else {
        alert('Por favor, digite seu email.');
    }
}

function cadastrar() {
    // Lógica de cadastro
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;
    const confirmarSenha = document.getElementById('confirmar-senha').value;

    if (nome && email && senha && confirmarSenha) {
        if (senha === confirmarSenha) {
            alert('Cadastro realizado com sucesso!');
        } else {
            alert('As senhas não coincidem.');
        }
    } else {
        alert('Por favor, preencha todos os campos.');
    }
}
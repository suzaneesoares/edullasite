
function entrar() {

    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (email === "" || senha === "") {
        alert("Preencha todos os campos!");
        return;
    }

    alert("Login realizado com sucesso");
}

function handleCredentialResponse(response) {
    console.log("Token recebido:", response.credential);

    alert("Login com Google realizado!");
}
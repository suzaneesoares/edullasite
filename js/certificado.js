window.addEventListener('DOMContentLoaded', () => {

  const emitirBtn = document.getElementById("emitirBtn");
  const courseSelect = document.getElementById("courseSelect");

  emitirBtn.addEventListener("click", () => {

    const curso = courseSelect.value;

    let arquivo = "";

    switch (curso) {

      case "Teste de Software":
        arquivo = "../img/teste.png";
        break;

      case "Inteligência Artificial":
        arquivo = "../img/ia.png";
        break;

      case "SQL para Análise de Dados":
        arquivo = "../img/sql.png";
        break;

      case "Desenvolvimento Front-end do Zero ao Pro":
        arquivo = "../img/front.png";
        break;

      case "Cyber Security":
        arquivo = "../img/cyber.png";
        break;

      case "Desenvolvedor Back-End Java":
        arquivo = "../img/back.png";
        break;

      default:
        alert("Selecione um curso!");
        return;
    }

    window.open(arquivo, "_blank");

  });

});
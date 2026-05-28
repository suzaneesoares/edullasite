function buscarPagina() {
      const pesquisa = document
        .getElementById("pesquisa")
        .value
        .toLowerCase()
        .trim();

      const paginas = {
        "cursos": "cursos.html",
        "acompanhamento": "acompanhamento.html",
        "perfil": "perfil.html",
        "certificado": "certificado.html"
      };

      if (paginas[pesquisa]) {
        window.location.href = paginas[pesquisa];
      } else {
        alert("Página não encontrada!");
      }
    }
document.addEventListener('DOMContentLoaded', () => {
   
    // 1. Lógica da Barra de Pesquisa
    const searchInput = document.querySelector('.search-box input');
    const searchBtn = document.querySelector('.search-box i, .search-btn');

    const handleSearch = () => {
        if (!searchInput) return;
        const query = searchInput.value.trim();
        if (query) {
            console.log(`Buscando por: ${query}`);
            alert(`Você pesquisou por: ${query}. (Aqui você integraria com sua API do Spring Boot)`);
        }
    };

    if (searchBtn) {
        searchBtn.addEventListener('click', handleSearch);
    }

    if (searchInput) {
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSearch();
        });
    }

    // 2. Botão de dropdown Cursos
    const courseToggle = document.querySelector('.menu-item.dropdown > a');
    const courseDropdown = document.querySelector('.menu-item.dropdown');

    if (courseToggle && courseDropdown) {
        courseToggle.addEventListener('click', (event) => {
            event.preventDefault();
            courseDropdown.classList.toggle('open');
        });

        document.addEventListener('click', (event) => {
            if (!courseDropdown.contains(event.target)) {
                courseDropdown.classList.remove('open');
            }
        });
    }

    // 3. Troca de Abas (Navegação)
    const navLinks = document.querySelectorAll('.sub-nav a');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
           
            // Remove a classe 'active' de todos e adiciona no clicado
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
           
            const tabName = link.textContent;
            console.log(`Navegando para: ${tabName}`);
            // Aqui você pode adicionar lógica para esconder/mostrar conteúdos diferentes
        });
    });

    // 3. Botão de Logout (Sair)
    const logoutBtn = document.querySelector('.logout-btn');

    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            const confirmar = confirm("Tem certeza que deseja sair da Edulla?");
            if (confirmar) {
                console.log("Usuário deslogado.");
                // Redireciona para a página inicial (index.html)
                window.location.href = 'index.html';
            }
        });
    }

    // 4. Personalização Dinâmica (Simulação)
    // Se você quiser que o nome do aluno venha de uma variável:
    const nomeDoAluno = "Nome do aluno(a)"; // Isso viria do seu banco de dados
    const welcomeBadge = document.querySelector('.welcome-badge');
    const profileName = document.querySelector('.user-profile span');

    if (welcomeBadge && profileName) {
        welcomeBadge.textContent = `Seja bem-vindo(a), ${nomeDoAluno}!`;
        profileName.textContent = nomeDoAluno;
    }
});

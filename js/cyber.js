function abrirSecao(secao) {
    fecharSecoes();
    const painel = document.querySelector(`.panel-${secao}`);
    if (painel) {
        painel.classList.remove('hidden');
        painel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function fecharSecoes() {
    document.querySelectorAll('.info-panels .panel').forEach((painel) => {
        painel.classList.add('hidden');
    });
}

function salvarNota() {
    const campo = document.getElementById('noteText');
    const feedback = document.getElementById('noteFeedback');
    const texto = campo.value.trim();
    if (!texto) {
        feedback.textContent = 'Escreva alguma anotação antes de salvar.';
        return;
    }
    localStorage.setItem('edulla-course-note', texto);
    feedback.textContent = 'Anotação salva com sucesso!';
}

function iniciarExercicios() {
    alert('Vamos lá! Abra o primeiro exercício e teste seus conhecimentos.');
}

function carregarNotaSalva() {
    const campo = document.getElementById('noteText');
    const texto = localStorage.getItem('edulla-course-note');
    if (campo && texto) {
        campo.value = texto;
    }
}

function configurarDropdownCursos() {
    document.querySelectorAll('.menu-item.dropdown > a').forEach((toggle) => {
        toggle.addEventListener('click', (event) => {
            event.preventDefault();
            toggle.parentElement.classList.toggle('open');
        });
    });

    document.addEventListener('click', (event) => {
        document.querySelectorAll('.menu-item.dropdown.open').forEach((dropdown) => {
            if (!dropdown.contains(event.target)) {
                dropdown.classList.remove('open');
            }
        });
    });
}

window.addEventListener('DOMContentLoaded', () => {
    carregarNotaSalva();
    configurarDropdownCursos();
});
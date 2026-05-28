function configurarDropdownPerfil() {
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
    configurarDropdownPerfil();
});
document.addEventListener('DOMContentLoaded', () => {
    const chatWindow = document.getElementById('chat-window');
    const inputField = document.getElementById('ia-input');
    const sendBtn = document.getElementById('send-btn');

    const sendMessage = () => {
        const text = inputField.value.trim();
        if (text) {
         
            const userDiv = document.createElement('div');
            userDiv.className = 'message user-message';
            userDiv.textContent = text;
            chatWindow.appendChild(userDiv);

            inputField.value = '';
            chatWindow.scrollTop = chatWindow.scrollHeight;

           
            setTimeout(() => {
                const iaDiv = document.createElement('div');
                iaDiv.className = 'message ia-message';
                iaDiv.textContent = "Estou processando sua dúvida sobre tecnologia... Como posso te ajudar mais?";
                chatWindow.appendChild(iaDiv);
                chatWindow.scrollTop = chatWindow.scrollHeight;
            }, 1000);
        }
    };

    sendBtn.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
});


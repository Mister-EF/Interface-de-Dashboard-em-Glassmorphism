const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const container = document.querySelector('.container');

themeToggle.addEventListener('click', () => {
    // Alterna entre gradientes de fundo
    if (body.style.background.includes('6a11cb')) {
        body.style.background = 'linear-gradient(45deg, #ff9a9e 0%, #fad0c4 100%)';
        container.style.background = 'rgba(255, 255, 255, 0.4)';
    } else {
        body.style.background = 'linear-gradient(45deg, #6a11cb 0%, #2575fc 100%)';
        container.style.background = 'rgba(255, 255, 255, 0.1)';
    }
});

// Adiciona um efeito ativo simples nos itens do menu
const navItems = document.querySelectorAll('nav li');
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
    });
});
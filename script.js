const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function updateThemeToggleLabel() {
    const isLight = body.classList.contains('light-mode');
    const icon = isLight ? '☀️' : '🌙';
    const label = isLight ? 'Modo Claro' : 'Modo Oscuro';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.innerHTML = `<span class="icon" aria-hidden="true">${icon}</span><span class="label">${label}</span>`;
}

// Inicializar el contenido del botón al cargar
updateThemeToggleLabel();

themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-mode');
    // pequeña animación del icono
    themeToggle.classList.add('toggling');
    updateThemeToggleLabel();
    setTimeout(() => themeToggle.classList.remove('toggling'), 200);
});
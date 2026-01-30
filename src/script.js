// Función para cambiar entre secciones (Páginas)
function showPage(pageId) {
    // 1. Obtener todas las secciones con la clase 'page'
    const pages = document.querySelectorAll('.page');
    
    // 2. Ocultar todas las páginas
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // 3. Mostrar la página seleccionada
    const selectedPage = document.getElementById(pageId);
    if (selectedPage) {
        selectedPage.classList.add('active');
        // Scroll al inicio de la página
        window.scrollTo(0, 0);
    }
}

// Validación simple del formulario de contacto
document.querySelector('.contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('¡Gracias por tu mensaje! Nos pondremos en contacto pronto.');
    this.reset();
});

// Efecto de scroll para el header
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#000';
    } else {
        header.style.background = 'rgba(0,0,0,0.9)';
    }
});
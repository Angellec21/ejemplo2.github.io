/* ===============================================
   MENÚ HAMBURGUESA INTERACTIVO MEJORADO
   - Añade ARIA, bloqueo de scroll en móvil
   - Soporta Escape para cerrar y trap básico de foco
   =============================================== */

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

function openMenu(){
    navMenu.classList.add('active');
    navMenu.classList.add('mobile');
    navMenu.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-expanded','true');
    document.body.classList.add('no-scroll');
    // focus first link
    const first = navMenu.querySelector(focusableSelector);
    if(first) first.focus();
}

function closeMenu(){
    navMenu.classList.remove('active');
    navMenu.setAttribute('aria-hidden', 'true');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded','false');
    document.body.classList.remove('no-scroll');
    navToggle.focus();
}

navToggle.addEventListener('click', (e) => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    if(expanded) closeMenu(); else openMenu();
});

// Cerrar menú al hacer click en un enlace
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

// Cerrar con Escape y manejar Tab para trap simple
document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){
        if(navMenu.classList.contains('active')) closeMenu();
    }
    if(e.key === 'Tab' && navMenu.classList.contains('active')){
        // simple focus trap inside navMenu
        const focusables = Array.from(navMenu.querySelectorAll(focusableSelector));
        if(focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length -1];
        if(e.shiftKey && document.activeElement === first){
            e.preventDefault(); last.focus();
        } else if(!e.shiftKey && document.activeElement === last){
            e.preventDefault(); first.focus();
        }
    }
});

// Cerrar menú al hacer click fuera (pero no si se hace sobre el toggle)
document.addEventListener('click', (e) => {
    const target = e.target;
    if(navMenu.classList.contains('active') && !navMenu.contains(target) && !navToggle.contains(target)){
        closeMenu();
    }
});

// Marcar enlace activo según scroll (BONUS)
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('main section[id]');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Log útil para debug
console.log('Navegación interactiva mejorada cargada');
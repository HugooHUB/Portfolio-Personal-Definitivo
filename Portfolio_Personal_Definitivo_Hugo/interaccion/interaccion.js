// =============================================
//  SCRIPT 2 — Funcionalidades adicionales
//  · Modo oscuro / claro
//  · Botón "volver arriba"
//  · Navbar con sombra al hacer scroll
//  · Menú hamburguesa (móvil)
//  · Animaciones de aparición (scroll reveal)
// =============================================

document.addEventListener('DOMContentLoaded', function () {

    // ── 1. MODO OSCURO / CLARO ───────────────────────
    const botonTema   = document.getElementById('boton-tema');
    const iconoTema   = botonTema.querySelector('.icono-tema');
    const textoTema   = botonTema.querySelector('.texto-tema');

    // Recuperar la preferencia guardada (o usar la del sistema operativo)
    const temaGuardado = localStorage.getItem('tema');
    const prefiereOscuro = window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (temaGuardado === 'oscuro' || (!temaGuardado && prefiereOscuro)) {
        activarOscuro();
    }

    function activarOscuro() {
        document.body.classList.add('oscuro');
        iconoTema.textContent  = '☀️';
        textoTema.textContent  = 'Modo claro';
        localStorage.setItem('tema', 'oscuro');
    }

    function activarClaro() {
        document.body.classList.remove('oscuro');
        iconoTema.textContent  = '🌙';
        textoTema.textContent  = 'Modo oscuro';
        localStorage.setItem('tema', 'claro');
    }

    botonTema.addEventListener('click', function () {
        if (document.body.classList.contains('oscuro')) {
            activarClaro();
        } else {
            activarOscuro();
        }
    });


    // ── 2. BOTÓN VOLVER ARRIBA ───────────────────────
    const botonArriba = document.getElementById('volver-arriba');

    // Mostrar u ocultar el botón según la posición del scroll
    window.addEventListener('scroll', function () {
        if (window.scrollY > 400) {
            botonArriba.classList.add('visible');
        } else {
            botonArriba.classList.remove('visible');
        }
    });

    botonArriba.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // ── 3. NAVBAR CON SOMBRA AL HACER SCROLL ────────
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // ── 4. MENÚ HAMBURGUESA (MÓVIL) ─────────────────
    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });

    // Cerrar el menú al hacer clic en un enlace
    navLinks.querySelectorAll('a').forEach(function (enlace) {
        enlace.addEventListener('click', function () {
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', false);
        });
    });


    // ── 5. ANIMACIONES DE APARICIÓN (SCROLL REVEAL) ─
    // Añadir la clase .reveal a los elementos que queremos animar
    const elementosAnimados = document.querySelectorAll(
        '.tarjeta, .skills-bloque, .seccion-header, .contacto-info, #formulario, .sobre-texto'
    );

    elementosAnimados.forEach(function (el) {
        el.classList.add('reveal');
    });

    // IntersectionObserver: activa la animación cuando el elemento es visible
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Solo animar una vez
            }
        });
    }, {
        threshold: 0.1 // Activar cuando el 10% del elemento sea visible
    });

    elementosAnimados.forEach(function (el) {
        observer.observe(el);
    });

});

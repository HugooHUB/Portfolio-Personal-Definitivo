
document.addEventListener('DOMContentLoaded', function () {

    const botonTema   = document.getElementById('boton-tema');
    const iconoTema   = botonTema.querySelector('.icono-tema');
    const textoTema   = botonTema.querySelector('.texto-tema');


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


    const botonArriba = document.getElementById('volver-arriba');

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


    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', function () {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });



    const hamburger = document.getElementById('hamburger');
    const navLinks  = document.querySelector('.nav-links');

    hamburger.addEventListener('click', function () {
        const isOpen = navLinks.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });


    navLinks.querySelectorAll('a').forEach(function (enlace) {
        enlace.addEventListener('click', function () {
            navLinks.classList.remove('open');
            hamburger.setAttribute('aria-expanded', false);
        });
    });


    const elementosAnimados = document.querySelectorAll(
        '.tarjeta, .skills-bloque, .seccion-header, .contacto-info, #formulario, .sobre-texto'
    );

    elementosAnimados.forEach(function (el) {
        el.classList.add('reveal');
    });

    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, {
        threshold: 0.1 
    });

    elementosAnimados.forEach(function (el) {
        observer.observe(el);
    });

});

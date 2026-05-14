// =============================================
//  SCRIPT 1 — Validación del formulario
//  Comprueba: campos obligatorios y email válido
// =============================================

document.addEventListener('DOMContentLoaded', function () {

    const formulario = document.getElementById('formulario');
    if (!formulario) return;

    // Referencias a los campos y sus mensajes de error
    const campos = {
        nombre:  { input: document.getElementById('nombre'),  error: document.getElementById('error-nombre') },
        email:   { input: document.getElementById('email'),   error: document.getElementById('error-email') },
        mensaje: { input: document.getElementById('mensaje'), error: document.getElementById('error-mensaje') }
    };

    const mensajeOk = document.getElementById('mensaje-ok');

    // Expresión regular para validar el formato del correo electrónico
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // --- Función: limpiar un campo de error ---
    function limpiarError(campo) {
        campo.input.classList.remove('error-campo');
        campo.error.textContent = '';
    }

    // --- Función: mostrar un error en un campo ---
    function mostrarError(campo, mensaje) {
        campo.input.classList.add('error-campo');
        campo.error.textContent = mensaje;
        campo.input.focus();
    }

    // --- Función: validar todos los campos ---
    function validarFormulario() {
        let valido = true;

        // Limpiar errores previos
        Object.values(campos).forEach(limpiarError);
        mensajeOk.classList.add('oculto');

        // Validar nombre (no vacío)
        const nombre = campos.nombre.input.value.trim();
        if (nombre === '') {
            mostrarError(campos.nombre, '⚠ El nombre es obligatorio.');
            valido = false;
        } else if (nombre.length < 2) {
            mostrarError(campos.nombre, '⚠ El nombre debe tener al menos 2 caracteres.');
            valido = false;
        }

        // Validar email (no vacío + formato correcto)
        const email = campos.email.input.value.trim();
        if (email === '') {
            mostrarError(campos.email, '⚠ El correo electrónico es obligatorio.');
            valido = false;
        } else if (!regexEmail.test(email)) {
            mostrarError(campos.email, '⚠ Escribe un correo válido (ejemplo@correo.com).');
            valido = false;
        }

        // Validar mensaje (no vacío)
        const mensaje = campos.mensaje.input.value.trim();
        if (mensaje === '') {
            mostrarError(campos.mensaje, '⚠ El mensaje no puede estar vacío.');
            valido = false;
        } else if (mensaje.length < 10) {
            mostrarError(campos.mensaje, '⚠ El mensaje debe tener al menos 10 caracteres.');
            valido = false;
        }

        return valido;
    }

    // --- Validación en tiempo real al salir de un campo ---
    campos.nombre.input.addEventListener('blur', function () {
        const nombre = this.value.trim();
        limpiarError(campos.nombre);
        if (nombre === '') {
            mostrarError(campos.nombre, '⚠ El nombre es obligatorio.');
        } else if (nombre.length < 2) {
            mostrarError(campos.nombre, '⚠ El nombre debe tener al menos 2 caracteres.');
        }
    });

    campos.email.input.addEventListener('blur', function () {
        const email = this.value.trim();
        limpiarError(campos.email);
        if (email === '') {
            mostrarError(campos.email, '⚠ El correo electrónico es obligatorio.');
        } else if (!regexEmail.test(email)) {
            mostrarError(campos.email, '⚠ Escribe un correo válido (ejemplo@correo.com).');
        }
    });

    campos.mensaje.input.addEventListener('blur', function () {
        const mensaje = this.value.trim();
        limpiarError(campos.mensaje);
        if (mensaje === '') {
            mostrarError(campos.mensaje, '⚠ El mensaje no puede estar vacío.');
        } else if (mensaje.length < 10) {
            mostrarError(campos.mensaje, '⚠ El mensaje debe tener al menos 10 caracteres.');
        }
    });

    // --- Envío del formulario ---
    formulario.addEventListener('submit', function (e) {
        e.preventDefault(); // Evitar recarga de la página

        const esValido = validarFormulario();

        if (esValido) {
            // Formulario correcto: mostrar mensaje de éxito y limpiar campos
            mensajeOk.classList.remove('oculto');

            campos.nombre.input.value  = '';
            campos.email.input.value   = '';
            campos.mensaje.input.value = '';

            // Ocultar el mensaje de éxito después de 5 segundos
            setTimeout(() => {
                mensajeOk.classList.add('oculto');
            }, 5000);
        }
    });

});

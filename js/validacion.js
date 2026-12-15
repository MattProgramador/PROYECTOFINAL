// Obtener elementos del HTML
const formulario = document.getElementById("formulario");
const nombre = document.getElementById("nombre");
const correo = document.getElementById("correo");
const telefono = document.getElementById("telefono");
const mensaje = document.getElementById("mensaje");
const banner = document.getElementById("banner");

// Expresiones regulares
const regNombre = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{3,}$/;
const regCorreo = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
const regTelefono = /^9\d{8}$/;

// Validar los campos
function validarCampo(campo) {

    let correcto = false;
    let texto = "";
    let error;

    if (campo.id == "nombre") {
        correcto = regNombre.test(campo.value.trim());
        texto = "Ingrese un nombre válido (solo letras).";
        error = document.getElementById("errorNombre");

    } else if (campo.id == "correo") {
        correcto = regCorreo.test(campo.value.trim());
        texto = "Ingrese un correo electrónico válido.";
        error = document.getElementById("errorCorreo");

    } else if (campo.id == "telefono") {
        correcto = regTelefono.test(campo.value.trim());
        texto = "El teléfono debe comenzar con 9 y tener 9 dígitos.";
        error = document.getElementById("errorTelefono");

    } else if (campo.id == "mensaje") {
        correcto = campo.value.trim().length >= 10;
        texto = "El mensaje debe tener al menos 10 caracteres.";
        error = document.getElementById("errorMensaje");
    }

    // Mostrar resultado
    if (correcto) {
        error.textContent = "";
        campo.classList.add("valido");
        campo.classList.remove("invalido");

    } else {
        error.textContent = texto;
        campo.classList.add("invalido");
        campo.classList.remove("valido");
    }

    return correcto;
}

// Validar mientras se escribe
nombre.addEventListener("input", function() {
    validarCampo(nombre);
});

correo.addEventListener("input", function() {
    validarCampo(correo);
});

telefono.addEventListener("input", function() {
    validarCampo(telefono);
});

mensaje.addEventListener("input", function() {
    validarCampo(mensaje);
});

// Validar al salir de cada campo
nombre.addEventListener("blur", function() {
    validarCampo(nombre);
});

correo.addEventListener("blur", function() {
    validarCampo(correo);
});

telefono.addEventListener("blur", function() {
    validarCampo(telefono);
});

mensaje.addEventListener("blur", function() {
    validarCampo(mensaje);
});

// Mostrar mensajes con jQuery
function mostrarBanner(texto) {
    $(banner).trigger("mostrarBanner", [texto]);
}

// Enviar formulario
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    try {

        // Validar todos los campos
        let v1 = validarCampo(nombre);
        let v2 = validarCampo(correo);
        let v3 = validarCampo(telefono);
        let v4 = validarCampo(mensaje);

        // Comprobar si existen errores
        if (!v1 || !v2 || !v3 || !v4) {
            throw new Error("Revisa los campos marcados en rojo.");
        }

        // Mostrar confirmación
        mostrarBanner("Formulario validado correctamente. ¡Gracias por contactarnos!");

        // Limpiar formulario
        formulario.reset();

        // Limpiar estilos
        nombre.classList.remove("valido", "invalido");
        correo.classList.remove("valido", "invalido");
        telefono.classList.remove("valido", "invalido");
        mensaje.classList.remove("valido", "invalido");

        // Limpiar mensajes de error
        document.getElementById("errorNombre").textContent = "";
        document.getElementById("errorCorreo").textContent = "";
        document.getElementById("errorTelefono").textContent = "";
        document.getElementById("errorMensaje").textContent = "";

    } catch (error) {
        mostrarBanner(error.message);
    }

});
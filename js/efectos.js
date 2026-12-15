// Esperar a que cargue la página
$(document).ready(function() {

    // Ocultar las respuestas
    $(".ayuda h3").next("p").hide();

    // Mostrar u ocultar respuestas
    $(".ayuda h3").click(function() {
        $(this).next("p").slideToggle();
    });

    // Mostrar el banner con un efecto
    let temporizadorBanner;

    $("#banner").on("mostrarBanner", function(event, texto) {

        let elemento = $(this);

        clearTimeout(temporizadorBanner);

        elemento.stop(true, true).hide();
        elemento.text(texto).fadeIn();

        // Ocultar después de 3 segundos
        temporizadorBanner = setTimeout(function() {
            elemento.fadeOut();
        }, 3000);

    });

});
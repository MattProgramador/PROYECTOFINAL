// Obtener los cursos del archivo JSON
fetch("data/datos.json")
    .then(function(respuesta) {

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo.");
        }

        return respuesta.json();
    })
    .then(function(datos) {

        let lista = document.getElementById("listaCursos");

        lista.innerHTML = "";

        datos.cursos.forEach(function(curso) {

            lista.innerHTML += `
                <article>
                    <img src="${curso.imagen}" alt="Curso de ${curso.nombre}">
                    <h3>${curso.icono} ${curso.nombre}</h3>
                    <p>${curso.descripcion}</p>
                    <h3>${curso.precio}</h3>
                    <a href="contacto.html" class="boton">Consultar</a>
                </article>
            `;
        });

    })
    .catch(function() {

        document.getElementById("listaCursos").textContent =
            "No se pudo cargar la información de los cursos.";

    });
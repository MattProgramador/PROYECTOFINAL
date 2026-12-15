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

        if (lista) {
            lista.innerHTML = "";

    datos.cursos.forEach(function(curso) {
    lista.innerHTML += `
        <article>
            <h3>${curso.nombre}</h3>
            <p>${curso.descripcion}</p>
            <strong>Precio: ${curso.precio}</strong>
        </article>
    `;
        });
        }

    })
    .catch(function() {
        let lista = document.getElementById("listaCursos");

        if (lista) {
            lista.textContent = "No se pudo cargar la información de los cursos.";
        }
    });
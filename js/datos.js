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
                <p>${curso.nombre}: ${curso.descripcion} - ${curso.precio}</p>
            `;
        });

    })
    .catch(function() {
        document.getElementById("listaCursos").textContent =
            "No se pudo cargar la información de los cursos.";
    });
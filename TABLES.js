const form = document.getElementById("tableForm");

const resultado = document.getElementById("resultado");

form.addEventListener("submit", function(event){

    // Evita que la página se recargue
    event.preventDefault();

    // Obtener valores ingresados
    let cantidad = parseInt(document.getElementById("cantidad").value);
    let limite = parseInt(document.getElementById("limite").value);

    // Limpiar resultados anteriores
    resultado.innerHTML = "";


    // Recorre la cantidad de tablas
    for(let i = 1; i <= cantidad; i++){

        // Crear card
        let card = document.createElement("div");
        card.classList.add("card");

        // Título de la tabla
        let contenido = `<h2>Tabla del ${i}</h2>`;

        // Generar multiplicaciones
        for(let j = 1; j <= limite; j++){

            contenido += `
                <p>${i} x ${j} = ${i * j}</p>
            `;
        }

        // Insertar contenido en la card
        card.innerHTML = contenido;

        // Agregar card al resultado
        resultado.appendChild(card);
    }

});
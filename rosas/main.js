
// BOTÓN PARA RECORDAR NUESTRA HISTORIA

document.getElementById("mensaje").addEventListener("click", function() {

    document.getElementById("historiaMensaje").innerHTML =
    "Desde aquel día que nos conocimos, sin imaginarlo, " +
    "comenzamos a escribir una historia muy bonita. " +
    "Y si volviera a comenzar, volvería a elegirte. ❤️🥰";

});


// BOTÓN SÍ

document.getElementById("si").addEventListener("click", function() {

    document.getElementById("respuesta").innerHTML =
    "¡TE AMO MUCHO MI AMOR! ❤️🥰";

});


// BOTÓN NO

document.getElementById("no").addEventListener("click", function() {

    document.getElementById("respuesta").innerHTML =
    "¿POR QUÉ ME DICES QUE NO? 😭💔";

});


// FUNCIÓN PARA CREAR CORAZONES

function crearCorazon() {

    let corazon = document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.animationDuration =
    (Math.random() * 3 + 3) + "s";

    document.body.appendChild(corazon);

    setTimeout(function() {

        corazon.remove();

    }, 6000);

}


// LOS CORAZONES APARECEN AUTOMÁTICAMENTE

setInterval(crearCorazon, 700);

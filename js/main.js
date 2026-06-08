document.addEventListener("DOMContentLoaded", function () {
    console.log("Sitio Mario Kart World cargado correctamente.");

    const botonPrincipal = document.querySelector(".boton-principal");

    botonPrincipal.addEventListener("click", function () {
        console.log("El usuario inició el recorrido por el sitio.");
    });
});

const rangoExperiencia = document.querySelector("#nivelExperiencia");
const valorExperiencia = document.querySelector("#valorExperiencia");
const formularioRanking = document.querySelector("#formRanking");
const mensajeFormulario = document.querySelector("#mensajeFormulario");

if (rangoExperiencia && valorExperiencia) {
    rangoExperiencia.addEventListener("input", function () {
        valorExperiencia.textContent = rangoExperiencia.value;
    });
}

if (formularioRanking && mensajeFormulario) {
    formularioRanking.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const nombreJugador = document.querySelector("#nombreJugador").value;
        const rankingInteres = document.querySelector("#rankingInteres").value;

        mensajeFormulario.textContent = 
            "Registro simulado correctamente. " + nombreJugador + 
            ", tu interés principal es: " + rankingInteres + ".";
    });
}
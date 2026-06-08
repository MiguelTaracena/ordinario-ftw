document.addEventListener("DOMContentLoaded", function () {
    console.log("Sitio Mario Kart World cargado correctamente.");

    const botonPrincipal = document.querySelector(".boton-principal");

    botonPrincipal.addEventListener("click", function () {
        console.log("El usuario inició el recorrido por el sitio.");
    });
});
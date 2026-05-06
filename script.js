document.getElementById("formulario").addEventListener("submit", function(e) {
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    alert("Gracias " + nombre + ", te contactaremos pronto.");

    this.reset();
});
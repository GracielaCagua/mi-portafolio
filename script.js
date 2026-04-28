document.getElementById("formulario").addEventListener("submit", function(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let cedula = document.getElementById("cedula").value;
    let correo = document.getElementById("correo").value;
    let telefono = document.getElementById("telefono").value;
    let direccion = document.getElementById("direccion").value;

    let tabla = document.getElementById("tabla");

    let fila = tabla.insertRow();

    fila.insertCell(0).innerText = nombre;
    fila.insertCell(1).innerText = cedula;
    fila.insertCell(2).innerText = correo;
    fila.insertCell(3).innerText = telefono;
    fila.insertCell(4).innerText = direccion;

    document.getElementById("formulario").reset();
});
function generar() {
    let cantidad = document.getElementById("numPersonas").value
    if (cantidad > 20) cantidad = 20
    let contenedor = document.getElementById("formularios")
    contenedor.innerHTML = "";

    for (let i = 1; i <= cantidad; i++) {
    contenedor.innerHTML += 
        "<div class='persona'>" +
        "<h3>Persona " + i + "</h3>" +
        "<label>Nombre:</label>" +
        "<input type='text' name='nombre" + i + "'>" +
        "<label>Correo:</label>" +
        "<input type='email' name='correo" + i + "'>" +
        "<label>Teléfono:</label>" +
        "<input type='text' name='telefono" + i + "'>" +
        "</div>";
    }
}
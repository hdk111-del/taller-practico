


function mostrarFormRegistro() {
    const seccion = document.getElementById("seccionRegistrarse");
    
    
    if (seccion.style.display === "none" || seccion.style.display === "") {
        seccion.style.display = "block";
    } else {
        seccion.style.display = "none";
    }
}



function primerFuncion() {
    alert("¡Hola Helena! Bienvenida al sistema de gestión de ADSO.");
}


console.log("Script de interfaz cargado correctamente.");
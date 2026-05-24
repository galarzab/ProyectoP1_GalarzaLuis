const nombre = document.querySelector(".nombre");
const email = document.querySelector(".email");
const mensaje = document.querySelector(".mensaje");
const telefono = document.querySelector(".telefono");

nombre.addEventListener("input", leerTexto);
email.addEventListener("input", leerTexto);
mensaje.addEventListener("input", leerTexto);
telefono.addEventListener("input", leerTexto);

function leerTexto(e){
    datos[e.target.id] = e.target.value;
    console.log(datos);
}
const datos = {
    nombre: "",
    email: "",
    mensaje: "",
    telefono: "",
};

const formulario = document.querySelector(".formulario");
formulario.addEventListener("submit", function(evento){
    evento.preventDefault();
    
    const {nombre, email, mensaje, telefono} = datos;
    console.log(telefono);
    if(nombre === "" || email === "" || mensaje === "" || telefono === ""){ 
        console.log("Todos los campos son obligatorios");
        mostrarError("Todos los campos son obligatorios");
        return;
    }
    
    console.log("Enviando formulario");
    mostrarOK("Formulario enviado correctamente");
});

function mostrarError(mensaje){
    const error = document.createElement("P");
    error.textContent = mensaje;
    error.classList.add("error");
    formulario.appendChild(error);

    setTimeout(() => {
        error.remove();
    }, 5000);
}

function mostrarOK(mensaje){
    const correcto = document.createElement("P");
    correcto.textContent = mensaje;
    correcto.classList.add("correcto");
    formulario.appendChild(correcto);

    setTimeout(() => {
        correcto.remove();
    }, 5000);
}
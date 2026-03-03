///CREAMOS LA CLASE PERSONA
class Persona {
    constructor( nombre, apellidos, edad ) {
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.edad = edad;
    }
}
//CREO EL BOTÓN DE AÑADIR
const btnAñadir = document.getElementById('btn-añadir')
//CREO EL BOTÓN DE MOSTRAR RESUTADOS
const btnMostrar = document.getElementById('btn-mostrar')
//CREO DONDE LO VOY A MOSTRAR
const mostrar = document.getElementById('resultado')
//CREAMOS EL ARRAY PARA GUARDAR FUTURAS PERSONAS
let personas = []
//BUSQUE POR INTERNET PARA QUE SOLO UTILICE LETRAS Y NO NÚMEROS
const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]+$/;
//HACEMOS QUE AL HACER CLICK, INICIE EL BUCLE PARA PEDIR LOS DATOS DE CADA PERSONA
btnAñadir.onclick = function () {
    //CREAMOS UN BUCLE PARA PEDIR 5 VECES LOS DATOS DE LAS DISTINTAS PERSONAS
    for(let i = 0; i < 5; i++ ) {
        //PEDIMOS LOS DATOS MEDIENTE PROMPT
        //NOMBRE
        let nombre = prompt("Introduzca su nombre");
        if (!nombre) {
            alert("Nombre obligatorio");
            i--;
        continue;
        }
        if (!soloLetras.test(nombre)) {
            alert("Nombre inválido");
            i--;
            continue;
        }
        //APELLIDO
        let apellido = prompt("Introduzca su apellido");
        if(!apellido){
            alert("Apellido obligatorio");
            i--;
            continue
        }
        if (!soloLetras.test(apellido)) {
            alert("Apellido inválido");
            i--;
            continue;
        }
        //EDAD
        let edad = parseInt(prompt("Introduzca su edad"));
        if(!edad){
            alert("Edad obligatorio");
            i--;
            continue;
        }
        if (Number.isNaN(edad)) {
            alert("Edad inválida");
            i--;
            continue;
        }
        //LANZO UN ALERT DE CADA PERSONA AÑADIDA Y DE POR QUE NÚMERO DE PERSONA VA
        alert("Persona " + (i+1) + " añadida")
        //SE CREA UNA NUEVA PERSONA
        let persona = new Persona(nombre, apellido, edad);
        //SE ALMACENA EN PERSONAS
        personas.push(persona);
    }
}
//MOSTRAMOS EL RESULTADO
btnMostrar.onclick = function () {
    //SI NO HACEMOS ESTE PASO NOS DUPLICARÁ EL RESULTADO
    mostrar.innerHTML = "";
    //OPTE POR EL BUCLE FOR; Y PUSE .length PARA QUE POR SI SOLO SEPA CUANTAS PERSONAS HAY
    //POR SI EN OTRO MOMENTO SE QUISIERA CAMBIAR LA CANTIDAD DE PERSONAS A PEDIR 
    //SOLO SE CAMBIARIA EL 5 A OTRO CANTIDAD A PEDIR EN EL BUCLE FOR DEL btnAñadir
    for(let i = 0; i < personas.length; i++){
        mostrar.innerHTML +=
            `<strong>Nombre:</strong> ${personas[i].nombre} |
            <strong>Apellidos:</strong> ${personas[i].apellidos} |
            <strong>Edad:</strong> ${personas[i].edad}<br>`;
    }
}
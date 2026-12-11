//Esto es un archivo de prueba para validar las funciones de validación de tareas xd


const { tituloValido } = require("./validar.js");

console.log(tituloValido("Hola"));
console.log(tituloValido(""));
console.log(tituloValido("   "));
console.log(tituloValido(null));
console.log(tituloValido("a".repeat(101)));

const { descripcionValida } = require("./validar.js");

console.log("--- descripción ---");
console.log(descripcionValida(null));
console.log(descripcionValida(""));
console.log(descripcionValida("Texto normal"));
console.log(descripcionValida(123));
console.log(descripcionValida("a".repeat(501)));

const { estadoValido } = require("./validar.js");

console.log("--- estado ---");
console.log(estadoValido("PENDING"));
console.log(estadoValido("IN-PROGRESS"));
console.log(estadoValido("FINISHED"));
console.log(estadoValido("CANCELED"));
console.log(estadoValido(null));

const { dificultadValida } = require("./validar.js");
console.log("--- dificultad ---");
console.log(dificultadValida(1));
console.log(dificultadValida(3));
console.log(dificultadValida(4));
console.log(dificultadValida("2"));
console.log(dificultadValida(null));

const { fechaValida } = require("./validar.js");
console.log("--- fecha ---");
console.log(fechaValida("2025-10-01T09:00:00"));
console.log(fechaValida("hola"));
console.log(fechaValida(null));
console.log(fechaValida(12345));

const { tareaValida } = require("./validar.js");

const buena = {
    titulo: "Configurar red",
    descripcion: null,
    estado: "IN-PROGRESS",
    creacion: "2025-10-02T10:30:00",
    ultimaEdicion: null,
    vencimiento: null,
    dificultad: 1
};

console.log("--- tarea ---");
console.log(tareaValida(buena));
console.log(tareaValida({ ...buena, estado: "Pendiente" }));
console.log(tareaValida({ ...buena, creacion: null }));
console.log(tareaValida({ ...buena, vencimiento: "mañana" }));
console.log(tareaValida(null));
console.log(buena.estado);

const { traducirTarea } = require("./traducir.js");
console.log("--- traducir ---");
console.log(traducirTarea(buena)); 

const { guardarTareas } = require("./archivo.js");
const path = require("path");

console.log("--- guardar ---");
const salida = path.join(__dirname, "salida.json");
console.log(guardarTareas([traducirTarea(buena)], salida));
console.log(estadoValido("PENDING"), estadoValido("pending"), estadoValido("Pendiente"));
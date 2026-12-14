"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listaDeTareas = void 0;
exports.crearTarea = crearTarea;
exports.agregarTarea = agregarTarea;
exports.eliminarTareaLogica = eliminarTareaLogica;
exports.obtenerTareasActivas = obtenerTareasActivas;
const Tarea_1 = require("./Tarea");
// Arreglo principal de tareas cargadas en memoria durante la ejecución.
exports.listaDeTareas = [];
// Crea una nueva instancia de Tarea con valores por defecto explícitos.
function crearTarea(titulo, descripcion = "", estado = "Pendiente", dificultad = "Facil", vencimiento = null) {
    return new Tarea_1.Tarea({
        titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        dificultad: dificultad,
        vencimiento: vencimiento
    });
}
// Función IMPURA: agrega una tarea a la lista recibida.
function agregarTarea(lista, tarea) {
    lista.push(tarea);
}
// Función IMPURA: busca la tarea por id y la marca como eliminada lógicamente.
function eliminarTareaLogica(lista, idTarea) {
    const encontrada = lista.find((tarea) => tarea.id === idTarea);
    if (encontrada === undefined) {
        return false;
    }
    else {
        encontrada.eliminar();
        return true;
    }
}
// Función PURA: devuelve una lista nueva solo con las tareas no eliminadas lógicamente.
function obtenerTareasActivas(lista) {
    return lista.filter((tarea) => tarea.estaActiva());
}

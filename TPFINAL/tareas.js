// Traemos la clase Tarea: ahora las tareas se crean con "new Tarea(...)" en vez de armar un objeto suelto.
const { Tarea } = require("./Tarea.js");

// Crea una tarea nueva. Mantiene los mismos parámetros de siempre, así agregarTarea.js no se entera del cambio.
// Los datos que no pasamos (id, creacion, ultimaEdicion, eliminada, eliminadaEn) los completa el constructor de Tarea.
function crearTarea(titulo, descripcion = "", estado = "Pendiente", dificultad = "Facil", vencimiento = null) {
    return new Tarea({ titulo, descripcion, estado, dificultad, vencimiento });
}

// Agrega una tarea a la lista (modifica la lista que le pasan: es una función impura).
function agregarTarea(lista, tarea) {
    lista.push(tarea);
}

// Elimina lógicamente la tarea que tenga ese id (no la saca de la lista, solo la marca).
// "find" recorre la lista y devuelve la PRIMERA tarea que cumple la condición, o undefined si no hay ninguna.
// Antes esto era un for que revisaba todas; ahora la tarea se marca a sí misma con tarea.eliminar().
function eliminarTareaLogica(lista, idTarea) {
    const tarea = lista.find(t => t.id === idTarea);
    if (tarea !== undefined) {
        tarea.eliminar();
    }
}

// Devuelve una lista NUEVA solo con las tareas que no fueron eliminadas (no toca la original).
// "filter" se queda con las tareas para las que la condición da true. Es una función PURA.
function obtenerTareasActivas(lista) {
    return lista.filter(tarea => tarea.estaActiva());
}

const listaDeTareas = [];

module.exports = {
    crearTarea,
    agregarTarea,
    eliminarTareaLogica,
    obtenerTareasActivas,
    listaDeTareas
};
//PROGRAMACION FUNCIONAL: Agregando la creacion con ID utilizando randomUUID y ya teniendo new date() estamos haciendo que la funcion deje de ser Pura, ya que en cada llamado tendremos un resultado diferente aunque los argumentos sean iguales!
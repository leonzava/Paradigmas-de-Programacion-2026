const { randomUUID } = require("crypto");

function crearTarea(titulo, descripcion = "", estado = "Pendiente", dificultad = "Facil", vencimiento = null) {
    return {
        id: randomUUID(),
        titulo,
        descripcion,
        estado,
        dificultad,
        creacion: new Date(),
        ultimaEdicion: new Date(),
        vencimiento: vencimiento,
        eliminada: false,
        eliminadaEn: null
    };
}

function agregarTarea(lista, tarea) {
    lista.push(tarea);
}

function eliminarTareaLogica(lista, idTarea) {
    const fechaEliminacion = new Date();

    for (const tarea of lista) {
        if (tarea.id === idTarea) {
            tarea.eliminada = true;
            tarea.eliminadaEn = fechaEliminacion;
            tarea.ultimaEdicion = fechaEliminacion;
        }
    }
}

function obtenerTareasActivas(lista) {
    const activas = [];

    for (const tarea of lista) {
        if (tarea.eliminada === true) {
            // Se omite porque está marcada como eliminada lógicamente
        } else {
            activas.push(tarea);
        }
    }

    return activas;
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

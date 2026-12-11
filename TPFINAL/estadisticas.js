"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calcularPorcentaje = calcularPorcentaje;
exports.contarPorEstado = contarPorEstado;
exports.contarPorDificultad = contarPorDificultad;
exports.obtenerEstadisticas = obtenerEstadisticas;
// Calcula el porcentaje redondeado a 1 decimal.
// Si el total es 0, devuelve 0 para evitar división por cero (NaN).
function calcularPorcentaje(cantidad, total) {
    if (total === 0) {
        return 0;
    }
    else {
        const porcentaje = (cantidad * 100) / total;
        return Number(porcentaje.toFixed(1));
    }
}
// Cuenta cuántas tareas tienen el valor indicado en el campo "estado".
function contarEstado(lista, estadoBuscado) {
    const coincidencias = lista.filter((tarea) => tarea.estado === estadoBuscado);
    return coincidencias.length;
}
// Cuenta cuántas tareas tienen el valor indicado en el campo "dificultad".
function contarDificultad(lista, dificultadBuscada) {
    const coincidencias = lista.filter((tarea) => tarea.dificultad === dificultadBuscada);
    return coincidencias.length;
}
// Devuelve cantidades por estado.
function contarPorEstado(lista) {
    return {
        "Pendiente": contarEstado(lista, "Pendiente"),
        "En Curso": contarEstado(lista, "En Curso"),
        "Terminada": contarEstado(lista, "Terminada"),
        "Cancelada": contarEstado(lista, "Cancelada")
    };
}
// Devuelve cantidades por dificultad.
function contarPorDificultad(lista) {
    return {
        "Facil": contarDificultad(lista, "Facil"),
        "Medio": contarDificultad(lista, "Medio"),
        "Dificil": contarDificultad(lista, "Dificil")
    };
}
// Genera el resumen estadístico completo de la lista recibida.
function obtenerEstadisticas(lista) {
    const total = lista.length;
    const porEstadoCantidad = contarPorEstado(lista);
    const porDificultadCantidad = contarPorDificultad(lista);
    const porEstadoPorcentaje = {
        "Pendiente": calcularPorcentaje(porEstadoCantidad["Pendiente"], total),
        "En Curso": calcularPorcentaje(porEstadoCantidad["En Curso"], total),
        "Terminada": calcularPorcentaje(porEstadoCantidad["Terminada"], total),
        "Cancelada": calcularPorcentaje(porEstadoCantidad["Cancelada"], total)
    };
    const porDificultadPorcentaje = {
        "Facil": calcularPorcentaje(porDificultadCantidad["Facil"], total),
        "Medio": calcularPorcentaje(porDificultadCantidad["Medio"], total),
        "Dificil": calcularPorcentaje(porDificultadCantidad["Dificil"], total)
    };
    return {
        total: total,
        porEstadoCantidad: porEstadoCantidad,
        porEstadoPorcentaje: porEstadoPorcentaje,
        porDificultadCantidad: porDificultadCantidad,
        porDificultadPorcentaje: porDificultadPorcentaje
    };
}

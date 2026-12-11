// Calcula el porcentaje de una cantidad sobre un total.
// Si el total es 0, devolvemos 0 para evitar una división por cero (NaN).
function calcularPorcentaje(cantidad, total) {
    if (total === 0) {
        return 0;
    } else {
        const porcentaje = (cantidad * 100) / total;
        return Number(porcentaje.toFixed(1));
    }
}

// Cuenta cuántas tareas de la lista tienen en el campo "campo" el valor "valor".
// Ejemplo: contarCon(lista, "estado", "Pendiente") cuenta las tareas Pendientes.
// "filter" se queda solo con las tareas que coinciden y ".length" dice cuántas son.
// tarea[campo] sirve para leer un atributo cuyo nombre llega en una variable
// (si campo vale "estado", tarea[campo] es lo mismo que tarea.estado).
// Es PURA: no modifica la lista. Antes cada conteo repetía un for con if / else if; ahora hay una sola función.
function contarCon(lista, campo, valor) {
    const coinciden = lista.filter(tarea => tarea[campo] === valor);
    return coinciden.length;
}

// Cuenta cuántas tareas hay en cada estado.
function contarPorEstado(lista) {
    return {
        "Pendiente": contarCon(lista, "estado", "Pendiente"),
        "En Curso": contarCon(lista, "estado", "En Curso"),
        "Terminada": contarCon(lista, "estado", "Terminada"),
        "Cancelada": contarCon(lista, "estado", "Cancelada")
    };
}

// Cuenta cuántas tareas hay en cada dificultad.
function contarPorDificultad(lista) {
    return {
        "Facil": contarCon(lista, "dificultad", "Facil"),
        "Medio": contarCon(lista, "dificultad", "Medio"),
        "Dificil": contarCon(lista, "dificultad", "Dificil")
    };
}

// Arma un objeto completo con totales, cantidades y porcentajes.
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

module.exports = {
    calcularPorcentaje,
    contarPorEstado,
    contarPorDificultad,
    obtenerEstadisticas
};
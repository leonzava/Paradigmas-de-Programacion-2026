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

// Cuenta cuántas tareas hay en cada estado usando if / else explícitos.
function contarPorEstado(lista) {
    const conteo = {
        "Pendiente": 0,
        "En Curso": 0,
        "Terminada": 0,
        "Cancelada": 0
    };

    for (const tarea of lista) {
        if (tarea.estado === "Pendiente") {
            conteo["Pendiente"] = conteo["Pendiente"] + 1;
        } else if (tarea.estado === "En Curso") {
            conteo["En Curso"] = conteo["En Curso"] + 1;
        } else if (tarea.estado === "Terminada") {
            conteo["Terminada"] = conteo["Terminada"] + 1;
        } else if (tarea.estado === "Cancelada") {
            conteo["Cancelada"] = conteo["Cancelada"] + 1;
        }
    }

    return conteo;
}

// Cuenta cuántas tareas hay en cada dificultad usando if / else explícitos.
function contarPorDificultad(lista) {
    const conteo = {
        "Facil": 0,
        "Medio": 0,
        "Dificil": 0
    };

    for (const tarea of lista) {
        if (tarea.dificultad === "Facil") {
            conteo["Facil"] = conteo["Facil"] + 1;
        } else if (tarea.dificultad === "Medio") {
            conteo["Medio"] = conteo["Medio"] + 1;
        } else if (tarea.dificultad === "Dificil") {
            conteo["Dificil"] = conteo["Dificil"] + 1;
        }
    }

    return conteo;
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
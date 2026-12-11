// Devuelve todas las tareas activas de prioridad alta (dificultad "Dificil").
function obtenerTareasPrioridadAlta(listaActivas) {
    const resultado = [];

    for (const tarea of listaActivas) {
        if (tarea.dificultad === "Dificil") {
            resultado.push(tarea);
        } else {
            // No es de dificultad alta; se omite.
        }
    }

    return resultado;
}

// Extrae palabras significativas (de 4 o más letras) de un texto para buscar coincidencias.
function obtenerPalabrasClave(texto) {
    const palabras = [];

    if (typeof texto !== "string" || texto.trim() === "") {
        return palabras;
    } else {
        const limpias = texto
            .toLowerCase()
            .replace(/[^a-záéíóúüñ0-9\s]/g, " ")
            .split(/\s+/);

        for (const palabra of limpias) {
            if (palabra.length >= 4) {
                palabras.push(palabra);
            }
        }

        return palabras;
    }
}

// Devuelve las tareas activas relacionadas a "tareaBase" (sin incluir a la misma tarea).
// Criterio: comparte al menos una palabra clave del título o comparten estado y dificultad.
function obtenerTareasRelacionadas(listaActivas, tareaBase) {
    const relacionadas = [];
    const palabrasBase = obtenerPalabrasClave(tareaBase.titulo);

    for (const tarea of listaActivas) {
        if (tarea.id === tareaBase.id) {
            // Es la misma tarea de referencia; no la incluimos como "relacionada".
        } else {
            let compartePalabra = false;
            const textoCandidato = (
                String(tarea.titulo) + " " + String(tarea.descripcion)
            ).toLowerCase();

            for (const palabra of palabrasBase) {
                if (textoCandidato.includes(palabra)) {
                    compartePalabra = true;
                }
            }

            const mismoContexto =
                tarea.estado === tareaBase.estado &&
                tarea.dificultad === tareaBase.dificultad;

            if (compartePalabra || mismoContexto) {
                relacionadas.push(tarea);
            }
        }
    }

    return relacionadas;
}

// Devuelve todas las tareas activas cuya fecha de vencimiento ya pasó
// y que todavía no están finalizadas ("Terminada") ni canceladas ("Cancelada").
function obtenerTareasVencidas(listaActivas, fechaReferencia) {
    let ahora;
    if (fechaReferencia) {
        ahora = new Date(fechaReferencia);
    } else {
        ahora = new Date();
    }

    const vencidas = [];

    for (const tarea of listaActivas) {
        if (tarea.vencimiento === null || tarea.vencimiento === undefined) {
            // Sin fecha de vencimiento; no puede estar vencida.
        } else if (tarea.estado === "Terminada" || tarea.estado === "Cancelada") {
            // Ya cerrada o cancelada; no la marcamos como vencida pendiente.
        } else {
            const fechaVenc = new Date(tarea.vencimiento);
            if (fechaVenc.getTime() < ahora.getTime()) {
                vencidas.push(tarea);
            }
        }
    }

    return vencidas;
}

module.exports = {
    obtenerTareasPrioridadAlta,
    obtenerTareasRelacionadas,
    obtenerTareasVencidas
};
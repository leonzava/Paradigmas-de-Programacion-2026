"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.obtenerTareasPrioridadAlta = obtenerTareasPrioridadAlta;
exports.obtenerTareasRelacionadas = obtenerTareasRelacionadas;
exports.obtenerTareasVencidas = obtenerTareasVencidas;
// Función PURA: devuelve todas las tareas activas de prioridad alta (dificultad "Dificil").
function obtenerTareasPrioridadAlta(listaActivas) {
    return listaActivas.filter((tarea) => tarea.esPrioridadAlta());
}
// Extrae palabras significativas (de 4 o más caracteres) de un texto.
function obtenerPalabrasClave(texto) {
    if (typeof texto !== "string") {
        return [];
    }
    else {
        const limpio = texto.trim();
        if (limpio === "") {
            return [];
        }
        else {
            const palabras = limpio
                .toLowerCase()
                .replace(/[^a-záéíóúüñ0-9\s]/g, " ")
                .split(/\s+/);
            return palabras.filter((palabra) => palabra.length >= 4);
        }
    }
}
// Función PURA: devuelve las tareas activas relacionadas a "tareaBase" (sin incluirla a ella misma).
// Relaciona si comparten al menos una palabra clave del título o si comparten estado y dificultad.
function obtenerTareasRelacionadas(listaActivas, tareaBase) {
    const palabrasBase = obtenerPalabrasClave(tareaBase.titulo);
    return listaActivas.filter((tarea) => {
        if (tarea.id === tareaBase.id) {
            return false;
        }
        else {
            const textoCandidato = (String(tarea.titulo) + " " + String(tarea.descripcion)).toLowerCase();
            const compartePalabra = palabrasBase.some((palabra) => {
                return textoCandidato.includes(palabra);
            });
            const mismoContexto = tarea.estado === tareaBase.estado &&
                tarea.dificultad === tareaBase.dificultad;
            if (compartePalabra) {
                return true;
            }
            else if (mismoContexto) {
                return true;
            }
            else {
                return false;
            }
        }
    });
}
// Función PURA: devuelve las tareas activas vencidas respecto de "fechaReferencia" (o la fecha actual).
function obtenerTareasVencidas(listaActivas, fechaReferencia) {
    let ahora;
    if (fechaReferencia !== undefined) {
        ahora = new Date(fechaReferencia);
    }
    else {
        ahora = new Date();
    }
    return listaActivas.filter((tarea) => tarea.estaVencida(ahora));
}

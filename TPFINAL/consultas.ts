import { Tarea } from "./Tarea";

export interface ConsultaTareas {
    ejecutar(activas: Tarea[]): Tarea[];
}
// Función PURA: devuelve todas las tareas activas de prioridad alta (dificultad "Dificil").
export function obtenerTareasPrioridadAlta(listaActivas: Tarea[]): Tarea[] {
    return listaActivas.filter((tarea: Tarea) => tarea.esPrioridadAlta());
}

// Extrae palabras significativas (de 4 o más caracteres) de un texto.
function obtenerPalabrasClave(texto: string): string[] {
    if (typeof texto !== "string") {
        return [];
    } else {
        const limpio = texto.trim();
        if (limpio === "") {
            return [];
        } else {
            const palabras = limpio
                .toLowerCase()
                .replace(/[^a-záéíóúüñ0-9\s]/g, " ")
                .split(/\s+/);

            return palabras.filter((palabra: string) => palabra.length >= 4);
        }
    }
}

// Función PURA: devuelve las tareas activas relacionadas a "tareaBase" (sin incluirla a ella misma).
// Relaciona si comparten al menos una palabra clave del título o si comparten estado y dificultad.
export function obtenerTareasRelacionadas(listaActivas: Tarea[], tareaBase: Tarea): Tarea[] {
    const palabrasBase: string[] = obtenerPalabrasClave(tareaBase.titulo);

    return listaActivas.filter((tarea: Tarea) => {
        if (tarea.id === tareaBase.id) {
            return false;
        } else {
            const textoCandidato = (
                String(tarea.titulo) + " " + String(tarea.descripcion)
            ).toLowerCase();

            const compartePalabra = palabrasBase.some((palabra: string) => {
                return textoCandidato.includes(palabra);
            });

            const mismoContexto =
                tarea.estado === tareaBase.estado &&
                tarea.dificultad === tareaBase.dificultad;

            if (compartePalabra) {
                return true;
            } else if (mismoContexto) {
                return true;
            } else {
                return false;
            }
        }
    });
}

// Función PURA: devuelve las tareas activas vencidas respecto de "fechaReferencia" (o la fecha actual).
export function obtenerTareasVencidas(listaActivas: Tarea[], fechaReferencia?: Date): Tarea[] {
    let ahora: Date;
    if (fechaReferencia !== undefined) {
        ahora = new Date(fechaReferencia);
    } else {
        ahora = new Date();
    }

    return listaActivas.filter((tarea: Tarea) => tarea.estaVencida(ahora));
}
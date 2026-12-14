import { Tarea } from "./Tarea";

/** Forma común de una consulta (declarada, todavía sin uso). */
export interface ConsultaTareas {
    ejecutar(activas: Tarea[]): Tarea[];
}
/**
 * Función pura.
 * @param listaActivas Tareas activas.
 * @returns Las de dificultad "Dificil".
 */
export function obtenerTareasPrioridadAlta(listaActivas: Tarea[]): Tarea[] {
    return listaActivas.filter((tarea: Tarea) => tarea.esPrioridadAlta());
}

/**
 * Función pura.
 * @param texto Texto a separar.
 * @returns Sus palabras de 4 o más letras, en minúscula.
 */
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

/**
 * Relacionadas: contienen una palabra del título base,
 * o tienen el mismo estado y dificultad.
 * Función pura.
 * @param listaActivas Tareas activas.
 * @param tareaBase Tarea de referencia.
 * @returns Las relacionadas, sin la base.
 */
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

/**
 * Filtra las tareas vencidas.
 * Es pura solo si recibe la fecha; si no, usa la hora actual.
 * @param listaActivas Tareas activas.
 * @param fechaReferencia Fecha de comparación.
 * @returns Las vencidas.
 */
export function obtenerTareasVencidas(listaActivas: Tarea[], fechaReferencia?: Date): Tarea[] {
    let ahora: Date;
    if (fechaReferencia !== undefined) {
        ahora = new Date(fechaReferencia);
    } else {
        ahora = new Date();
    }

    return listaActivas.filter((tarea: Tarea) => tarea.estaVencida(ahora));
}
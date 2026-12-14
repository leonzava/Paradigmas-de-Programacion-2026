import { DificultadArchivo, EstadoArchivo, TareaArchivo } from "./tipos";

const DIFICULTADES_VALIDAS: DificultadArchivo[] = [1, 2, 3];
const ESTADOS_VALIDOS: EstadoArchivo[] = [
    "PENDING",
    "IN-PROGRESS",
    "FINISHED",
    "CANCELED"
];

/**
 * Función pura.
 * @param texto Valor a revisar.
 * @returns true si es un texto que representa una fecha.
 */
export function fechaValida(texto: unknown): boolean {
    if (typeof texto !== "string") {
        return false;
    } else if (texto.trim() === "") {
        return false;
    } else {
        const fecha = new Date(texto);
        if (Number.isNaN(fecha.getTime())) {
            return false;
        } else {
            return true;
        }
    }
}

/**
 * Función pura.
 * @param dificultad Valor a revisar.
 * @returns true si es 1, 2 o 3.
 */
export function dificultadValida(dificultad: unknown): dificultad is DificultadArchivo {
    if (typeof dificultad !== "number") {
        return false;
    } else if (DIFICULTADES_VALIDAS.includes(dificultad as DificultadArchivo)) {
        return true;
    } else {
        return false;
    }
}

/**
 * Función pura.
 * @param estado Valor a revisar.
 * @returns true si es un estado permitido.
 */
export function estadoValido(estado: unknown): estado is EstadoArchivo {
    if (typeof estado !== "string") {
        return false;
    } else if (ESTADOS_VALIDOS.includes(estado as EstadoArchivo)) {
        return true;
    } else {
        return false;
    }
}

/**
 * Función pura.
 * @param titulo Valor a revisar.
 * @returns true si no está vacío y tiene hasta 100 caracteres.
 */
export function tituloValido(titulo: unknown): boolean {
    if (typeof titulo !== "string") {
        return false;
    } else if (titulo.trim() === "") {
        return false;
    } else if (titulo.length > 100) {
        return false;
    } else {
        return true;
    }
}

/**
 * Función pura.
 * @param descripcion Valor a revisar.
 * @returns true si es null o un texto de hasta 500 caracteres.
 */
export function descripcionValida(descripcion: unknown): boolean {
    if (descripcion === null) {
        return true;
    } else if (typeof descripcion !== "string") {
        return false;
    } else if (descripcion.length > 500) {
        return false;
    } else {
        return true;
    }
}

/**
 * Revisa todos los campos de un registro del archivo.
 * Función pura.
 * @param tarea Registro a revisar.
 * @returns true si se puede cargar.
 */
export function tareaValida(tarea: unknown): tarea is TareaArchivo {
    if (typeof tarea !== "object" || tarea === null) {
        return false;
    } else {
        const registro = tarea as Record<string, unknown>;

        if (!tituloValido(registro.titulo)) {
            return false;
        } else if (!descripcionValida(registro.descripcion)) {
            return false;
        } else if (!estadoValido(registro.estado)) {
            return false;
        } else if (!dificultadValida(registro.dificultad)) {
            return false;
        } else if (!fechaValida(registro.creacion)) {
            return false;
        } else if (
            registro.ultimaEdicion !== null &&
            registro.ultimaEdicion !== undefined &&
            !fechaValida(registro.ultimaEdicion)
        ) {
            return false;
        } else if (
            registro.vencimiento !== null &&
            registro.vencimiento !== undefined &&
            !fechaValida(registro.vencimiento)
        ) {
            return false;
        } else {
            return true;
        }
    }
}
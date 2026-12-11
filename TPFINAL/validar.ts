import { DificultadArchivo, EstadoArchivo, TareaArchivo } from "./tipos";

const DIFICULTADES_VALIDAS: DificultadArchivo[] = [1, 2, 3];
const ESTADOS_VALIDOS: EstadoArchivo[] = [
    "PENDING",
    "IN-PROGRESS",
    "FINISHED",
    "CANCELED"
];

// Verifica si un texto puede convertirse en una fecha válida.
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

// Verifica si la dificultad del archivo es 1, 2 o 3.
export function dificultadValida(dificultad: unknown): dificultad is DificultadArchivo {
    if (typeof dificultad !== "number") {
        return false;
    } else if (DIFICULTADES_VALIDAS.includes(dificultad as DificultadArchivo)) {
        return true;
    } else {
        return false;
    }
}

// Verifica si el estado del archivo es uno de los estados permitidos en el JSON.
export function estadoValido(estado: unknown): estado is EstadoArchivo {
    if (typeof estado !== "string") {
        return false;
    } else if (ESTADOS_VALIDOS.includes(estado as EstadoArchivo)) {
        return true;
    } else {
        return false;
    }
}

// Verifica que el título sea texto no vacío y de hasta 100 caracteres.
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

// Verifica que la descripción sea null o un texto de hasta 500 caracteres.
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

// Verifica que un objeto leído del archivo cumpla con la estructura mínima válida de TareaArchivo.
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
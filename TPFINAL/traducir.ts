import { randomUUID } from "crypto";
import { Tarea } from "./Tarea";
import {
    DificultadApp,
    DificultadArchivo,
    EstadoApp,
    EstadoArchivo,
    TareaArchivo
} from "./tipos";

const ESTADOS_A_APP: Record<EstadoArchivo, EstadoApp> = {
    "PENDING": "Pendiente",
    "IN-PROGRESS": "En Curso",
    "FINISHED": "Terminada",
    "CANCELED": "Cancelada"
};

const DIFICULTADES_A_APP: Record<DificultadArchivo, DificultadApp> = {
    1: "Facil",
    2: "Medio",
    3: "Dificil"
};

const ESTADOS_A_ARCHIVO: Record<EstadoApp, EstadoArchivo> = {
    "Pendiente": "PENDING",
    "En Curso": "IN-PROGRESS",
    "Terminada": "FINISHED",
    "Cancelada": "CANCELED"
};

const DIFICULTADES_A_ARCHIVO: Record<DificultadApp, DificultadArchivo> = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};

/**
 * Convierte un registro del archivo en una Tarea.
 * Función impura: genera un ID si falta.
 * @param origen Registro ya validado.
 * @returns La tarea.
 */
export function traducirTarea(origen: TareaArchivo): Tarea {
    let id: string;
    if (typeof origen.id === "string" && origen.id.trim() !== "") {
        id = origen.id;
    } else {
        id = randomUUID();
    }

    let descripcion = "";
    if (typeof origen.descripcion === "string") {
        descripcion = origen.descripcion;
    }

    let estado: EstadoApp = "Pendiente";
    if (ESTADOS_A_APP[origen.estado] !== undefined) {
        estado = ESTADOS_A_APP[origen.estado];
    }

    let dificultad: DificultadApp = "Facil";
    if (DIFICULTADES_A_APP[origen.dificultad] !== undefined) {
        dificultad = DIFICULTADES_A_APP[origen.dificultad];
    }

    const creacion = new Date(origen.creacion);

    let ultimaEdicion: Date | null = null;
    if (origen.ultimaEdicion !== null && origen.ultimaEdicion !== undefined) {
        ultimaEdicion = new Date(origen.ultimaEdicion);
    }

    let vencimiento: Date | null = null;
    if (origen.vencimiento !== null && origen.vencimiento !== undefined) {
        vencimiento = new Date(origen.vencimiento);
    }

    let eliminada = false;
    if (origen.eliminada === true) {
        eliminada = true;
    }

    let eliminadaEn: Date | null = null;
    if (origen.eliminadaEn !== null && origen.eliminadaEn !== undefined) {
        eliminadaEn = new Date(origen.eliminadaEn);
    }

    return new Tarea({
        id: id,
        titulo: origen.titulo,
        descripcion: descripcion,
        estado: estado,
        dificultad: dificultad,
        creacion: creacion,
        ultimaEdicion: ultimaEdicion,
        vencimiento: vencimiento,
        eliminada: eliminada,
        eliminadaEn: eliminadaEn
    });
}

/**
 * Función pura.
 * @param numero Número a formatear.
 * @returns El número como texto de al menos dos dígitos.
 */
function dosDigitos(numero: number): string {
    if (numero < 10) {
        return "0" + String(numero);
    } else {
        return String(numero);
    }
}

/**
 * Función pura.
 * @param fecha Fecha a convertir.
 * @returns Texto AAAA-MM-DDTHH:MM:SS en hora local.
 */
function fechaATexto(fecha: Date): string {
    const anio = fecha.getFullYear();
    const mes = dosDigitos(fecha.getMonth() + 1);
    const dia = dosDigitos(fecha.getDate());
    const horas = dosDigitos(fecha.getHours());
    const minutos = dosDigitos(fecha.getMinutes());
    const segundos = dosDigitos(fecha.getSeconds());

    return `${anio}-${mes}-${dia}T${horas}:${minutos}:${segundos}`;
}

/**
 * Convierte una Tarea al formato del archivo.
 * Función impura: genera un ID si falta.
 * @param tarea Tarea a convertir.
 * @returns El registro listo para guardar.
 */
export function traducirParaArchivo(tarea: Tarea): TareaArchivo {
    let id: string;
    if (typeof tarea.id === "string" && tarea.id.trim() !== "") {
        id = tarea.id;
    } else {
        id = randomUUID();
    }

    let descripcion: string | null = null;
    if (typeof tarea.descripcion === "string" && tarea.descripcion.trim() !== "") {
        descripcion = tarea.descripcion;
    }

    const estadoArchivo: EstadoArchivo = ESTADOS_A_ARCHIVO[tarea.estado];
    const dificultadArchivo: DificultadArchivo = DIFICULTADES_A_ARCHIVO[tarea.dificultad];
    const creacionTexto = fechaATexto(new Date(tarea.creacion));

    let ultimaEdicionTexto: string | null = null;
    if (tarea.ultimaEdicion !== null && tarea.ultimaEdicion !== undefined) {
        ultimaEdicionTexto = fechaATexto(new Date(tarea.ultimaEdicion));
    }

    let vencimientoTexto: string | null = null;
    if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
        vencimientoTexto = fechaATexto(new Date(tarea.vencimiento));
    }

    let eliminada = false;
    if (tarea.eliminada === true) {
        eliminada = true;
    }

    let eliminadaEnTexto: string | null = null;
    if (tarea.eliminadaEn !== null && tarea.eliminadaEn !== undefined) {
        eliminadaEnTexto = fechaATexto(new Date(tarea.eliminadaEn));
    }

    return {
        id: id,
        titulo: tarea.titulo,
        descripcion: descripcion,
        estado: estadoArchivo,
        creacion: creacionTexto,
        ultimaEdicion: ultimaEdicionTexto,
        vencimiento: vencimientoTexto,
        dificultad: dificultadArchivo,
        eliminada: eliminada,
        eliminadaEn: eliminadaEnTexto
    };
}
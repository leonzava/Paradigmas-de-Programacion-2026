const { randomUUID } = require("crypto");

// Tablas de traducción: del idioma del archivo al idioma de la app.
const ESTADOS = {
    "PENDING": "Pendiente",
    "IN-PROGRESS": "En Curso",
    "FINISHED": "Terminada",
    "CANCELED": "Cancelada"
};

const DIFICULTADES = {
    1: "Facil",
    2: "Medio",
    3: "Dificil"
};

// Tablas inversas: del idioma de la app al idioma del archivo.
const ESTADOS_A_ARCHIVO = {
    "Pendiente": "PENDING",
    "En Curso": "IN-PROGRESS",
    "Terminada": "FINISHED",
    "Cancelada": "CANCELED"
};

const DIFICULTADES_A_ARCHIVO = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};

// ---------- IDA: del archivo a la app ----------
// Convierte un objeto leído desde el JSON al formato que usa la app en memoria.
function traducirTarea(tarea) {
    let id;
    if (typeof tarea.id === "string" && tarea.id.trim() !== "") {
        id = tarea.id;
    } else {
        id = randomUUID();
    }

    let descripcion = "";
    if (tarea.descripcion !== null && tarea.descripcion !== undefined) {
        descripcion = tarea.descripcion;
    }

    let ultimaEdicion = null;
    if (tarea.ultimaEdicion !== null && tarea.ultimaEdicion !== undefined) {
        ultimaEdicion = new Date(tarea.ultimaEdicion);
    }

    let vencimiento = null;
    if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
        vencimiento = new Date(tarea.vencimiento);
    }

    let eliminada = false;
    if (tarea.eliminada === true) {
        eliminada = true;
    }

    let eliminadaEn = null;
    if (tarea.eliminadaEn !== null && tarea.eliminadaEn !== undefined) {
        eliminadaEn = new Date(tarea.eliminadaEn);
    }

    return {
        id: id,
        titulo: tarea.titulo,
        descripcion: descripcion,
        estado: ESTADOS[tarea.estado],
        dificultad: DIFICULTADES[tarea.dificultad],
        creacion: new Date(tarea.creacion),
        ultimaEdicion: ultimaEdicion,
        vencimiento: vencimiento,
        eliminada: eliminada,
        eliminadaEn: eliminadaEn
    };
}

// ---------- VUELTA: de la app al archivo ----------

// Agrega un cero adelante si el número tiene un solo dígito: 5 -> "05".
function dosDigitos(numero) {
    if (numero < 10) {
        return "0" + String(numero);
    } else {
        return String(numero);
    }
}

// Convierte un Date al texto del archivo: "2025-10-02T10:30:00" (en hora local, sin "Z").
function fechaATexto(fecha) {
    return fecha.getFullYear() + "-" +
        dosDigitos(fecha.getMonth() + 1) + "-" +
        dosDigitos(fecha.getDate()) + "T" +
        dosDigitos(fecha.getHours()) + ":" +
        dosDigitos(fecha.getMinutes()) + ":" +
        dosDigitos(fecha.getSeconds());
}

// Recibe una tarea de la app y devuelve la misma tarea con el formato del archivo.
function traducirParaArchivo(tarea) {
    let id;
    if (typeof tarea.id === "string" && tarea.id.trim() !== "") {
        id = tarea.id;
    } else {
        id = randomUUID();
    }

    let descripcion = null;
    if (tarea.descripcion !== "") {
        descripcion = tarea.descripcion;
    }

    let ultimaEdicion = null;
    if (tarea.ultimaEdicion !== null && tarea.ultimaEdicion !== undefined) {
        ultimaEdicion = fechaATexto(new Date(tarea.ultimaEdicion));
    }

    let vencimiento = null;
    if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
        vencimiento = fechaATexto(new Date(tarea.vencimiento));
    }

    let eliminada = false;
    if (tarea.eliminada === true) {
        eliminada = true;
    }

    let eliminadaEn = null;
    if (tarea.eliminadaEn !== null && tarea.eliminadaEn !== undefined) {
        eliminadaEn = fechaATexto(new Date(tarea.eliminadaEn));
    }

    return {
        id: id,
        titulo: tarea.titulo,
        descripcion: descripcion,
        estado: ESTADOS_A_ARCHIVO[tarea.estado],
        creacion: fechaATexto(new Date(tarea.creacion)),
        ultimaEdicion: ultimaEdicion,
        vencimiento: vencimiento,
        dificultad: DIFICULTADES_A_ARCHIVO[tarea.dificultad],
        eliminada: eliminada,
        eliminadaEn: eliminadaEn
    };
}

module.exports = { traducirTarea, traducirParaArchivo };
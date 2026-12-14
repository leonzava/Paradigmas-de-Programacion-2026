"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.traducirTarea = traducirTarea;
exports.traducirParaArchivo = traducirParaArchivo;
const crypto_1 = require("crypto");
const Tarea_1 = require("./Tarea");
const ESTADOS_A_APP = {
    "PENDING": "Pendiente",
    "IN-PROGRESS": "En Curso",
    "FINISHED": "Terminada",
    "CANCELED": "Cancelada"
};
const DIFICULTADES_A_APP = {
    1: "Facil",
    2: "Medio",
    3: "Dificil"
};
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
// IDA: convierte un objeto TareaArchivo leído del JSON en una instancia de Tarea para la app.
function traducirTarea(origen) {
    let id;
    if (typeof origen.id === "string" && origen.id.trim() !== "") {
        id = origen.id;
    }
    else {
        id = (0, crypto_1.randomUUID)();
    }
    let descripcion = "";
    if (typeof origen.descripcion === "string") {
        descripcion = origen.descripcion;
    }
    let estado = "Pendiente";
    if (ESTADOS_A_APP[origen.estado] !== undefined) {
        estado = ESTADOS_A_APP[origen.estado];
    }
    let dificultad = "Facil";
    if (DIFICULTADES_A_APP[origen.dificultad] !== undefined) {
        dificultad = DIFICULTADES_A_APP[origen.dificultad];
    }
    const creacion = new Date(origen.creacion);
    let ultimaEdicion = null;
    if (origen.ultimaEdicion !== null && origen.ultimaEdicion !== undefined) {
        ultimaEdicion = new Date(origen.ultimaEdicion);
    }
    let vencimiento = null;
    if (origen.vencimiento !== null && origen.vencimiento !== undefined) {
        vencimiento = new Date(origen.vencimiento);
    }
    let eliminada = false;
    if (origen.eliminada === true) {
        eliminada = true;
    }
    let eliminadaEn = null;
    if (origen.eliminadaEn !== null && origen.eliminadaEn !== undefined) {
        eliminadaEn = new Date(origen.eliminadaEn);
    }
    return new Tarea_1.Tarea({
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
// Agrega un cero adelante cuando un número tiene un solo dígito (por ejemplo: 5 -> "05").
function dosDigitos(numero) {
    if (numero < 10) {
        return "0" + String(numero);
    }
    else {
        return String(numero);
    }
}
// Convierte una Date en texto local formato AAAA-MM-DDTHH:MM:SS sin sufijo Z.
function fechaATexto(fecha) {
    const anio = fecha.getFullYear();
    const mes = dosDigitos(fecha.getMonth() + 1);
    const dia = dosDigitos(fecha.getDate());
    const horas = dosDigitos(fecha.getHours());
    const minutos = dosDigitos(fecha.getMinutes());
    const segundos = dosDigitos(fecha.getSeconds());
    return `${anio}-${mes}-${dia}T${horas}:${minutos}:${segundos}`;
}
// VUELTA: convierte una instancia de Tarea al formato plano listo para serializar en JSON.
function traducirParaArchivo(tarea) {
    let id;
    if (typeof tarea.id === "string" && tarea.id.trim() !== "") {
        id = tarea.id;
    }
    else {
        id = (0, crypto_1.randomUUID)();
    }
    let descripcion = null;
    if (typeof tarea.descripcion === "string" && tarea.descripcion.trim() !== "") {
        descripcion = tarea.descripcion;
    }
    const estadoArchivo = ESTADOS_A_ARCHIVO[tarea.estado];
    const dificultadArchivo = DIFICULTADES_A_ARCHIVO[tarea.dificultad];
    const creacionTexto = fechaATexto(new Date(tarea.creacion));
    let ultimaEdicionTexto = null;
    if (tarea.ultimaEdicion !== null && tarea.ultimaEdicion !== undefined) {
        ultimaEdicionTexto = fechaATexto(new Date(tarea.ultimaEdicion));
    }
    let vencimientoTexto = null;
    if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
        vencimientoTexto = fechaATexto(new Date(tarea.vencimiento));
    }
    let eliminada = false;
    if (tarea.eliminada === true) {
        eliminada = true;
    }
    let eliminadaEnTexto = null;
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

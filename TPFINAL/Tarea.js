"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
const crypto_1 = require("crypto");
// Clase que representa una tarea dentro de la aplicación y encapsula sus reglas.
class Tarea {
    constructor(datos) {
        if (typeof datos.id === "string" && datos.id.trim() !== "") {
            this.id = datos.id;
        }
        else {
            this.id = (0, crypto_1.randomUUID)();
        }
        this.titulo = datos.titulo;
        if (datos.descripcion !== undefined) {
            this.descripcion = datos.descripcion;
        }
        else {
            this.descripcion = "";
        }
        if (datos.estado !== undefined) {
            this.estado = datos.estado;
        }
        else {
            this.estado = "Pendiente";
        }
        if (datos.dificultad !== undefined) {
            this.dificultad = datos.dificultad;
        }
        else {
            this.dificultad = "Facil";
        }
        if (datos.creacion !== undefined) {
            this.creacion = datos.creacion;
        }
        else {
            this.creacion = new Date();
        }
        if (datos.ultimaEdicion !== undefined) {
            this.ultimaEdicion = datos.ultimaEdicion;
        }
        else {
            this.ultimaEdicion = new Date();
        }
        if (datos.vencimiento !== undefined) {
            this.vencimiento = datos.vencimiento;
        }
        else {
            this.vencimiento = null;
        }
        if (datos.eliminada !== undefined) {
            this.eliminada = datos.eliminada;
        }
        else {
            this.eliminada = false;
        }
        if (datos.eliminadaEn !== undefined) {
            this.eliminadaEn = datos.eliminadaEn;
        }
        else {
            this.eliminadaEn = null;
        }
    }
    // Método PURO: indica si la tarea no fue eliminada lógicamente.
    estaActiva() {
        if (this.eliminada === false) {
            return true;
        }
        else {
            return false;
        }
    }
    // Método PURO: en este TP, prioridad alta equivale a dificultad "Dificil".
    esPrioridadAlta() {
        if (this.dificultad === "Dificil") {
            return true;
        }
        else {
            return false;
        }
    }
    // Método PURO: evalúa si la tarea está vencida respecto de una fecha "ahora" recibida.
    estaVencida(ahora) {
        if (this.vencimiento === null || this.vencimiento === undefined) {
            return false;
        }
        else if (this.estado === "Terminada" || this.estado === "Cancelada") {
            return false;
        }
        else {
            const fechaVenc = new Date(this.vencimiento);
            const tiempoVenc = fechaVenc.getTime();
            const tiempoAhora = ahora.getTime();
            if (isNaN(tiempoVenc) || isNaN(tiempoAhora)) {
                return false;
            }
            else if (tiempoVenc < tiempoAhora) {
                return true;
            }
            else {
                return false;
            }
        }
    }
    // Método IMPURO: marca la tarea como eliminada lógicamente y actualiza sus marcas de tiempo.
    eliminar() {
        const ahora = new Date();
        this.eliminada = true;
        this.eliminadaEn = ahora;
        this.ultimaEdicion = ahora;
    }
}
exports.Tarea = Tarea;

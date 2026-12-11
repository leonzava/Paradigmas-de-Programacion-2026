"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
const crypto_1 = require("crypto");
// Clase que representa una tarea y protege el cambio de sus datos internos.
class Tarea {
    constructor(datos) {
        if (typeof datos.id === "string" && datos.id.trim() !== "") {
            this._id = datos.id;
        }
        else {
            this._id = (0, crypto_1.randomUUID)();
        }
        this._titulo = datos.titulo;
        if (datos.descripcion !== undefined) {
            this._descripcion = datos.descripcion;
        }
        else {
            this._descripcion = "";
        }
        if (datos.estado !== undefined) {
            this._estado = datos.estado;
        }
        else {
            this._estado = "Pendiente";
        }
        if (datos.dificultad !== undefined) {
            this._dificultad = datos.dificultad;
        }
        else {
            this._dificultad = "Facil";
        }
        if (datos.creacion !== undefined) {
            this._creacion = datos.creacion;
        }
        else {
            this._creacion = new Date();
        }
        if (datos.ultimaEdicion !== undefined) {
            this._ultimaEdicion = datos.ultimaEdicion;
        }
        else {
            this._ultimaEdicion = new Date();
        }
        if (datos.vencimiento !== undefined) {
            this._vencimiento = datos.vencimiento;
        }
        else {
            this._vencimiento = null;
        }
        if (datos.eliminada !== undefined) {
            this._eliminada = datos.eliminada;
        }
        else {
            this._eliminada = false;
        }
        if (datos.eliminadaEn !== undefined) {
            this._eliminadaEn = datos.eliminadaEn;
        }
        else {
            this._eliminadaEn = null;
        }
    }
    // --- Getters: lectura controlada desde otros módulos ---
    get id() {
        return this._id;
    }
    get titulo() {
        return this._titulo;
    }
    get descripcion() {
        return this._descripcion;
    }
    get estado() {
        return this._estado;
    }
    get dificultad() {
        return this._dificultad;
    }
    get creacion() {
        return this._creacion;
    }
    get ultimaEdicion() {
        return this._ultimaEdicion;
    }
    get vencimiento() {
        return this._vencimiento;
    }
    get eliminada() {
        return this._eliminada;
    }
    get eliminadaEn() {
        return this._eliminadaEn;
    }
    // --- Métodos que modifican estado y actualizan ultimaEdicion ---
    cambiarTitulo(nuevoTitulo) {
        const limpio = nuevoTitulo.trim();
        if (limpio !== "") {
            this._titulo = limpio;
            this._ultimaEdicion = new Date();
        }
    }
    cambiarDescripcion(nuevaDescripcion) {
        this._descripcion = nuevaDescripcion;
        this._ultimaEdicion = new Date();
    }
    cambiarEstado(nuevoEstado) {
        this._estado = nuevoEstado;
        this._ultimaEdicion = new Date();
    }
    cambiarDificultad(nuevaDificultad) {
        this._dificultad = nuevaDificultad;
        this._ultimaEdicion = new Date();
    }
    cambiarVencimiento(nuevoVencimiento) {
        this._vencimiento = nuevoVencimiento;
        this._ultimaEdicion = new Date();
    }
    // --- Consultas y eliminación lógica ---
    // Método PURO: indica si la tarea no fue eliminada lógicamente.
    estaActiva() {
        if (this._eliminada === false) {
            return true;
        }
        else {
            return false;
        }
    }
    // Método PURO: prioridad alta equivale a dificultad "Dificil".
    esPrioridadAlta() {
        if (this._dificultad === "Dificil") {
            return true;
        }
        else {
            return false;
        }
    }
    // Método PURO: evalúa si la tarea está vencida respecto de una fecha "ahora" recibida.
    estaVencida(ahora) {
        if (this._vencimiento === null || this._vencimiento === undefined) {
            return false;
        }
        else if (this._estado === "Terminada" || this._estado === "Cancelada") {
            return false;
        }
        else {
            const fechaVenc = new Date(this._vencimiento);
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
    // Método IMPURO: marca la tarea como eliminada lógicamente y actualiza marcas de tiempo.
    eliminar() {
        const ahora = new Date();
        this._eliminada = true;
        this._eliminadaEn = ahora;
        this._ultimaEdicion = ahora;
    }
}
exports.Tarea = Tarea;

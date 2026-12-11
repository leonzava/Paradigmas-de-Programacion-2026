import { randomUUID } from "crypto";
import { DatosTarea, DificultadApp, EstadoApp } from "./tipos";

// Clase que representa una tarea dentro de la aplicación y encapsula sus reglas.
export class Tarea {
    public id: string;
    public titulo: string;
    public descripcion: string;
    public estado: EstadoApp;
    public dificultad: DificultadApp;
    public creacion: Date;
    public ultimaEdicion: Date | null;
    public vencimiento: Date | null;
    public eliminada: boolean;
    public eliminadaEn: Date | null;

    constructor(datos: DatosTarea) {
        if (typeof datos.id === "string" && datos.id.trim() !== "") {
            this.id = datos.id;
        } else {
            this.id = randomUUID();
        }

        this.titulo = datos.titulo;

        if (datos.descripcion !== undefined) {
            this.descripcion = datos.descripcion;
        } else {
            this.descripcion = "";
        }

        if (datos.estado !== undefined) {
            this.estado = datos.estado;
        } else {
            this.estado = "Pendiente";
        }

        if (datos.dificultad !== undefined) {
            this.dificultad = datos.dificultad;
        } else {
            this.dificultad = "Facil";
        }

        if (datos.creacion !== undefined) {
            this.creacion = datos.creacion;
        } else {
            this.creacion = new Date();
        }

        if (datos.ultimaEdicion !== undefined) {
            this.ultimaEdicion = datos.ultimaEdicion;
        } else {
            this.ultimaEdicion = new Date();
        }

        if (datos.vencimiento !== undefined) {
            this.vencimiento = datos.vencimiento;
        } else {
            this.vencimiento = null;
        }

        if (datos.eliminada !== undefined) {
            this.eliminada = datos.eliminada;
        } else {
            this.eliminada = false;
        }

        if (datos.eliminadaEn !== undefined) {
            this.eliminadaEn = datos.eliminadaEn;
        } else {
            this.eliminadaEn = null;
        }
    }

    // Método PURO: indica si la tarea no fue eliminada lógicamente.
    public estaActiva(): boolean {
        if (this.eliminada === false) {
            return true;
        } else {
            return false;
        }
    }

    // Método PURO: en este TP, prioridad alta equivale a dificultad "Dificil".
    public esPrioridadAlta(): boolean {
        if (this.dificultad === "Dificil") {
            return true;
        } else {
            return false;
        }
    }

    // Método PURO: evalúa si la tarea está vencida respecto de una fecha "ahora" recibida.
    public estaVencida(ahora: Date): boolean {
        if (this.vencimiento === null || this.vencimiento === undefined) {
            return false;
        } else if (this.estado === "Terminada" || this.estado === "Cancelada") {
            return false;
        } else {
            const fechaVenc = new Date(this.vencimiento);
            const tiempoVenc = fechaVenc.getTime();
            const tiempoAhora = ahora.getTime();

            if (isNaN(tiempoVenc) || isNaN(tiempoAhora)) {
                return false;
            } else if (tiempoVenc < tiempoAhora) {
                return true;
            } else {
                return false;
            }
        }
    }

    // Método IMPURO: marca la tarea como eliminada lógicamente y actualiza sus marcas de tiempo.
    public eliminar(): void {
        const ahora = new Date();
        this.eliminada = true;
        this.eliminadaEn = ahora;
        this.ultimaEdicion = ahora;
    }
}
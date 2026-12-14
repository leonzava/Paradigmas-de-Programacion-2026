import { randomUUID } from "crypto";
import { DatosTarea, DificultadApp, EstadoApp } from "./tipos";

/** Una tarea. Sus datos son privados y se cambian mediante métodos. */
export class Tarea {
    private _id: string;
    private _titulo: string;
    private _descripcion: string;
    private _estado: EstadoApp;
    private _dificultad: DificultadApp;
    private _creacion: Date;
    private _ultimaEdicion: Date | null;
    private _vencimiento: Date | null;
    private _eliminada: boolean;
    private _eliminadaEn: Date | null;

/**
 * Crea una tarea y completa con valores por defecto lo que falte.
 * @param datos Datos iniciales.*/  

    constructor(datos: DatosTarea) {
        if (typeof datos.id === "string" && datos.id.trim() !== "") {
            this._id = datos.id;
        } else {
            this._id = randomUUID();
        }

        this._titulo = datos.titulo;

        if (datos.descripcion !== undefined) {
            this._descripcion = datos.descripcion;
        } else {
            this._descripcion = "";
        }

        if (datos.estado !== undefined) {
            this._estado = datos.estado;
        } else {
            this._estado = "Pendiente";
        }

        if (datos.dificultad !== undefined) {
            this._dificultad = datos.dificultad;
        } else {
            this._dificultad = "Facil";
        }

        if (datos.creacion !== undefined) {
            this._creacion = datos.creacion;
        } else {
            this._creacion = new Date();
        }

        if (datos.ultimaEdicion !== undefined) {
            this._ultimaEdicion = datos.ultimaEdicion;
        } else {
            this._ultimaEdicion = new Date();
        }

        if (datos.vencimiento !== undefined) {
            this._vencimiento = datos.vencimiento;
        } else {
            this._vencimiento = null;
        }

        if (datos.eliminada !== undefined) {
            this._eliminada = datos.eliminada;
        } else {
            this._eliminada = false;
        }

        if (datos.eliminadaEn !== undefined) {
            this._eliminadaEn = datos.eliminadaEn;
        } else {
            this._eliminadaEn = null;
        }
    }

/** @returns El identificador único. */
    public get id(): string {
        return this._id;
    }

/** @returns El título de la tarea. */
    public get titulo(): string {
        return this._titulo;
    }

/** @returns La descripción de la tarea. */
    public get descripcion(): string {
        return this._descripcion;
    }

/** @returns El estado de la tarea. */
    public get estado(): EstadoApp {
        return this._estado;
    }

/** @returns La dificultad de la tarea. */
    public get dificultad(): DificultadApp {
        return this._dificultad;
    }

/** @returns La fecha de creación de la tarea. */
    public get creacion(): Date {
        return this._creacion;
    }

/** @returns La fecha de la última edición de la tarea. */
    public get ultimaEdicion(): Date | null {
        return this._ultimaEdicion;
    }

/** @returns La fecha de vencimiento de la tarea. */
    public get vencimiento(): Date | null {
        return this._vencimiento;
    }

/** @returns Indica si la tarea está eliminada. */
    public get eliminada(): boolean {
        return this._eliminada;
    }

/** @returns La fecha en que la tarea fue eliminada. */
    public get eliminadaEn(): Date | null {
        return this._eliminadaEn;
    }

/**
 * Cambia el título si el nuevo no está vacío.
 * @param nuevoTitulo Título nuevo.
 */
    public cambiarTitulo(nuevoTitulo: string): void {

        const limpio = nuevoTitulo.trim();
        if (limpio !== "") {
            this._titulo = limpio;
            this._ultimaEdicion = new Date();
        }
    }

/**
 * Cambia la descripción y registra la edición.
 * @param nuevaDescripcion Texto nuevo.
 */

    public cambiarDescripcion(nuevaDescripcion: string): void {

        this._descripcion = nuevaDescripcion;
        this._ultimaEdicion = new Date();
    }

    public cambiarEstado(nuevoEstado: EstadoApp): void {
        this._estado = nuevoEstado;
        this._ultimaEdicion = new Date();
    }

/**
 * Cambia la dificultad y registra la edición.
 * @param nuevaDificultad Dificultad nueva.
 */

    public cambiarDificultad(nuevaDificultad: DificultadApp): void {
        this._dificultad = nuevaDificultad;
        this._ultimaEdicion = new Date();
    }
/**
 * Cambia o quita el vencimiento y registra la edición.
 * @param nuevoVencimiento Fecha nueva, o null para quitarla.
 */

    public cambiarVencimiento(nuevoVencimiento: Date | null): void {
        this._vencimiento = nuevoVencimiento;
        this._ultimaEdicion = new Date();
    }
/** @returns true si la tarea no fue eliminada. */

    // --- Consultas y eliminación lógica ---

    // Método PURO: indica si la tarea no fue eliminada lógicamente.
    public estaActiva(): boolean {
        if (this._eliminada === false) {
            return true;
        } else {
            return false;
        }
    }

/** @returns true si la dificultad es "Dificil". */

    // Método PURO: prioridad alta equivale a dificultad "Dificil".
    public esPrioridadAlta(): boolean {
        if (this._dificultad === "Dificil") {
            return true;
        } else {
            return false;
        }
    }
/**
 * Indica si venció. Las terminadas y canceladas no vencen.
 * @param ahora Fecha contra la que se compara.
 * @returns true si está vencida.
 */
    // Método PURO: evalúa si la tarea está vencida respecto de una fecha "ahora" recibida.
    public estaVencida(ahora: Date): boolean {
        if (this._vencimiento === null || this._vencimiento === undefined) {
            return false;
        } else if (this._estado === "Terminada" || this._estado === "Cancelada") {
            return false;
        } else {
            const fechaVenc = new Date(this._vencimiento);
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

    // Método IMPURO: marca la tarea como eliminada lógicamente y actualiza marcas de tiempo.
    public eliminar(): void {
        const ahora = new Date();
        this._eliminada = true;
        this._eliminadaEn = ahora;
        this._ultimaEdicion = ahora;
    }
}
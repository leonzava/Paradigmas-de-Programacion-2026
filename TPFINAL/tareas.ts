import { Tarea } from "./Tarea";
import { DificultadApp, EstadoApp } from "./tipos";

/** Arreglo principal de tareas cargadas en memoria durante la ejecución. */
export const listaDeTareas: Tarea[] = [];

/**
 * Crea una tarea nueva.
 * Función impura: genera un ID y fechas que cambian en cada llamada.
 * @param titulo Título.
 * @param descripcion Descripción opcional.
 * @param estado Estado inicial.
 * @param dificultad Dificultad inicial.
 * @param vencimiento Fecha límite, o null.
 * @returns La tarea creada.
 */
export function crearTarea(
    titulo: string,
    descripcion: string = "",
    estado: EstadoApp = "Pendiente",
    dificultad: DificultadApp = "Facil",
    vencimiento: Date | null = null
): Tarea {
    return new Tarea({
        titulo: titulo,
        descripcion: descripcion,
        estado: estado,
        dificultad: dificultad,
        vencimiento: vencimiento
    });
}

/**
 * Agrega una tarea al final de la lista.
 * Función impura: modifica la lista recibida.
 * @param lista Lista a modificar.
 * @param tarea Tarea a agregar.
 */
export function agregarTarea(lista: Tarea[], tarea: Tarea): void {
    lista.push(tarea);
}

/**
 * Busca una tarea por id y la elimina lógicamente.
 * Función impura: modifica la tarea encontrada.
 * @param lista Lista donde buscar.
 * @param idTarea Identificador.
 * @returns true si la encontró.
 */
export function eliminarTareaLogica(lista: Tarea[], idTarea: string): boolean {
    const encontrada = lista.find((tarea: Tarea) => tarea.id === idTarea);

    if (encontrada === undefined) {
        return false;
    } else {
        encontrada.eliminar();
        return true;
    }
}

/**
 * Filtra las tareas no eliminadas.
 * Función pura: devuelve una lista nueva sin cambiar la original.
 * @param lista Todas las tareas.
 * @returns Las tareas activas.
 */
export function obtenerTareasActivas(lista: Tarea[]): Tarea[] {
    return lista.filter((tarea: Tarea) => tarea.estaActiva());
}
import { Tarea } from "./Tarea";
import { DificultadApp, EstadoApp } from "./tipos";

// Arreglo principal de tareas cargadas en memoria durante la ejecución.
export const listaDeTareas: Tarea[] = [];

// Crea una nueva instancia de Tarea con valores por defecto explícitos.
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

// Función IMPURA: agrega una tarea a la lista recibida.
export function agregarTarea(lista: Tarea[], tarea: Tarea): void {
    lista.push(tarea);
}

// Función IMPURA: busca la tarea por id y la marca como eliminada lógicamente.
export function eliminarTareaLogica(lista: Tarea[], idTarea: string): boolean {
    const encontrada = lista.find((tarea: Tarea) => tarea.id === idTarea);

    if (encontrada === undefined) {
        return false;
    } else {
        encontrada.eliminar();
        return true;
    }
}

// Función PURA: devuelve una lista nueva solo con las tareas no eliminadas lógicamente.
export function obtenerTareasActivas(lista: Tarea[]): Tarea[] {
    return lista.filter((tarea: Tarea) => tarea.estaActiva());
}
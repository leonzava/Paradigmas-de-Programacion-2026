import { Tarea } from "./Tarea";
import { DificultadApp, EstadisticasTareas, EstadoApp } from "./tipos";

// Calcula el porcentaje redondeado a 1 decimal.
// Si el total es 0, devuelve 0 para evitar división por cero (NaN).
export function calcularPorcentaje(cantidad: number, total: number): number {
    if (total === 0) {
        return 0;
    } else {
        const porcentaje = (cantidad * 100) / total;
        return Number(porcentaje.toFixed(1));
    }
}

// Cuenta cuántas tareas tienen el valor indicado en el campo "estado".
function contarEstado(lista: Tarea[], estadoBuscado: EstadoApp): number {
    const coincidencias = lista.filter((tarea: Tarea) => tarea.estado === estadoBuscado);
    return coincidencias.length;
}

// Cuenta cuántas tareas tienen el valor indicado en el campo "dificultad".
function contarDificultad(lista: Tarea[], dificultadBuscada: DificultadApp): number {
    const coincidencias = lista.filter((tarea: Tarea) => tarea.dificultad === dificultadBuscada);
    return coincidencias.length;
}

// Devuelve cantidades por estado.
export function contarPorEstado(lista: Tarea[]): Record<EstadoApp, number> {
    return {
        "Pendiente": contarEstado(lista, "Pendiente"),
        "En Curso": contarEstado(lista, "En Curso"),
        "Terminada": contarEstado(lista, "Terminada"),
        "Cancelada": contarEstado(lista, "Cancelada")
    };
}

// Devuelve cantidades por dificultad.
export function contarPorDificultad(lista: Tarea[]): Record<DificultadApp, number> {
    return {
        "Facil": contarDificultad(lista, "Facil"),
        "Medio": contarDificultad(lista, "Medio"),
        "Dificil": contarDificultad(lista, "Dificil")
    };
}

// Genera el resumen estadístico completo de la lista recibida.
export function obtenerEstadisticas(lista: Tarea[]): EstadisticasTareas {
    const total: number = lista.length;
    const porEstadoCantidad: Record<EstadoApp, number> = contarPorEstado(lista);
    const porDificultadCantidad: Record<DificultadApp, number> = contarPorDificultad(lista);

    const porEstadoPorcentaje: Record<EstadoApp, number> = {
        "Pendiente": calcularPorcentaje(porEstadoCantidad["Pendiente"], total),
        "En Curso": calcularPorcentaje(porEstadoCantidad["En Curso"], total),
        "Terminada": calcularPorcentaje(porEstadoCantidad["Terminada"], total),
        "Cancelada": calcularPorcentaje(porEstadoCantidad["Cancelada"], total)
    };

    const porDificultadPorcentaje: Record<DificultadApp, number> = {
        "Facil": calcularPorcentaje(porDificultadCantidad["Facil"], total),
        "Medio": calcularPorcentaje(porDificultadCantidad["Medio"], total),
        "Dificil": calcularPorcentaje(porDificultadCantidad["Dificil"], total)
    };

    return {
        total: total,
        porEstadoCantidad: porEstadoCantidad,
        porEstadoPorcentaje: porEstadoPorcentaje,
        porDificultadCantidad: porDificultadCantidad,
        porDificultadPorcentaje: porDificultadPorcentaje
    };
}
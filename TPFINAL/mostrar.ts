import { Tarea } from "./Tarea";
import { DificultadApp, EstadisticasTareas } from "./tipos";

// Devuelve una representación visual de estrellas según la dificultad de la tarea.
function obtenerIconoDificultad(dificultad: DificultadApp): string {
    if (dificultad === "Medio") {
        return "★★☆";
    } else if (dificultad === "Dificil") {
        return "★★★";
    } else {
        return "★☆☆";
    }
}

// Imprime una lista numerada de títulos de tareas.
export function recorrerTareas(lista: Tarea[]): void {
    if (lista.length === 0) {
        console.log("No hay tareas para mostrar.");
    } else {
        lista.forEach((tarea: Tarea, index: number) => {
            console.log(`[${index + 1}] ${tarea.titulo}`);
        });
    }
}

// Imprime el detalle completo de una tarea con validaciones explícitas para campos opcionales o fechas.
export function mostrarDetalle(tarea: Tarea): void {
    let descripcionTexto: string;
    if (typeof tarea.descripcion === "string" && tarea.descripcion.trim() !== "") {
        descripcionTexto = tarea.descripcion;
    } else {
        descripcionTexto = "Sin datos";
    }

    let vencimientoTexto: string;
    if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
        const fechaVenc = new Date(tarea.vencimiento);
        if (!Number.isNaN(fechaVenc.getTime())) {
            vencimientoTexto = fechaVenc.toLocaleDateString("es-AR");
        } else {
            vencimientoTexto = "Sin datos";
        }
    } else {
        vencimientoTexto = "Sin datos";
    }

    let creacionTexto: string;
    if (tarea.creacion !== null && tarea.creacion !== undefined) {
        const fechaCreacion = new Date(tarea.creacion);
        if (!Number.isNaN(fechaCreacion.getTime())) {
            creacionTexto = fechaCreacion.toLocaleDateString("es-AR");
        } else {
            creacionTexto = "Sin datos";
        }
    } else {
        creacionTexto = "Sin datos";
    }

    const dificultadIcono: string = obtenerIconoDificultad(tarea.dificultad);

    console.log("\n--- Detalle de la tarea ---");
    console.log(`Título:         ${tarea.titulo}`);
    console.log(`Descripción:    ${descripcionTexto}`);
    console.log(`Estado:         ${tarea.estado}`);
    console.log(`Dificultad:     ${dificultadIcono} (${tarea.dificultad})`);
    console.log(`Vencimiento:    ${vencimientoTexto}`);
    console.log(`Creación:       ${creacionTexto}`);
    console.log("----------------------------\n");
}

// Imprime el resumen estadístico de tareas activas.
export function mostrarEstadisticas(stats: EstadisticasTareas): void {
    console.log("\n=== ESTADÍSTICAS DE TAREAS ACTIVAS ===");
    console.log("Total de tareas: " + stats.total);

    console.log("\n-- Por estado --");
    console.log(
        "Pendiente: " +
            stats.porEstadoCantidad["Pendiente"] +
            " (" +
            stats.porEstadoPorcentaje["Pendiente"] +
            "%)"
    );
    console.log(
        "En Curso: " +
            stats.porEstadoCantidad["En Curso"] +
            " (" +
            stats.porEstadoPorcentaje["En Curso"] +
            "%)"
    );
    console.log(
        "Terminada: " +
            stats.porEstadoCantidad["Terminada"] +
            " (" +
            stats.porEstadoPorcentaje["Terminada"] +
            "%)"
    );
    console.log(
        "Cancelada: " +
            stats.porEstadoCantidad["Cancelada"] +
            " (" +
            stats.porEstadoPorcentaje["Cancelada"] +
            "%)"
    );

    console.log("\n-- Por dificultad --");
    console.log(
        "Fácil: " +
            stats.porDificultadCantidad["Facil"] +
            " (" +
            stats.porDificultadPorcentaje["Facil"] +
            "%)"
    );
    console.log(
        "Medio: " +
            stats.porDificultadCantidad["Medio"] +
            " (" +
            stats.porDificultadPorcentaje["Medio"] +
            "%)"
    );
    console.log(
        "Difícil: " +
            stats.porDificultadCantidad["Dificil"] +
            " (" +
            stats.porDificultadPorcentaje["Dificil"] +
            "%)\n"
    );
}
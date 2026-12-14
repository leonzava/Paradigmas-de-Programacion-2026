import { Tarea } from "./Tarea";
import { DificultadApp, EstadisticasTareas } from "./tipos";

/**
 * Función pura.
 * @param dificultad Dificultad.
 * @returns Las estrellas que la representan.
 */
function obtenerIconoDificultad(dificultad: DificultadApp): string {
    if (dificultad === "Medio") {
        return "★★☆";
    } else if (dificultad === "Dificil") {
        return "★★★";
    } else {
        return "★☆☆";
    }
}

/**
 * Imprime los títulos numerados.
 * Función impura: escribe en pantalla.
 * @param lista Tareas.
 */
export function recorrerTareas(lista: Tarea[]): void {
    if (lista.length === 0) {
        console.log("No hay tareas para mostrar.");
    } else {
        lista.forEach((tarea: Tarea, index: number) => {
            console.log(`[${index + 1}] ${tarea.titulo}`);
        });
    }
}

/**
 * Imprime todos los datos de una tarea.
 * Función impura: escribe en pantalla.
 * @param tarea Tarea a mostrar.
 */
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

/**
 * Imprime las estadísticas.
 * Función impura: escribe en pantalla.
 * @param stats Datos ya calculados.
 */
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
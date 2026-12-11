
 function obtenerIconoDificultad(dificultad) {
    if (dificultad === "Medio") {
        return "★★☆";
    } else if (dificultad === "Dificil") {
        return "★★★";
    } else {
        return "★☆☆";
    }
}

function recorrerTareas(lista) {
    if (lista.length === 0) {
        console.log("No hay tareas para mostrar.");
        return;
    }
    for (const [index, tarea] of lista.entries()) {
        console.log(`[${index + 1}] ${tarea.titulo}`);
    }
}

function mostrarDetalle(tarea) {
    let descripcionTexto;
    if (tarea.descripcion && tarea.descripcion.trim() === "") {
        descripcionTexto = tarea.descripcion;
    } else {
        descripcionTexto = "Sin datos";
    }
    
    let vencimientoTexto;
    if (tarea.vencimiento) {
        vencimientoTexto = new Date(tarea.vencimiento).toLocaleDateString();
    } else {
        vencimientoTexto = "Sin Datos";
    }
    

    let creacionTexto;
    if (tarea.creacion) {
        creacionTexto = new Date(tarea.creacion).toLocaleDateString();
    } else {
        creacionTexto = "Sin Datos";
    }

    const dificultadIcono = obtenerIconoDificultad(tarea.dificultad);

    console.log("\n--- Detalle de la tarea ---");
    console.log(`Título:         ${tarea.titulo}`);
    console.log(`Descripción:    ${descripcionTexto}`);
    console.log(`Estado:         ${tarea.estado}`);
    console.log(`Dificultad:     ${dificultadIcono} (${tarea.dificultad})`);
    console.log(`Vencimiento:    ${vencimientoTexto}`);
    console.log(`Creación:       ${creacionTexto}`);
    
    console.log("----------------------------\n");
}

function mostrarEstadisticas(stats) {
    console.log("\n=== ESTADÍSTICAS DE TAREAS ACTIVAS ===");
    console.log("Total de tareas: " + stats.total);

    console.log("\n-- Por estado --");
    console.log("Pendiente: " + stats.porEstadoCantidad["Pendiente"] + " (" + stats.porEstadoPorcentaje["Pendiente"] + "%)");
    console.log("En Curso: " + stats.porEstadoCantidad["En Curso"] + " (" + stats.porEstadoPorcentaje["En Curso"] + "%)");
    console.log("Terminada: " + stats.porEstadoCantidad["Terminada"] + " (" + stats.porEstadoPorcentaje["Terminada"] + "%)");
    console.log("Cancelada: " + stats.porEstadoCantidad["Cancelada"] + " (" + stats.porEstadoPorcentaje["Cancelada"] + "%)");

    console.log("\n-- Por dificultad --");
    console.log("Fácil: " + stats.porDificultadCantidad["Facil"] + " (" + stats.porDificultadPorcentaje["Facil"] + "%)");
    console.log("Medio: " + stats.porDificultadCantidad["Medio"] + " (" + stats.porDificultadPorcentaje["Medio"] + "%)");
    console.log("Difícil: " + stats.porDificultadCantidad["Dificil"] + " (" + stats.porDificultadPorcentaje["Dificil"] + "%)\n");
}
module.exports = { recorrerTareas, mostrarDetalle, mostrarEstadisticas };
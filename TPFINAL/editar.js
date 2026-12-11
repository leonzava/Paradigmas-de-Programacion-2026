const { rl } = require("./rl.js");
const { parsearFecha } = require("./fechas.js");
const { listaDeTareas } = require("./tareas.js");
const { guardarTareas } = require("./archivo.js");

function editarTarea(tarea, volver) {
    console.log(`\nEstás editando la tarea "${tarea.titulo}".`);
    console.log("Si deseas mantener el valor de un atributo, déjalo en blanco.");
    console.log("Si deseas dejar en blanco un atributo, escribe un espacio.\n");

    rl.question(`1. Descripción actual: "${tarea.descripcion}". Nueva descripción: `, (nuevaDescripcion) => {
        if (nuevaDescripcion !== "") {
            if (nuevaDescripcion.trim() === "") {
                tarea.descripcion = "";
            } else {
                tarea.descripcion = nuevaDescripcion;
            }
        }

        rl.question(`2. Estado actual: ${tarea.estado}. Nuevo estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): `, (nuevoEstado) => {
            const letra = nuevoEstado.trim().toUpperCase();
            if (letra === "P") {
                tarea.estado = "Pendiente";
            } else if (letra === "E") {
                tarea.estado = "En Curso";
            } else if (letra === "T") {
                tarea.estado = "Terminada";
            } else if (letra === "C") {
                tarea.estado = "Cancelada";
            } else if (letra !== "") {
                console.log("Letra no reconocida, se mantiene el estado actual.");
            }

            rl.question(`3. Dificultad actual: ${tarea.dificultad}. Nueva dificultad ([1] Fácil / [2] Medio / [3] Difícil): `, (nuevaDificultad) => {
                const difLimpia = nuevaDificultad.trim();
                if (difLimpia === "1") {
                    tarea.dificultad = "Facil";
                } else if (difLimpia === "2") {
                    tarea.dificultad = "Medio";
                } else if (difLimpia === "3") {
                    tarea.dificultad = "Dificil";
                } else if (difLimpia !== "") {
                    console.log("Opción no reconocida, se mantiene la dificultad actual.");
                }

                let vencimientoActualTexto;
                if (tarea.vencimiento) {
                    vencimientoActualTexto = new Date(tarea.vencimiento).toLocaleDateString();
                } else {
                    vencimientoActualTexto = "Sin datos";
                }

                rl.question(
                    `4. Vencimiento actual: ${vencimientoActualTexto}. Nuevo vencimiento (DD/MM/AAAA) o un espacio (" ") para quitar: `,
                    (nuevoVencimiento) => {
                        if (nuevoVencimiento === " ") {
                            tarea.vencimiento = null;
                        } else if (nuevoVencimiento.trim() !== "") {
                            const fecha = parsearFecha(nuevoVencimiento);
                            if (fecha !== null) {
                                tarea.vencimiento = fecha;
                            } else {
                                console.log("Fecha inválida, se mantiene el vencimiento actual.");
                            }
                        }

                        tarea.ultimaEdicion = new Date();
                        guardarTareas(listaDeTareas);
                        console.log("\n¡Datos guardados!\n");
                        volver();
                    }
                );
            });
        });
    });
}

module.exports = { editarTarea };
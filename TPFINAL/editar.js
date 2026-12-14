"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editarTarea = editarTarea;
const rl_1 = require("./rl");
const fechas_1 = require("./fechas");
const tareas_1 = require("./tareas");
const archivo_1 = require("./archivo");
// Permite editar descripción, estado, dificultad y vencimiento de una tarea existente,
// delegando los cambios a los métodos de Tarea y guardando en disco.
function editarTarea(tarea, volver) {
    console.log(`\nEstás editando la tarea "${tarea.titulo}".`);
    console.log("Si deseas mantener el valor de un atributo, déjalo en blanco.");
    console.log("Si deseas dejar en blanco un atributo, escribe un espacio.\n");
    rl_1.rl.question(`1. Descripción actual: "${tarea.descripcion}". Nueva descripción: `, (nuevaDescripcion) => {
        if (nuevaDescripcion !== "") {
            if (nuevaDescripcion.trim() === "") {
                tarea.cambiarDescripcion("");
            }
            else {
                tarea.cambiarDescripcion(nuevaDescripcion);
            }
        }
        rl_1.rl.question(`2. Estado actual: ${tarea.estado}. Nuevo estado ([P]endiente / [E]n curso / [T]erminada / [C]ancelada): `, (nuevoEstado) => {
            const letra = nuevoEstado.trim().toUpperCase();
            if (letra === "P") {
                tarea.cambiarEstado("Pendiente");
            }
            else if (letra === "E") {
                tarea.cambiarEstado("En Curso");
            }
            else if (letra === "T") {
                tarea.cambiarEstado("Terminada");
            }
            else if (letra === "C") {
                tarea.cambiarEstado("Cancelada");
            }
            else if (letra !== "") {
                console.log("Letra no reconocida, se mantiene el estado actual.");
            }
            rl_1.rl.question(`3. Dificultad actual: ${tarea.dificultad}. Nueva dificultad ([1] Fácil / [2] Medio / [3] Difícil): `, (nuevaDificultad) => {
                const difLimpia = nuevaDificultad.trim();
                if (difLimpia === "1") {
                    tarea.cambiarDificultad("Facil");
                }
                else if (difLimpia === "2") {
                    tarea.cambiarDificultad("Medio");
                }
                else if (difLimpia === "3") {
                    tarea.cambiarDificultad("Dificil");
                }
                else if (difLimpia !== "") {
                    console.log("Opción no reconocida, se mantiene la dificultad actual.");
                }
                let vencimientoActualTexto;
                if (tarea.vencimiento !== null && tarea.vencimiento !== undefined) {
                    const fechaActual = new Date(tarea.vencimiento);
                    if (!Number.isNaN(fechaActual.getTime())) {
                        vencimientoActualTexto = fechaActual.toLocaleDateString("es-AR");
                    }
                    else {
                        vencimientoActualTexto = "Sin datos";
                    }
                }
                else {
                    vencimientoActualTexto = "Sin datos";
                }
                rl_1.rl.question(`4. Vencimiento actual: ${vencimientoActualTexto}. Nuevo vencimiento (DD/MM/AAAA) o un espacio (" ") para quitar: `, (nuevoVencimiento) => {
                    if (nuevoVencimiento === " ") {
                        tarea.cambiarVencimiento(null);
                    }
                    else if (nuevoVencimiento.trim() !== "") {
                        const fecha = (0, fechas_1.parsearFecha)(nuevoVencimiento);
                        if (fecha !== null) {
                            tarea.cambiarVencimiento(fecha);
                        }
                        else {
                            console.log("Fecha inválida, se mantiene el vencimiento actual.");
                        }
                    }
                    (0, archivo_1.guardarTareas)(tareas_1.listaDeTareas);
                    console.log("\n¡Datos guardados!\n");
                    volver();
                });
            });
        });
    });
}

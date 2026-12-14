import { rl } from "./rl";
import { listaDeTareas, eliminarTareaLogica, obtenerTareasActivas } from "./tareas";
import { recorrerTareas, mostrarDetalle, mostrarEstadisticas } from "./mostrar";
import { pedirTitulo } from "./agregarTarea";
import { editarTarea } from "./editar";
import { guardarTareas } from "./archivo";
import { aplicarOrden } from "./ordenar";
import { obtenerEstadisticas } from "./estadisticas";
import {
    obtenerTareasPrioridadAlta,
    obtenerTareasRelacionadas,
    obtenerTareasVencidas
} from "./consultas";
import { Tarea } from "./Tarea";



/**
 * Pregunta el criterio de orden y continúa con la lista ordenada.
 * Función impura: usa la consola.
 * @param listaActivas Tareas a ordenar.
 * @param alTerminar Función que recibe el resultado.
 */
function elegirOrdenYContinuar(listaActivas: Tarea[], alTerminar: (ordenadas: Tarea[]) => void): void {
    console.log("\n=== ORDENAR TAREAS ACTIVAS ===");
    console.log("[0]. Sin orden especial (orden actual)");
    console.log("[1]. Por título (A -> Z)");
    console.log("[2]. Por fecha de vencimiento");
    console.log("[3]. Por fecha de creación");
    console.log("[4]. Por dificultad");
    console.log("==============================");

    rl.question("\nElegí un criterio de orden: ", (entrada: string) => {
        const opcion = entrada.trim();

        if (
            opcion === "0" ||
            opcion === "" ||
            opcion === "1" ||
            opcion === "2" ||
            opcion === "3" ||
            opcion === "4"
        ) {
            const ordenadas = aplicarOrden(listaActivas, opcion);
            alTerminar(ordenadas);
        } else {
            console.log("Opción de orden no válida. Intente nuevamente.");
            elegirOrdenYContinuar(listaActivas, alTerminar);
        }
    });
}

/**
 * Muestra el menú principal y ejecuta la opción elegida.
 * Función impura: usa la consola.
 */
export function menuPrincipal(): void {
    console.log("=== MENÚ PRINCIPAL ===");
    console.log("[1]. Ver mis tareas");
    console.log("[2]. Buscar una tarea");
    console.log("[3]. Agregar una tarea");
    console.log("[4]. Ver estadísticas");
    console.log("[5]. Consultas e inferencias");
    console.log("[0]. Salir");
    console.log("========================");

    rl.question("\nElegí una opción: ", (opcion: string) => {
        const limpia = opcion.trim();

        if (limpia === "1") {
            menuVerTareas();
        } else if (limpia === "2") {
            buscarTarea();
        } else if (limpia === "3") {
            pedirTitulo();
        } else if (limpia === "4") {
            verEstadisticasMenu();
        } else if (limpia === "5") {
            menuConsultas();
        } else if (limpia === "0") {
            console.log("Saliendo...");
            rl.close();
        } else {
            console.log("Opción no válida. Por favor, elija una opción válida.");
            menuPrincipal();
        }
    });
}

/**
 * Filtra las tareas activas por estado y las muestra.
 * Función impura: usa la consola.
 */
function menuVerTareas(): void {
    console.log("\n=== TIPOS DE ESTADOS (TAREAS ACTIVAS) ===");
    console.log("[1]. Todas las activas");
    console.log("[2]. Pendientes");
    console.log("[3]. En curso");
    console.log("[4]. Terminadas");
    console.log("[5]. Canceladas");
    console.log("[0]. Volver al menú principal");
    console.log("=========================================");

    rl.question("\nIngrese qué tipo de estado desea ver: ", (ot: string) => {
        const opcion = ot.trim();
        const activas = obtenerTareasActivas(listaDeTareas);
        let baseFiltrada: Tarea[] = [];

        if (opcion === "0") {
            menuPrincipal();
            return;
        } else if (opcion === "1") {
            baseFiltrada = activas;
        } else if (opcion === "2") {
            baseFiltrada = activas.filter((t: Tarea) => t.estado === "Pendiente");
        } else if (opcion === "3") {
            baseFiltrada = activas.filter((t: Tarea) => t.estado === "En Curso");
        } else if (opcion === "4") {
            baseFiltrada = activas.filter((t: Tarea) => t.estado === "Terminada");
        } else if (opcion === "5") {
            baseFiltrada = activas.filter((t: Tarea) => t.estado === "Cancelada");
        } else {
            console.log("Opción no válida. Intente nuevamente.");
            menuVerTareas();
            return;
        }

        if (baseFiltrada.length === 0) {
            console.log("\nNo hay tareas activas para mostrar con ese criterio.\n");
            menuVerTareas();
        } else {
            elegirOrdenYContinuar(baseFiltrada, (tareasOrdenadas: Tarea[]) => {
                recorrerTareas(tareasOrdenadas);
                seleccionarTarea(tareasOrdenadas);
            });
        }
    });
}

/**
 * Permite elegir una tarea del listado.
 * Función impura: usa la consola.
 * @param lista Tareas mostradas.
 */
function seleccionarTarea(lista: Tarea[]): void {
    if (lista.length === 0) {
        menuVerTareas();
    } else {
        rl.question("Introduce el número para verla o 0 para volver: ", (num: string) => {
            const indice = parseInt(num, 10);

            if (Number.isNaN(indice) || indice < 0 || indice > lista.length) {
                console.log("Número inválido.");
                seleccionarTarea(lista);
            } else if (indice === 0) {
                menuVerTareas();
            } else {
                const tareaSeleccionada = lista[indice - 1];
                menuAccionesTarea(tareaSeleccionada, menuVerTareas);
            }
        });
    }
}

/**
 * Busca tareas por una parte del título.
 * Función impura: usa la consola.
 */
function buscarTarea(): void {
    rl.question("Introduce el título de una Tarea para buscarla: ", (titulo: string) => {
        const textoBuscado = titulo.trim().toLowerCase();
        const activas = obtenerTareasActivas(listaDeTareas);
        const resultados = activas.filter((tarea: Tarea) =>
            tarea.titulo.toLowerCase().includes(textoBuscado)
        );

        if (resultados.length === 0) {
            console.log("No hay tareas activas relacionadas con la búsqueda.");
            menuPrincipal();
        } else {
            elegirOrdenYContinuar(resultados, (resultadosOrdenados: Tarea[]) => {
                recorrerTareas(resultadosOrdenados);
                seleccionarTareaDesdeBusqueda(resultadosOrdenados);
            });
        }
    });
}

/**
 * Permite elegir una tarea de la búsqueda.
 * Función impura: usa la consola.
 * @param lista Resultados.
 */
function seleccionarTareaDesdeBusqueda(lista: Tarea[]): void {
    rl.question("Introduce el número para verla o 0 para volver: ", (num: string) => {
        const indice = parseInt(num, 10);

        if (Number.isNaN(indice) || indice < 0 || indice > lista.length) {
            console.log("Número inválido.");
            seleccionarTareaDesdeBusqueda(lista);
        } else if (indice === 0) {
            menuPrincipal();
        } else {
            const tareaSeleccionada = lista[indice - 1];
            menuAccionesTarea(tareaSeleccionada, menuPrincipal);
        }
    });
}

/**
 * Pide confirmación y elimina lógicamente.
 * Función impura: usa la consola y guarda en disco.
 * @param tarea Tarea a eliminar.
 * @param volver Función que se ejecuta al terminar.
 */
function confirmarYEliminarTarea(tarea: Tarea, volver: () => void): void {
    rl.question(
        `\n¿Seguro que querés eliminar la tarea "${tarea.titulo}"? ([S]í / [N]o): `,
        (respuesta: string) => {
            const opcion = respuesta.trim().toUpperCase();

            if (opcion === "S") {
                eliminarTareaLogica(listaDeTareas, tarea.id);
                guardarTareas(listaDeTareas);
                console.log("\nLa tarea fue eliminada lógicamente.\n");
                volver();
            } else if (opcion === "N") {
                console.log("\nEliminación cancelada.\n");
                volver();
            } else {
                console.log("\nRespuesta no válida. Ingresá S para confirmar o N para cancelar.");
                confirmarYEliminarTarea(tarea, volver);
            }
        }
    );
}

/**
 * Muestra el detalle y ofrece editar, eliminar o volver.
 * Función impura: usa la consola.
 * @param tarea Tarea elegida.
 * @param volver Menú al que regresar.
 */
function menuAccionesTarea(tarea: Tarea, volver: () => void): void {
    mostrarDetalle(tarea);

    rl.question(
        "Elegí una opción: [E]ditar | [D] Eliminar | [0] Volver: ",
        (entrada: string) => {
            const opcion = entrada.trim().toUpperCase();

            if (opcion === "E") {
                editarTarea(tarea, volver);
            } else if (opcion === "D") {
                confirmarYEliminarTarea(tarea, volver);
            } else if (opcion === "0") {
                volver();
            } else {
                console.log("\nOpción no válida.\n");
                menuAccionesTarea(tarea, volver);
            }
        }
    );
}

/**
 * Calcula y muestra las estadísticas.
 * Función impura: usa la consola.
 */
function verEstadisticasMenu(): void {
    const activas = obtenerTareasActivas(listaDeTareas);
    const stats = obtenerEstadisticas(activas);
    mostrarEstadisticas(stats);
    menuPrincipal();
}

/**
 * Submenú de prioridad alta, relacionadas y vencidas.
 * Función impura: usa la consola.
 */
function menuConsultas(): void {
    console.log("\n=== CONSULTAS E INFERENCIAS ===");
    console.log("[1]. Tareas de prioridad alta");
    console.log("[2]. Tareas relacionadas a una tarea");
    console.log("[3]. Tareas vencidas");
    console.log("[0]. Volver al menú principal");
    console.log("===============================");

    rl.question("\nElegí una consulta: ", (op: string) => {
        const opcion = op.trim();
        const activas = obtenerTareasActivas(listaDeTareas);

        if (opcion === "1") {
            const altas = obtenerTareasPrioridadAlta(activas);
            if (altas.length === 0) {
                console.log("\nNo hay tareas de prioridad alta.\n");
                menuConsultas();
            } else {
                elegirOrdenYContinuar(altas, (altasOrdenadas: Tarea[]) => {
                    recorrerTareas(altasOrdenadas);
                    menuConsultas();
                });
            }
        } else if (opcion === "2") {
            if (activas.length === 0) {
                console.log("\nNo hay tareas activas para buscar relacionadas.\n");
                menuConsultas();
            } else {
                recorrerTareas(activas);
                rl.question("Elegí el número de tarea base (o 0 para volver): ", (numTexto: string) => {
                    const num = parseInt(numTexto, 10);

                    if (Number.isNaN(num) || num < 0 || num > activas.length) {
                        console.log("Número inválido.");
                        menuConsultas();
                    } else if (num === 0) {
                        menuConsultas();
                    } else {
                        const base = activas[num - 1];
                        const relacionadas = obtenerTareasRelacionadas(activas, base);
                        if (relacionadas.length === 0) {
                            console.log("\nNo se encontraron tareas relacionadas.\n");
                            menuConsultas();
                        } else {
                            elegirOrdenYContinuar(relacionadas, (relacionadasOrdenadas: Tarea[]) => {
                                console.log(`\nTareas relacionadas con "${base.titulo}":`);
                                recorrerTareas(relacionadasOrdenadas);
                                menuConsultas();
                            });
                        }
                    }
                });
            }
        } else if (opcion === "3") {
            const vencidas = obtenerTareasVencidas(activas);
            if (vencidas.length === 0) {
                console.log("\nNo hay tareas vencidas pendientes.\n");
                menuConsultas();
            } else {
                elegirOrdenYContinuar(vencidas, (vencidasOrdenadas: Tarea[]) => {
                    recorrerTareas(vencidasOrdenadas);
                    menuConsultas();
                });
            }
        } else if (opcion === "0") {
            menuPrincipal();
        } else {
            console.log("Opción no válida.");
            menuConsultas();
        }
    });
}
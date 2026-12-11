"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.menuPrincipal = menuPrincipal;
const rl_1 = require("./rl");
const tareas_1 = require("./tareas");
const mostrar_1 = require("./mostrar");
const agregarTarea_1 = require("./agregarTarea");
const editar_1 = require("./editar");
const archivo_1 = require("./archivo");
const ordenar_1 = require("./ordenar");
const estadisticas_1 = require("./estadisticas");
const consultas_1 = require("./consultas");
// Aplica el criterio de ordenamiento elegido sobre una lista de tareas activas y devuelve un arreglo nuevo.
function aplicarOrden(listaActivas, opcion) {
    if (opcion === "1") {
        return (0, ordenar_1.ordenarPorTitulo)(listaActivas);
    }
    else if (opcion === "2") {
        return (0, ordenar_1.ordenarPorVencimiento)(listaActivas);
    }
    else if (opcion === "3") {
        return (0, ordenar_1.ordenarPorCreacion)(listaActivas);
    }
    else if (opcion === "4") {
        return (0, ordenar_1.ordenarPorDificultad)(listaActivas);
    }
    else {
        return [...listaActivas];
    }
}
// Pregunta cómo ordenar la lista de tareas activas antes de mostrarla y ejecuta el callback con el resultado.
function elegirOrdenYContinuar(listaActivas, alTerminar) {
    console.log("\n=== ORDENAR TAREAS ACTIVAS ===");
    console.log("[0]. Sin orden especial (orden actual)");
    console.log("[1]. Por título (A -> Z)");
    console.log("[2]. Por fecha de vencimiento");
    console.log("[3]. Por fecha de creación");
    console.log("[4]. Por dificultad");
    console.log("==============================");
    rl_1.rl.question("\nElegí un criterio de orden: ", (entrada) => {
        const opcion = entrada.trim();
        if (opcion === "0" ||
            opcion === "" ||
            opcion === "1" ||
            opcion === "2" ||
            opcion === "3" ||
            opcion === "4") {
            const ordenadas = aplicarOrden(listaActivas, opcion);
            alTerminar(ordenadas);
        }
        else {
            console.log("Opción de orden no válida. Intente nuevamente.");
            elegirOrdenYContinuar(listaActivas, alTerminar);
        }
    });
}
// Menú principal de la aplicación.
function menuPrincipal() {
    console.log("=== MENÚ PRINCIPAL ===");
    console.log("[1]. Ver mis tareas");
    console.log("[2]. Buscar una tarea");
    console.log("[3]. Agregar una tarea");
    console.log("[4]. Ver estadísticas");
    console.log("[5]. Consultas e inferencias");
    console.log("[0]. Salir");
    console.log("========================");
    rl_1.rl.question("\nElegí una opción: ", (opcion) => {
        const limpia = opcion.trim();
        if (limpia === "1") {
            menuVerTareas();
        }
        else if (limpia === "2") {
            buscarTarea();
        }
        else if (limpia === "3") {
            (0, agregarTarea_1.pedirTitulo)();
        }
        else if (limpia === "4") {
            verEstadisticasMenu();
        }
        else if (limpia === "5") {
            menuConsultas();
        }
        else if (limpia === "0") {
            console.log("Saliendo...");
            rl_1.rl.close();
        }
        else {
            console.log("Opción no válida. Por favor, elija una opción válida.");
            menuPrincipal();
        }
    });
}
// Filtra las tareas activas por estado y permite ordenarlas antes de mostrarlas.
function menuVerTareas() {
    console.log("\n=== TIPOS DE ESTADOS (TAREAS ACTIVAS) ===");
    console.log("[1]. Todas las activas");
    console.log("[2]. Pendientes");
    console.log("[3]. En curso");
    console.log("[4]. Terminadas");
    console.log("[5]. Canceladas");
    console.log("[0]. Volver al menú principal");
    console.log("=========================================");
    rl_1.rl.question("\nIngrese qué tipo de estado desea ver: ", (ot) => {
        const opcion = ot.trim();
        const activas = (0, tareas_1.obtenerTareasActivas)(tareas_1.listaDeTareas);
        let baseFiltrada = [];
        if (opcion === "0") {
            menuPrincipal();
            return;
        }
        else if (opcion === "1") {
            baseFiltrada = activas;
        }
        else if (opcion === "2") {
            baseFiltrada = activas.filter((t) => t.estado === "Pendiente");
        }
        else if (opcion === "3") {
            baseFiltrada = activas.filter((t) => t.estado === "En Curso");
        }
        else if (opcion === "4") {
            baseFiltrada = activas.filter((t) => t.estado === "Terminada");
        }
        else if (opcion === "5") {
            baseFiltrada = activas.filter((t) => t.estado === "Cancelada");
        }
        else {
            console.log("Opción no válida. Intente nuevamente.");
            menuVerTareas();
            return;
        }
        if (baseFiltrada.length === 0) {
            console.log("\nNo hay tareas activas para mostrar con ese criterio.\n");
            menuVerTareas();
        }
        else {
            elegirOrdenYContinuar(baseFiltrada, (tareasOrdenadas) => {
                (0, mostrar_1.recorrerTareas)(tareasOrdenadas);
                seleccionarTarea(tareasOrdenadas);
            });
        }
    });
}
// Permite seleccionar una tarea del listado y abrir su menú de acciones.
function seleccionarTarea(lista) {
    if (lista.length === 0) {
        menuVerTareas();
    }
    else {
        rl_1.rl.question("Introduce el número para verla o 0 para volver: ", (num) => {
            const indice = parseInt(num, 10);
            if (Number.isNaN(indice) || indice < 0 || indice > lista.length) {
                console.log("Número inválido.");
                seleccionarTarea(lista);
            }
            else if (indice === 0) {
                menuVerTareas();
            }
            else {
                const tareaSeleccionada = lista[indice - 1];
                menuAccionesTarea(tareaSeleccionada, menuVerTareas);
            }
        });
    }
}
// Busca entre las tareas activas cuyo título contenga el texto ingresado.
function buscarTarea() {
    rl_1.rl.question("Introduce el título de una Tarea para buscarla: ", (titulo) => {
        const textoBuscado = titulo.trim().toLowerCase();
        const activas = (0, tareas_1.obtenerTareasActivas)(tareas_1.listaDeTareas);
        const resultados = activas.filter((tarea) => tarea.titulo.toLowerCase().includes(textoBuscado));
        if (resultados.length === 0) {
            console.log("No hay tareas activas relacionadas con la búsqueda.");
            menuPrincipal();
        }
        else {
            elegirOrdenYContinuar(resultados, (resultadosOrdenados) => {
                (0, mostrar_1.recorrerTareas)(resultadosOrdenados);
                seleccionarTareaDesdeBusqueda(resultadosOrdenados);
            });
        }
    });
}
// Permite seleccionar una tarea desde los resultados de búsqueda y abrir sus acciones.
function seleccionarTareaDesdeBusqueda(lista) {
    rl_1.rl.question("Introduce el número para verla o 0 para volver: ", (num) => {
        const indice = parseInt(num, 10);
        if (Number.isNaN(indice) || indice < 0 || indice > lista.length) {
            console.log("Número inválido.");
            seleccionarTareaDesdeBusqueda(lista);
        }
        else if (indice === 0) {
            menuPrincipal();
        }
        else {
            const tareaSeleccionada = lista[indice - 1];
            menuAccionesTarea(tareaSeleccionada, menuPrincipal);
        }
    });
}
// Solicita confirmación antes de ejecutar la eliminación lógica y persiste el cambio.
function confirmarYEliminarTarea(tarea, volver) {
    rl_1.rl.question(`\n¿Seguro que querés eliminar la tarea "${tarea.titulo}"? ([S]í / [N]o): `, (respuesta) => {
        const opcion = respuesta.trim().toUpperCase();
        if (opcion === "S") {
            (0, tareas_1.eliminarTareaLogica)(tareas_1.listaDeTareas, tarea.id);
            (0, archivo_1.guardarTareas)(tareas_1.listaDeTareas);
            console.log("\nLa tarea fue eliminada lógicamente.\n");
            volver();
        }
        else if (opcion === "N") {
            console.log("\nEliminación cancelada.\n");
            volver();
        }
        else {
            console.log("\nRespuesta no válida. Ingresá S para confirmar o N para cancelar.");
            confirmarYEliminarTarea(tarea, volver);
        }
    });
}
// Muestra el detalle de una tarea y ofrece editarla, eliminarla lógicamente o volver.
function menuAccionesTarea(tarea, volver) {
    (0, mostrar_1.mostrarDetalle)(tarea);
    rl_1.rl.question("Elegí una opción: [E]ditar | [D] Eliminar | [0] Volver: ", (entrada) => {
        const opcion = entrada.trim().toUpperCase();
        if (opcion === "E") {
            (0, editar_1.editarTarea)(tarea, volver);
        }
        else if (opcion === "D") {
            confirmarYEliminarTarea(tarea, volver);
        }
        else if (opcion === "0") {
            volver();
        }
        else {
            console.log("\nOpción no válida.\n");
            menuAccionesTarea(tarea, volver);
        }
    });
}
// Calcula y muestra las estadísticas sobre las tareas activas.
function verEstadisticasMenu() {
    const activas = (0, tareas_1.obtenerTareasActivas)(tareas_1.listaDeTareas);
    const stats = (0, estadisticas_1.obtenerEstadisticas)(activas);
    (0, mostrar_1.mostrarEstadisticas)(stats);
    menuPrincipal();
}
// Submenú para ejecutar consultas e inferencias sobre las tareas activas.
function menuConsultas() {
    console.log("\n=== CONSULTAS E INFERENCIAS ===");
    console.log("[1]. Tareas de prioridad alta");
    console.log("[2]. Tareas relacionadas a una tarea");
    console.log("[3]. Tareas vencidas");
    console.log("[0]. Volver al menú principal");
    console.log("===============================");
    rl_1.rl.question("\nElegí una consulta: ", (op) => {
        const opcion = op.trim();
        const activas = (0, tareas_1.obtenerTareasActivas)(tareas_1.listaDeTareas);
        if (opcion === "1") {
            const altas = (0, consultas_1.obtenerTareasPrioridadAlta)(activas);
            if (altas.length === 0) {
                console.log("\nNo hay tareas de prioridad alta.\n");
                menuConsultas();
            }
            else {
                elegirOrdenYContinuar(altas, (altasOrdenadas) => {
                    (0, mostrar_1.recorrerTareas)(altasOrdenadas);
                    menuConsultas();
                });
            }
        }
        else if (opcion === "2") {
            if (activas.length === 0) {
                console.log("\nNo hay tareas activas para buscar relacionadas.\n");
                menuConsultas();
            }
            else {
                (0, mostrar_1.recorrerTareas)(activas);
                rl_1.rl.question("Elegí el número de tarea base (o 0 para volver): ", (numTexto) => {
                    const num = parseInt(numTexto, 10);
                    if (Number.isNaN(num) || num < 0 || num > activas.length) {
                        console.log("Número inválido.");
                        menuConsultas();
                    }
                    else if (num === 0) {
                        menuConsultas();
                    }
                    else {
                        const base = activas[num - 1];
                        const relacionadas = (0, consultas_1.obtenerTareasRelacionadas)(activas, base);
                        if (relacionadas.length === 0) {
                            console.log("\nNo se encontraron tareas relacionadas.\n");
                            menuConsultas();
                        }
                        else {
                            elegirOrdenYContinuar(relacionadas, (relacionadasOrdenadas) => {
                                console.log(`\nTareas relacionadas con "${base.titulo}":`);
                                (0, mostrar_1.recorrerTareas)(relacionadasOrdenadas);
                                menuConsultas();
                            });
                        }
                    }
                });
            }
        }
        else if (opcion === "3") {
            const vencidas = (0, consultas_1.obtenerTareasVencidas)(activas);
            if (vencidas.length === 0) {
                console.log("\nNo hay tareas vencidas pendientes.\n");
                menuConsultas();
            }
            else {
                elegirOrdenYContinuar(vencidas, (vencidasOrdenadas) => {
                    (0, mostrar_1.recorrerTareas)(vencidasOrdenadas);
                    menuConsultas();
                });
            }
        }
        else if (opcion === "0") {
            menuPrincipal();
        }
        else {
            console.log("Opción no válida.");
            menuConsultas();
        }
    });
}

"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.pedirTitulo = pedirTitulo;
const rl_1 = require("./rl");
const fechas_1 = require("./fechas");
const tareas_1 = require("./tareas");
const archivo_1 = require("./archivo");
// Solicita el título obligatorio y continúa hacia la descripción.
function pedirTitulo() {
    rl_1.rl.question("Ingrese el título de la nueva tarea: ", (titulo) => {
        if (titulo.trim() === "") {
            console.log("El título no puede estar vacío.");
            pedirTitulo();
        }
        else {
            pedirDescripcion(titulo);
        }
    });
}
// Solicita una descripción opcional y continúa hacia el estado.
function pedirDescripcion(titulo) {
    rl_1.rl.question("Ingrese la descripción de la nueva tarea o presione ENTER para dejarla vacía: ", (descripcion) => {
        if (descripcion.trim() === "") {
            console.log("Usted subió una descripción vacía.\n");
        }
        else {
            console.log("Descripción agregada.\n");
        }
        pedirEstado(titulo, descripcion);
    });
}
// Solicita el estado inicial de la tarea y continúa hacia la dificultad.
function pedirEstado(titulo, descripcion) {
    console.log("ENTER = [P] Pendiente");
    console.log("Estados: [P] Pendiente , [E] En curso , [T] Terminada, [C] Cancelada \n");
    rl_1.rl.question("Elija el estado de su tarea: ", (opcionEstado) => {
        const letra = opcionEstado.trim().toUpperCase();
        let estado = "Pendiente";
        if (letra === "E") {
            estado = "En Curso";
            console.log("La tarea se cargó con estado: En Curso!\n");
            pedirDificultad(titulo, descripcion, estado);
        }
        else if (letra === "T") {
            estado = "Terminada";
            console.log("La tarea se cargó con estado: Terminada!\n");
            pedirDificultad(titulo, descripcion, estado);
        }
        else if (letra === "C") {
            estado = "Cancelada";
            console.log("La tarea se cargó con estado: Cancelada!\n");
            pedirDificultad(titulo, descripcion, estado);
        }
        else if (letra === "" || letra === "P") {
            console.log("La tarea se cargó con estado: Pendiente!\n");
            pedirDificultad(titulo, descripcion, estado);
        }
        else {
            console.log("❌ Letra no reconocida, por favor vuelva a agregar el estado de la tarea!\n");
            pedirEstado(titulo, descripcion);
        }
    });
}
// Solicita la dificultad inicial de la tarea y continúa hacia el vencimiento.
function pedirDificultad(titulo, descripcion, estado) {
    console.log("Dificultades: [1] Fácil , [2] Medio , [3] Difícil");
    console.log("ENTER = [1] Fácil");
    rl_1.rl.question("Elija la dificultad de su tarea: ", (opcionDificultad) => {
        const numerodif = opcionDificultad.trim();
        let dificultad = "Facil";
        if (numerodif === "2") {
            dificultad = "Medio";
            console.log('¡Agregaste la dificultad "Medio" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        }
        else if (numerodif === "3") {
            dificultad = "Dificil";
            console.log('¡Agregaste la dificultad "Difícil" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        }
        else if (numerodif === "" || numerodif === "1") {
            console.log('¡Agregaste la dificultad "Facil" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        }
        else {
            console.log("❌ Valor inválido! Por favor ingrese una dificultad válida.\n");
            pedirDificultad(titulo, descripcion, estado);
        }
    });
}
// Solicita un vencimiento opcional, crea y guarda la tarea, y vuelve al menú principal.
function pedirVencimiento(titulo, descripcion, estado, dificultad) {
    rl_1.rl.question("Ingrese fecha de vencimiento (DD/MM/AAAA) o Enter para omitir: ", (fechaVencimiento) => {
        let vencimiento = null;
        if (fechaVencimiento.trim() !== "") {
            const fecha = (0, fechas_1.parsearFecha)(fechaVencimiento);
            if (fecha !== null) {
                vencimiento = fecha;
            }
            else {
                console.log("Fecha inválida, se guarda sin vencimiento.");
            }
        }
        const nuevaTarea = (0, tareas_1.crearTarea)(titulo, descripcion, estado, dificultad, vencimiento);
        (0, tareas_1.agregarTarea)(tareas_1.listaDeTareas, nuevaTarea);
        (0, archivo_1.guardarTareas)(tareas_1.listaDeTareas);
        console.log("====================================");
        console.log("✅ Tarea agregada con éxito.");
        console.log("====================================\n");
        // Importación diferida para evitar dependencia circular en tiempo de carga con menus.ts.
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const { menuPrincipal } = require("./menus");
        menuPrincipal();
    });
}

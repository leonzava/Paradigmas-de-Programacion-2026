import { rl } from "./rl";
import { parsearFecha } from "./fechas";
import { crearTarea, agregarTarea, listaDeTareas } from "./tareas";
import { guardarTareas } from "./archivo";
import { DificultadApp, EstadoApp } from "./tipos";

// Solicita el título obligatorio y continúa hacia la descripción.
export function pedirTitulo(): void {
    rl.question("Ingrese el título de la nueva tarea: ", (titulo: string) => {
        if (titulo.trim() === "") {
            console.log("El título no puede estar vacío.");
            pedirTitulo();
        } else {
            pedirDescripcion(titulo);
        }
    });
}

// Solicita una descripción opcional y continúa hacia el estado.
function pedirDescripcion(titulo: string): void {
    rl.question(
        "Ingrese la descripción de la nueva tarea o presione ENTER para dejarla vacía: ",
        (descripcion: string) => {
            if (descripcion.trim() === "") {
                console.log("Usted subió una descripción vacía.\n");
            } else {
                console.log("Descripción agregada.\n");
            }
            pedirEstado(titulo, descripcion);
        }
    );
}

// Solicita el estado inicial de la tarea y continúa hacia la dificultad.
function pedirEstado(titulo: string, descripcion: string): void {
    console.log("ENTER = [P] Pendiente");
    console.log("Estados: [P] Pendiente , [E] En curso , [T] Terminada, [C] Cancelada \n");

    rl.question("Elija el estado de su tarea: ", (opcionEstado: string) => {
        const letra = opcionEstado.trim().toUpperCase();
        let estado: EstadoApp = "Pendiente";

        if (letra === "E") {
            estado = "En Curso";
            console.log("La tarea se cargó con estado: En Curso!\n");
            pedirDificultad(titulo, descripcion, estado);
        } else if (letra === "T") {
            estado = "Terminada";
            console.log("La tarea se cargó con estado: Terminada!\n");
            pedirDificultad(titulo, descripcion, estado);
        } else if (letra === "C") {
            estado = "Cancelada";
            console.log("La tarea se cargó con estado: Cancelada!\n");
            pedirDificultad(titulo, descripcion, estado);
        } else if (letra === "" || letra === "P") {
            console.log("La tarea se cargó con estado: Pendiente!\n");
            pedirDificultad(titulo, descripcion, estado);
        } else {
            console.log("❌ Letra no reconocida, por favor vuelva a agregar el estado de la tarea!\n");
            pedirEstado(titulo, descripcion);
        }
    });
}

// Solicita la dificultad inicial de la tarea y continúa hacia el vencimiento.
function pedirDificultad(titulo: string, descripcion: string, estado: EstadoApp): void {
    console.log("Dificultades: [1] Fácil , [2] Medio , [3] Difícil");
    console.log("ENTER = [1] Fácil");

    rl.question("Elija la dificultad de su tarea: ", (opcionDificultad: string) => {
        const numerodif = opcionDificultad.trim();
        let dificultad: DificultadApp = "Facil";

        if (numerodif === "2") {
            dificultad = "Medio";
            console.log('¡Agregaste la dificultad "Medio" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        } else if (numerodif === "3") {
            dificultad = "Dificil";
            console.log('¡Agregaste la dificultad "Difícil" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        } else if (numerodif === "" || numerodif === "1") {
            console.log('¡Agregaste la dificultad "Facil" a tu tarea!\n');
            pedirVencimiento(titulo, descripcion, estado, dificultad);
        } else {
            console.log("❌ Valor inválido! Por favor ingrese una dificultad válida.\n");
            pedirDificultad(titulo, descripcion, estado);
        }
    });
}

// Solicita un vencimiento opcional, crea y guarda la tarea, y vuelve al menú principal.
function pedirVencimiento(
    titulo: string,
    descripcion: string,
    estado: EstadoApp,
    dificultad: DificultadApp
): void {
    rl.question(
        "Ingrese fecha de vencimiento (DD/MM/AAAA) o Enter para omitir: ",
        (fechaVencimiento: string) => {
            let vencimiento: Date | null = null;

            if (fechaVencimiento.trim() !== "") {
                const fecha = parsearFecha(fechaVencimiento);
                if (fecha !== null) {
                    vencimiento = fecha;
                } else {
                    console.log("Fecha inválida, se guarda sin vencimiento.");
                }
            }

            const nuevaTarea = crearTarea(titulo, descripcion, estado, dificultad, vencimiento);
            agregarTarea(listaDeTareas, nuevaTarea);
            guardarTareas(listaDeTareas);

            console.log("====================================");
            console.log("✅ Tarea agregada con éxito.");
            console.log("====================================\n");

            // Importación diferida para evitar dependencia circular en tiempo de carga con menus.ts.
            // eslint-disable-next-line @typescript-eslint/no-var-requires
            const { menuPrincipal } = require("./menus");
            menuPrincipal();
        }
    );
}
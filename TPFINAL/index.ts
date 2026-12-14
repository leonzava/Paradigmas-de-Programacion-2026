
/**
 * @file Punto de entrada: lee, valida y traduce las tareas, y abre el menú.
 */

import { leerTareas } from "./archivo";
import { tareaValida } from "./validar";
import { traducirTarea } from "./traducir";
import { listaDeTareas } from "./tareas";
import { menuPrincipal } from "./menus";
import { Tarea } from "./Tarea";
import { TareaArchivo } from "./tipos";

/** Punto de entrada de la aplicación: carga, valida y traduce las tareas desde tasks.json. */
const datosLeidos: unknown[] | null = leerTareas();

if (datosLeidos === null) {
    console.log("No se puede iniciar la app sin el archivo de tareas.");
} else {
    const validas: TareaArchivo[] = datosLeidos.filter(tareaValida);
    const descartadas: number = datosLeidos.length - validas.length;
    const traducidas: Tarea[] = validas.map((registro: TareaArchivo) => traducirTarea(registro));

    listaDeTareas.push(...traducidas);

    console.log(
        `Se cargaron ${validas.length} de ${datosLeidos.length} tareas (${descartadas} descartadas).`
    );
    console.log(`En la lista del menú hay: ${listaDeTareas.length}\n`);

    menuPrincipal();
}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const archivo_1 = require("./archivo");
const validar_1 = require("./validar");
const traducir_1 = require("./traducir");
const tareas_1 = require("./tareas");
const menus_1 = require("./menus");
// Punto de entrada de la aplicación: carga, valida y traduce las tareas desde tasks.json.
const datosLeidos = (0, archivo_1.leerTareas)();
if (datosLeidos === null) {
    console.log("No se puede iniciar la app sin el archivo de tareas.");
}
else {
    const validas = datosLeidos.filter(validar_1.tareaValida);
    const descartadas = datosLeidos.length - validas.length;
    const traducidas = validas.map((registro) => (0, traducir_1.traducirTarea)(registro));
    tareas_1.listaDeTareas.push(...traducidas);
    console.log(`Se cargaron ${validas.length} de ${datosLeidos.length} tareas (${descartadas} descartadas).`);
    console.log(`En la lista del menú hay: ${tareas_1.listaDeTareas.length}\n`);
    (0, menus_1.menuPrincipal)();
}

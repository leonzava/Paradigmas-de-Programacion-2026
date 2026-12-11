const { leerTareas } = require("./archivo.js");
const { tareaValida } = require("./validar.js");
const { traducirTarea } = require("./traducir.js");
const { listaDeTareas } = require("./tareas.js");

const datos = leerTareas();

if (datos === null) {
    console.log("No se puede iniciar la app sin el archivo de tareas.");
} else {
    // 1) Quedarse con las tareas que pasan el control.
    const validas = datos.filter(tareaValida);

    // 2) Contar cuántas se descartaron.
    const descartadas = datos.length - validas.length;

    // 3) Traducir cada tarea válida al formato de la app.
    const traducidas = validas.map(traducirTarea);

    // 4) Pasarlas a la lista que usa el menú.
    // CAMBIO: antes era un for que hacía push una por una. Los "..." (spread) "desparraman" la lista
    // en elementos sueltos, y push los agrega a todos juntos de una sola vez.
    listaDeTareas.push(...traducidas);

    // 5) Mostrar el resumen.
    console.log(`Se cargaron ${validas.length} de ${datos.length} tareas (${descartadas} descartadas).`);
    console.log(`En la lista del menú hay: ${listaDeTareas.length}\n`);   // <-- línea de control

    const { menuPrincipal } = require("./menus.js");
    menuPrincipal();
}
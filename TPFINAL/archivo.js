// Pedimos a Node dos módulos que ya vienen incluidos (no hay que instalar nada).
// "fs" (file system) es el empleado que sabe abrir y escribir archivos.
const fs = require("fs");
// "path" sabe armar direcciones de archivos (rutas).
const path = require("path");
// Traemos "traducirParaArchivo" (la VUELTA) desde traducir.js para pasar cada tarea
// desde el formato de la app al formato que espera el archivo tasks.json.
const { traducirParaArchivo } = require("./traducir.js");

// __dirname es una palabra que Node ya conoce: la carpeta donde está ESTE archivo (archivo.js).
// path.join pega esa carpeta con el nombre "tasks.json" y arma la dirección completa.
// Así el programa encuentra tasks.json aunque lo ejecutes desde otra carpeta.
// Se guarda en una constante (const) porque la dirección no cambia nunca.
const RUTA = path.join(__dirname, "tasks.json");

// Definimos la función "leerTareas". Todavía no se ejecuta: es la receta escrita.
// Quien la use (index.js) recibe el array de tareas, o null si algo falló.
function leerTareas() {
    // Creamos la variable "texto" vacía. Va ACÁ AFUERA del try a propósito:
    // lo que se declara adentro de unas llaves { } no existe afuera de ellas,
    // y necesitamos usar "texto" después del try.
    let texto;

    // 1) Leer el archivo (puede no existir).
    // "try" significa "intentá hacer esto". Si algo falla, el programa NO se rompe:
    // salta directo al "catch".
    try {
        // Le pedimos a fs que abra el archivo de la dirección RUTA y traiga todo su contenido.
        // "utf8" es el idioma de letras del archivo (para que las tildes y las ñ salgan bien).
        // El resultado es UN texto larguísimo y se guarda en "texto".
        texto = fs.readFileSync(RUTA, "utf8");
    // "catch" atrapa el error si el try falló. "error" es un objeto con información de qué pasó.
    } catch (error) {
        // error.code es un código corto. "ENOENT" significa "no hay tal archivo".
        if (error.code === "ENOENT") {
            console.log("No se encontró el archivo tasks.json en la carpeta de la app.");
        } else {
            // Cualquier otro motivo (por ejemplo, falta de permisos).
            // error.message es la explicación en texto que da Node.
            console.log("No se pudo leer el archivo tasks.json: " + error.message);
        }
        // "return null" corta la función en este punto y avisa "no pude traerte nada".
        // Las líneas de abajo no se ejecutan.
        return null;
    }

    // 2) Convertir el texto en datos (puede estar mal formateado).
    // Hasta acá "texto" es solo letras. Todavía no es una lista con la que se pueda trabajar.
    // Misma razón que antes: "datos" se declara afuera del try.
    let datos;
    try {
        // JSON.parse lee ese texto y lo convierte en datos de JavaScript (acá, un array de objetos).
        // Si el texto está mal escrito (una coma de más, una llave sin cerrar), tira un error.
        datos = JSON.parse(texto);
    } catch (error) {
        // El archivo existe y se pudo leer, pero su contenido no es un JSON válido.
        console.log("El archivo tasks.json no tiene un formato JSON válido: " + error.message);
        return null;
    }

    // 3) Comprobar que sea una lista.
    // Array.isArray(datos) pregunta "¿esto es una lista?" y contesta true o false.
    // El "!" significa "no": se lee "si datos NO es una lista".
    // Es posible que el JSON sea válido pero contenga otra cosa (un objeto suelto, un número).
    if (!Array.isArray(datos)) {
        console.log("El archivo tasks.json debe contener una lista de tareas.");
        return null;
    }

    // Si llegamos hasta acá, no falló nada: devolvemos la lista tal como vino del archivo.
    return datos;
}

// Guarda la lista de la app en el archivo. Devuelve true si salió bien, false si falló.
// Si no se pasa una ruta distinta, usa RUTA (tasks.json).
function guardarTareas(lista, ruta) {
    // Elegimos a qué ruta escribir: si llegó una ruta por parámetro la usamos;
    // si no llegó nada (undefined), usamos la ruta por defecto RUTA.
    let destino;
    if (ruta) {
        destino = ruta;
    } else {
        destino = RUTA;
    }

      // 1) Traducir cada tarea al formato del archivo.
    // CAMBIO: antes se recorría la lista con un "for" y se armaba el array a mano con push.
    // "map" hace exactamente eso: aplica traducirParaArchivo a cada tarea y devuelve un array NUEVO
    // con los resultados (fechas como texto, descripción vacía como null, id y eliminada conservados).
    const paraArchivo = lista.map(tarea => traducirParaArchivo(tarea));

    // 2) Convertir la lista en texto JSON. El "null, 2" es para que quede con sangrías de 2 espacios,
    // así si abrís tasks.json a mano podés leerlo cómodo.
    const texto = JSON.stringify(paraArchivo, null, 2);

    // 3) Escribir el texto en el archivo (puede fallar, por eso va en un try).
    try {
        // writeFileSync crea el archivo si no existe o lo sobrescribe completo con el nuevo texto.
        fs.writeFileSync(destino, texto, "utf8");
        return true;
    } catch (error) {
        // Si hubo un error al escribir (por ejemplo, disco lleno o sin permisos), avisamos y devolvemos false.
        console.log("No se pudo guardar el archivo: " + error.message);
        return false;
    }
}

module.exports = { leerTareas, guardarTareas, RUTA };
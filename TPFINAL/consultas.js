// Todas las consultas reciben una lista de tareas ACTIVAS y devuelven una lista NUEVA con las que cumplen.
// Son funciones PURAS: no modifican la lista original ni dependen de nada de afuera.
// Usamos "filter" (función de orden superior) en vez de for + push: dice QUÉ queremos, no CÓMO recorrer.

// Devuelve todas las tareas activas de prioridad alta (dificultad "Dificil").
// La pregunta "¿es prioridad alta?" se la hacemos a la propia tarea (tarea.esPrioridadAlta()):
// así el if/else desaparece de acá y la regla vive en un solo lugar (la clase Tarea).
function obtenerTareasPrioridadAlta(listaActivas) {
    return listaActivas.filter(tarea => tarea.esPrioridadAlta());
}

// Extrae palabras significativas (de 4 o más letras) de un texto para buscar coincidencias.
// Si el texto no es un texto, o está vacío, devuelve una lista vacía.
function obtenerPalabrasClave(texto) {
    if (typeof texto !== "string" || texto.trim() === "") {
        return [];
    }

    return texto
        .toLowerCase()                                  // todo a minúscula para comparar parejo
        .replace(/[^a-záéíóúüñ0-9\s]/g, " ")            // los signos raros se cambian por espacios
        .split(/\s+/)                                   // se corta en palabras donde haya espacios
        .filter(palabra => palabra.length >= 4);        // nos quedamos solo con las de 4 letras o más
}

// Devuelve las tareas activas relacionadas a "tareaBase" (sin incluir a la misma tarea).
// Criterio: comparte al menos una palabra clave del título, o comparten estado y dificultad.
function obtenerTareasRelacionadas(listaActivas, tareaBase) {
    const palabrasBase = obtenerPalabrasClave(tareaBase.titulo);

    return listaActivas.filter(tarea => {
        // La tarea de referencia no se relaciona consigo misma.
        if (tarea.id === tareaBase.id) {
            return false;
        }

        // Juntamos título y descripción de la candidata en un solo texto en minúscula.
        const textoCandidato = (String(tarea.titulo) + " " + String(tarea.descripcion)).toLowerCase();

        // "some" pregunta: ¿ALGUNA de las palabras clave aparece en el texto? (da true apenas encuentra una)
        const comparteUnaPalabra = palabrasBase.some(palabra => textoCandidato.includes(palabra));

        // Está relacionada si comparte una palabra clave, o si tiene el mismo estado Y la misma dificultad.
        if (comparteUnaPalabra) {
            return true;
        } else if (tarea.estado === tareaBase.estado && tarea.dificultad === tareaBase.dificultad) {
            return true;
        } else {
            return false;
        }
    });
}

// Devuelve todas las tareas activas cuya fecha de vencimiento ya pasó
// y que todavía no están terminadas ni canceladas.
// "fechaReferencia" es opcional: si no la pasan, se usa la fecha de hoy.
// Pasarla por parámetro permite probar la función con una fecha fija (y que dé siempre lo mismo).
function obtenerTareasVencidas(listaActivas, fechaReferencia) {
    let ahora;
    if (fechaReferencia) {
        ahora = new Date(fechaReferencia);
    } else {
        ahora = new Date();
    }

    // La regla de "¿está vencida?" vive en la clase Tarea (tarea.estaVencida).
    return listaActivas.filter(tarea => tarea.estaVencida(ahora));
}

module.exports = {
    obtenerTareasPrioridadAlta,
    obtenerTareasRelacionadas,
    obtenerTareasVencidas
};
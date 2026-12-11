function fechaValida(texto) {
    // Tiene que ser un texto que se pueda convertir a fecha. Si no es un texto, devuelve false.
    // Si es un texto, lo convertimos a fecha. Si no se puede convertir, devuelve false.
    // Si se puede convertir, devuelve true.
    // Si no lo es, devuelve false, porque no se puede convertir a fecha.

    if(typeof texto !== "string") {
        return false;
    }
       const fecha = new Date(texto);
    if (isNaN(fecha.getTime())) {
        return false;
    }       
    return true;

    
}

// Dificultad válida: 1, 2 o 3. Cualquier otro valor es inválido.
const DIFICULTADES_VALIDAS = [1,2,3];


function dificultadValida(dificultad) {
    if (DIFICULTADES_VALIDAS.includes(dificultad)) {
        return true;
    }else {
        return false;
    }
}


// Estado válido: "PENDING", "IN-PROGRESS", "FINISHED", "CANCELED". Cualquier otro valor es inválido.
const ESTADOS_VALIDOS = ["PENDING", "IN-PROGRESS", "FINISHED", "CANCELED"];

function estadoValido(estado) {

    if (ESTADOS_VALIDOS.includes(estado)) {
        return true;
    } else {
        return false;
    }
}

function tituloValido(titulo) {
    // 1) Tiene que ser un texto asi si es un número, etc.etc.etc, no sirve.
    if (typeof titulo !== "string") {
        return false;
    }

    // 2) No puede estar vacío ni tener solo espacios.
    if (titulo.trim() === "") {
        return false;
    }

    // 3) Máximo 100 caracteres.
    if (titulo.length > 100) {
        return false;
    }

    return true;
}

function descripcionValida(descripcion) {
    // 1) null significa "sin descripción", y eso está permitido.
    if (descripcion === null) {
        return true;
    }

    // 2) Si hay algo, tiene que ser un texto.
    if (typeof descripcion !== "string") {
        return false;
    }

    // 3) Máximo 500 caracteres.
    if (descripcion.length > 500) {
        return false;
    }

    return true;
}


function tareaValida(tarea) {
    // ¿es un objeto? Si es null o un texto, no se puede revisar.
    // Si no es un objeto, devuelve false.
    // Si es un objeto, revisa cada propiedad con las funciones anteriores.
    // Si alguna falla, devuelve false. Si todas pasan, devuelve true.
    
    if (typeof tarea !== "object" || tarea === null) { 
        return false; 
    }
    if (!tituloValido(tarea.titulo)) {
        return false;
    }

    if (!descripcionValida(tarea.descripcion)) {
        return false;
    }
    if (!estadoValido(tarea.estado)) {
        return false;
    }
    if (!dificultadValida(tarea.dificultad)) {
        return false;
    }
    if (!fechaValida(tarea.creacion)) {
        return false;
    }
    if (tarea.ultimaEdicion !== null && !fechaValida(tarea.ultimaEdicion)) {
        return false;
    }
    if (tarea.vencimiento !== null && !fechaValida(tarea.vencimiento)) {
        return false;
    }
    return true;
}

    // 1) titulo: obligatorio -> tituloValido(tarea.titulo)
    // 2) descripcion: puede ser null -> descripcionValida(tarea.descripcion)
    // 3) estado -> estadoValido(tarea.estado)
    // 4) dificultad -> dificultadValida(tarea.dificultad)
    // 5) creacion: obligatoria -> fechaValida(tarea.creacion)
    // 6) ultimaEdicion: si NO es null, tiene que pasar fechaValida
    // 7) vencimiento: si NO es null, tiene que pasar fechaValida
    //
    // Cada uno: si falla, return false. Si pasan todos, return true.

module.exports = { tituloValido, descripcionValida, estadoValido, dificultadValida, fechaValida, tituloValido, descripcionValida, estadoValido, dificultadValida, fechaValida, tareaValida};
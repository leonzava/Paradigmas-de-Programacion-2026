const ESTADOS = {
    "PENDING": "Pendiente",
    "IN-PROGRESS": "En Curso",
    "FINISHED": "Terminada",
    "CANCELED": "Cancelada"
};

const DIFICULTADES = {
    1: "Facil",
    2: "Medio",
    3: "Dificil"
};

// Tablas inversas: del idioma de la app al idioma del archivo.
const ESTADOS_A_ARCHIVO = {
    "Pendiente": "PENDING",
    "En Curso": "IN-PROGRESS",
    "Terminada": "FINISHED",
    "Cancelada": "CANCELED"
};

const DIFICULTADES_A_ARCHIVO = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};

// ---------- IDA: del archivo a la app ----------
function traducirTarea(tarea) {
    let descripcion = "";
    if (tarea.descripcion !== null) {
        descripcion = tarea.descripcion;
    }

    let ultimaEdicion = null;
    if (tarea.ultimaEdicion !== null) {
        ultimaEdicion = new Date(tarea.ultimaEdicion);
    }

    let vencimiento = null;
    if (tarea.vencimiento !== null) {
        vencimiento = new Date(tarea.vencimiento);
    }

    return {
        titulo: tarea.titulo,
        descripcion: descripcion,
        estado: ESTADOS[tarea.estado],
        dificultad: DIFICULTADES[tarea.dificultad],
        creacion: new Date(tarea.creacion),
        ultimaEdicion: ultimaEdicion,
        vencimiento: vencimiento
    };
}

// ---------- VUELTA: de la app al archivo ----------

// Agrega un cero adelante si el número tiene un solo dígito: 5 -> "05".
function dosDigitos(numero) {
    return String(numero).padStart(2, "0");
}

// Convierte un Date al texto del archivo: "2025-10-02T10:30:00" (en hora local, sin "Z").
function fechaATexto(fecha) {
    return fecha.getFullYear() + "-" +
        dosDigitos(fecha.getMonth() + 1) + "-" +
        dosDigitos(fecha.getDate()) + "T" +
        dosDigitos(fecha.getHours()) + ":" +
        dosDigitos(fecha.getMinutes()) + ":" +
        dosDigitos(fecha.getSeconds());
}

// Recibe una tarea de la app y devuelve la misma tarea con el formato del archivo.
function traducirParaArchivo(tarea) {
    let descripcion = null;
    if (tarea.descripcion !== "") {
        descripcion = tarea.descripcion;
    }

    let ultimaEdicion = null;
    if (tarea.ultimaEdicion !== null) {
        ultimaEdicion = fechaATexto(tarea.ultimaEdicion);
    }

    let vencimiento = null;
    if (tarea.vencimiento !== null) {
        vencimiento = fechaATexto(tarea.vencimiento);
    }

    // Las claves van en el mismo orden que el archivo original.
    return {
        titulo: tarea.titulo,
        descripcion: descripcion,
        estado: ESTADOS_A_ARCHIVO[tarea.estado],
        creacion: fechaATexto(tarea.creacion),
        ultimaEdicion: ultimaEdicion,
        vencimiento: vencimiento,
        dificultad: DIFICULTADES_A_ARCHIVO[tarea.dificultad]
    };
}

module.exports = { traducirTarea, traducirParaArchivo };
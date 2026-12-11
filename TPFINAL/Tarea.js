// Este archivo define la CLASE Tarea.
// Una clase es como un MOLDE de galletitas: el molde se escribe una sola vez (acá)
// y cada vez que hacemos "new Tarea(...)" sale una galletita nueva (una tarea) con sus propios datos.
// Lo bueno de la clase es que, además de los datos (título, estado, etc.),
// trae las acciones que la tarea sabe hacer sobre sí misma (eliminarse, decir si está vencida, etc.).

// "randomUUID" genera un ID único larguísimo (tipo "3b241101-e2bb-4255-8caf-4136c566a962").
// Viene incluido en Node (módulo "crypto"), no hay que instalar nada.
const { randomUUID } = require("crypto");

// "class Tarea" declara el molde.
// Por convención, las clases se escriben con la primera letra en mayúscula
// y con un nombre que sea una COSA (un concepto), no una acción.
class Tarea {

    // El "constructor" es la función especial que se ejecuta sola cada vez que hacemos "new Tarea(...)".
    // Recibe UN solo objeto "datos" con los datos de la tarea (así no hay que acordarse del orden de 10 parámetros sueltos).
    // Para cada dato opcional preguntamos: ¿vino? Si vino, lo usamos; si no vino (undefined), usamos un valor por defecto.
    // OJO: si el dato vino como null, se respeta el null (por eso un vencimiento null queda null).
    constructor(datos) {
        // "this" significa "esta tarea que se está creando ahora".
        // this.titulo = datos.titulo guarda el dato ADENTRO de la tarea.

        // id: si no vino uno, generamos uno nuevo y único.
        if (datos.id !== undefined) {
            this.id = datos.id;
        } else {
            this.id = randomUUID();
        }

        // El título es obligatorio: se guarda tal cual vino.
        this.titulo = datos.titulo;

        // descripcion: si no vino, queda vacía.
        if (datos.descripcion !== undefined) {
            this.descripcion = datos.descripcion;
        } else {
            this.descripcion = "";
        }

        // estado: si no vino, la tarea arranca "Pendiente".
        if (datos.estado !== undefined) {
            this.estado = datos.estado;
        } else {
            this.estado = "Pendiente";
        }

        // dificultad: si no vino, arranca "Facil".
        if (datos.dificultad !== undefined) {
            this.dificultad = datos.dificultad;
        } else {
            this.dificultad = "Facil";
        }

        // creacion: si no vino, es la fecha de ahora.
        if (datos.creacion !== undefined) {
            this.creacion = datos.creacion;
        } else {
            this.creacion = new Date();
        }

        // ultimaEdicion: si no vino, es la fecha de ahora.
        if (datos.ultimaEdicion !== undefined) {
            this.ultimaEdicion = datos.ultimaEdicion;
        } else {
            this.ultimaEdicion = new Date();
        }

        // vencimiento: si no vino, la tarea no tiene fecha de vencimiento (null).
        if (datos.vencimiento !== undefined) {
            this.vencimiento = datos.vencimiento;
        } else {
            this.vencimiento = null;
        }

        // eliminada: si no vino, la tarea nace NO eliminada.
        if (datos.eliminada !== undefined) {
            this.eliminada = datos.eliminada;
        } else {
            this.eliminada = false;
        }

        // eliminadaEn: si no vino, no hay fecha de eliminación (null).
        if (datos.eliminadaEn !== undefined) {
            this.eliminadaEn = datos.eliminadaEn;
        } else {
            this.eliminadaEn = null;
        }
    }

    // ¿La tarea sigue activa? Es decir, ¿NO fue eliminada lógicamente?
    // Es PURA: solo mira sus propios datos y devuelve true o false, no cambia nada.
    estaActiva() {
        if (this.eliminada === false) {
            return true;
        } else {
            return false;
        }
    }

    // ¿Es de prioridad alta? En este proyecto "prioridad alta" = dificultad "Dificil".
    // También es PURA.
    esPrioridadAlta() {
        if (this.dificultad === "Dificil") {
            return true;
        } else {
            return false;
        }
    }

    // ¿La tarea está vencida respecto de la fecha "ahora" que le pasan por parámetro?
    // Se la pasamos de afuera (en vez de llamar a new Date() acá adentro) a propósito:
    // así, con los mismos datos, SIEMPRE da el mismo resultado (sigue siendo PURA y se puede probar).
    estaVencida(ahora) {
        // Sin fecha de vencimiento no puede estar vencida.
        if (this.vencimiento === null || this.vencimiento === undefined) {
            return false;
        }
        // Si ya está terminada o cancelada, no tiene sentido decir que está vencida.
        if (this.estado === "Terminada" || this.estado === "Cancelada") {
            return false;
        }
        // Si llegamos acá: tiene fecha y sigue abierta. Está vencida si esa fecha ya pasó.
        // getTime() convierte la fecha en un número (milisegundos) para poder compararlas con "<".
        const fechaVencimiento = new Date(this.vencimiento);
        if (fechaVencimiento.getTime() < ahora.getTime()) {
            return true;
        } else {
            return false;
        }
    }

    // Marca la tarea como eliminada (eliminación LÓGICA: no se borra, solo se marca).
    // Esta NO es pura: cambia los datos de la propia tarea (por eso lo aclaramos).
    eliminar() {
        const fechaEliminacion = new Date();
        this.eliminada = true;
        this.eliminadaEn = fechaEliminacion;
        this.ultimaEdicion = fechaEliminacion;
    }
}

// Exportamos la clase para que otros archivos puedan hacer "new Tarea(...)".
// Va entre llaves para importarla con el mismo estilo que el resto del proyecto: const { Tarea } = require(...)
module.exports = { Tarea };
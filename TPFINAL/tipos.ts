/** Estados válidos dentro de la aplicación en memoria. */
export type EstadoApp = "Pendiente" | "En Curso" | "Terminada" | "Cancelada";

/** Dificultades válidas dentro de la aplicación en memoria. */
export type DificultadApp = "Facil" | "Medio" | "Dificil";

/** Estados válidos en el archivo JSON externo. */
export type EstadoArchivo = "PENDING" | "IN-PROGRESS" | "FINISHED" | "CANCELED";

/** Dificultades válidas en el archivo JSON externo. */
export type DificultadArchivo = 1 | 2 | 3;

/** Estructura de una tarea tal como se guarda y lee en tasks.json. */
export interface TareaArchivo {
    id?: string;
    titulo: string;
    descripcion: string | null;
    estado: EstadoArchivo;
    creacion: string;
    ultimaEdicion: string | null;
    vencimiento: string | null;
    dificultad: DificultadArchivo;
    eliminada?: boolean;
    eliminadaEn?: string | null;
}

/** Datos que recibe el constructor de Tarea al instanciar. */  
export interface DatosTarea {
    id?: string;
    titulo: string;
    descripcion?: string;
    estado?: EstadoApp;
    dificultad?: DificultadApp;
    creacion?: Date;
    ultimaEdicion?: Date | null;
    vencimiento?: Date | null;
    eliminada?: boolean;
    eliminadaEn?: Date | null;
}

/** Estructura del objeto que devuelve obtenerEstadisticas. */
export interface EstadisticasTareas {
    total: number;
    porEstadoCantidad: Record<EstadoApp, number>;
    porEstadoPorcentaje: Record<EstadoApp, number>;
    porDificultadCantidad: Record<DificultadApp, number>;
    porDificultadPorcentaje: Record<DificultadApp, number>;
}
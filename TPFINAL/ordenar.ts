import { Tarea } from "./Tarea";
import { DificultadApp } from "./tipos";

// Tabla de pesos numéricos para ordenar dificultades de menor a mayor.
const PESO_DIFICULTAD: Record<DificultadApp, number> = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};

// Función de orden superior PURA: copia la lista con spread y ordena sin mutar la original.
function copiarYOrdenar(lista: Tarea[], comparar: (a: Tarea, b: Tarea) => number): Tarea[] {
    const copia: Tarea[] = [...lista];
    return copia.sort(comparar);
}

// Ordena alfabéticamente por título (A -> Z) respetando tildes y ñ según configuración local.
export function ordenarPorTitulo(lista: Tarea[]): Tarea[] {
    return copiarYOrdenar(lista, (a: Tarea, b: Tarea) => {
        return a.titulo.localeCompare(b.titulo, "es", { sensitivity: "base" });
    });
}

// Ordena por fecha de creación (de más antigua a más reciente).
export function ordenarPorCreacion(lista: Tarea[]): Tarea[] {
    return copiarYOrdenar(lista, (a: Tarea, b: Tarea) => {
        const tiempoA = new Date(a.creacion).getTime();
        const tiempoB = new Date(b.creacion).getTime();
        return tiempoA - tiempoB;
    });
}

// Convierte el vencimiento en milisegundos; si no tiene vencimiento, devuelve el máximo posible
// para que las tareas sin fecha queden al final.
function valorVencimiento(tarea: Tarea): number {
    if (tarea.vencimiento === null || tarea.vencimiento === undefined) {
        return Number.MAX_SAFE_INTEGER;
    } else {
        const tiempo = new Date(tarea.vencimiento).getTime();
        if (Number.isNaN(tiempo)) {
            return Number.MAX_SAFE_INTEGER;
        } else {
            return tiempo;
        }
    }
}

// Ordena por fecha de vencimiento (próximas primero, sin vencimiento al final).
export function ordenarPorVencimiento(lista: Tarea[]): Tarea[] {
    return copiarYOrdenar(lista, (a: Tarea, b: Tarea) => {
        return valorVencimiento(a) - valorVencimiento(b);
    });
}

// Ordena por dificultad (Facil -> Medio -> Dificil).
export function ordenarPorDificultad(lista: Tarea[]): Tarea[] {
    return copiarYOrdenar(lista, (a: Tarea, b: Tarea) => {
        const pesoA = PESO_DIFICULTAD[a.dificultad];
        const pesoB = PESO_DIFICULTAD[b.dificultad];
        return pesoA - pesoB;
    });
}
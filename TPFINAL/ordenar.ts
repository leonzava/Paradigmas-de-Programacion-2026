import { Tarea } from "./Tarea";
import { DificultadApp } from "./tipos";

/** Contrato que cumplen todos los criterios de orden. */
export interface CriterioOrden {
    ordenar(lista: Tarea[]): Tarea[];
}

/** Valor numérico de cada dificultad. */
const PESO_DIFICULTAD: Record<DificultadApp, number> = {
    "Facil": 1,
    "Medio": 2,
    "Dificil": 3
};


/** Ordena por título, de la A a la Z. */
export class OrdenarPorTitulo implements CriterioOrden {
    /**
     * Función pura.
     * @param lista Tareas a ordenar.
     * @returns Una copia ordenada; la original no cambia.
     */
    public ordenar(lista: Tarea[]): Tarea[] {
    const copia: Tarea[] = [...lista];

    return copia.sort((a: Tarea, b: Tarea) => {
        const tituloA=a.titulo;
        const tituloB=b.titulo;
        const resultadoComparacion = tituloA.localeCompare(tituloB, "es", { sensitivity: "base" });
        return resultadoComparacion;
    });    }               
}


/* Si tu función devuelve un número negativo (por ejemplo -50), .sort() sigue la regla: "ah, negativo -> el primero (a) va antes que el segundo (b)".

Si tu función devuelve cero (0), .sort() dice: "cero -> no hay diferencia, dejálos como están".

Si tu función devuelve un número positivo (por ejemplo +50), .sort() dice: "positivo -> el primero (a) va después que el segundo (b)". */

/** Ordena de la tarea más antigua a la más nueva. */
export class OrdenPorCreacion implements CriterioOrden {
    /**
     * Función pura.
     * @param lista Tareas a ordenar.
     * @returns Una copia ordenada; la original no cambia.
     */
    public ordenar(lista: Tarea[]): Tarea[] {
        // 1. Hacemos una copia de la lista para no tocar la original
        const copia = [...lista];

        // 2. Ordenamos comparando dos tareas por vez: "a" y "b"
        return copia.sort((a: Tarea, b: Tarea) => {
            // 3. Convertimos la fecha de creación de "a" a número (milisegundos)
            const fechaA = new Date(a.creacion);
            const tiempoA = fechaA.getTime();

            // 4. Convertimos la fecha de creación de "b" a número (milisegundos)
            const fechaB = new Date(b.creacion);
            const tiempoB = fechaB.getTime();

            // 5. Restamos: si tiempoA es menor, da negativo -> "a" va primero
            const diferencia = tiempoA - tiempoB;
            return diferencia;
        });
    }
}


/** Ordena de la más fácil a la más difícil. */
export class OrdenPorDificultad implements CriterioOrden {
    /**
     * Función pura.
     * @param lista Tareas a ordenar.
     * @returns Una copia ordenada; la original no cambia.
     */
    public ordenar(lista: Tarea[]): Tarea[] {
        // 1. Copiamos la lista para no modificar el arreglo original
        const copia = [...lista];

        // 2. Comparamos de a dos tareas: "a" y "b"
        return copia.sort((a: Tarea, b: Tarea) => {
            // 3. Buscamos el número de dificultad de "a" y de "b"
            const pesoA = PESO_DIFICULTAD[a.dificultad];
            const pesoB = PESO_DIFICULTAD[b.dificultad];

            // 4. Restamos: si pesoA es menor (ej. 1 - 3 = -2), "a" va primero
            const diferencia = pesoA - pesoB;
            return diferencia;
        });
    }
}

/** Ordena por vencimiento; las que no tienen van al final. */
export class OrdenPorVencimiento implements CriterioOrden {
    /**
     * Función pura.
     * @param tarea Tarea a evaluar.
     * @returns El vencimiento en milisegundos, o un número enorme.
     */
    private obtenerValorVencimiento(tarea: Tarea): number {
        const vencimiento = tarea.vencimiento;

        if (vencimiento === null || vencimiento === undefined) {
            return Number.MAX_SAFE_INTEGER;
        }

        const fecha = new Date(vencimiento);
        const milisegundos = fecha.getTime();

        if (Number.isNaN(milisegundos)) {
            return Number.MAX_SAFE_INTEGER;
        }

        return milisegundos;
    }

    /**
     * Función pura.
     * @param lista Tareas a ordenar.
     * @returns Una copia ordenada; la original no cambia.
     */
    public ordenar(lista: Tarea[]): Tarea[] {
        // 1. Copiamos la lista para no mutar el arreglo original
        const copia = [...lista];

        // 2. Comparamos de a dos tareas: "a" y "b"
        return copia.sort((a: Tarea, b: Tarea) => {
            // 3. Obtenemos el número de vencimiento de cada una
            const valorA = this.obtenerValorVencimiento(a);
            const valorB = this.obtenerValorVencimiento(b);

            // 4. Restamos igual que antes: el que vence antes queda primero
            const diferencia = valorA - valorB;
            return diferencia;
        });
    }
}


/** Relaciona cada opción del menú con su criterio. */
const CRITERIOS_ORDEN: Record<string, CriterioOrden> = {

    "1": new OrdenarPorTitulo(),
    "2": new OrdenPorVencimiento(),
    "3": new OrdenPorCreacion(),
    "4": new OrdenPorDificultad()
};

/**
 * Aplica el criterio elegido usando polimorfismo.
 * Función pura.
 * @param listaActivas Tareas a ordenar.
 * @param opcion Opción del menú.
 * @returns Lista nueva; sin cambios de orden si la opción no existe.
 */
export function aplicarOrden(listaActivas: Tarea[], opcion: string): Tarea[] {
    const criterio: CriterioOrden | undefined = CRITERIOS_ORDEN[opcion];

    if (criterio === undefined) {
        const copiaSinCambios = [...listaActivas];
        return copiaSinCambios;
    }

    const listaOrdenada = criterio.ordenar(listaActivas);
    return listaOrdenada;
}
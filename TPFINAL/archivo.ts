import * as fs from "fs";
import * as path from "path";
import { Tarea } from "./Tarea";
import { traducirParaArchivo } from "./traducir";
import { TareaArchivo } from "./tipos";

/** Ubicación por defecto de tasks.json. */
export const RUTA: string = path.join(__dirname, "tasks.json");

// Lee y parsea tasks.json devolviendo un arreglo de registros sin validar aún,
// o null si el archivo no existe, no es JSON válido o no es un arreglo.

/**
 * Lee el archivo. Los errores se atrapan y se muestran.
 * @param ruta Archivo a leer.
 * @returns Los registros sin validar, o null si falló.
 */

export function leerTareas(ruta: string = RUTA): unknown[] | null {
    let texto: string;

    try {
        texto = fs.readFileSync(ruta, "utf8");
    } catch (error: unknown) {
        const err = error as NodeJS.ErrnoException;
        if (err && err.code === "ENOENT") {
            console.log("No se encontró el archivo tasks.json en la carpeta del proyecto.");
        } else if (error instanceof Error) {
            console.log("No se pudo leer el archivo tasks.json: " + error.message);
        } else {
            console.log("No se pudo leer el archivo tasks.json por un error desconocido.");
        }
        return null;
    }

    let datos: unknown;
    try {
        datos = JSON.parse(texto);
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("El archivo tasks.json no tiene un formato JSON válido: " + error.message);
        } else {
            console.log("El archivo tasks.json no tiene un formato JSON válido.");
        }
        return null;
    }

    if (!Array.isArray(datos)) {
        console.log("El archivo tasks.json debe contener una lista de tareas.");
        return null;
    } else {
        return datos;
    }
}
/**
 * Escribe las tareas en disco. Los errores de escritura se atrapan.
 * @param lista Tareas a guardar.
 * @param ruta Archivo de destino.
 * @returns true si se guardó.
 */



// Traduce las tareas en memoria al formato de archivo y las escribe en disco.
// Devuelve true si guardó bien o false si falló la escritura.
export function guardarTareas(lista: Tarea[], ruta: string = RUTA): boolean {
    let destino: string;
    if (typeof ruta === "string" && ruta.trim() !== "") {
        destino = ruta;
    } else {
        destino = RUTA;
    }

    const paraArchivo: TareaArchivo[] = lista.map((tarea: Tarea) => traducirParaArchivo(tarea));
    const texto: string = JSON.stringify(paraArchivo, null, 2);

    try {
        fs.writeFileSync(destino, texto, "utf8");
        return true;
    } catch (error: unknown) {
        if (error instanceof Error) {
            console.log("No se pudo guardar el archivo: " + error.message);
        } else {
            console.log("No se pudo guardar el archivo por un error desconocido.");
        }
        return false;
    }
}
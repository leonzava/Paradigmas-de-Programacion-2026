import * as readline from "readline";

/** Única interfaz de lectura por consola. */
export const rl: readline.Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

/**
 * Hace una pregunta por consola (declarada, todavía sin uso).
 * Función impura: usa la consola.
 * @param texto Pregunta.
 * @param callback Recibe la respuesta.
 */
export function preguntar(texto: string, callback: (respuesta: string) => void): void {
    rl.question(texto, callback);
}
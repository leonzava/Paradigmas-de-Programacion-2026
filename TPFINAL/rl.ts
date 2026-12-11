import * as readline from "readline";

// Instancia única de readline para interactuar por consola con entrada/salida estándar.
export const rl: readline.Interface = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Envuelve rl.question manteniendo la firma explícita de texto y callback.
export function preguntar(texto: string, callback: (respuesta: string) => void): void {
    rl.question(texto, callback);
}
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parsearFecha = parsearFecha;
// Convierte un texto con formato DD/MM/AAAA o DD-MM-AAAA en un objeto Date válido.
// Si el formato es incorrecto o la fecha no existe en el calendario (ej.: 30/02), devuelve null.
function parsearFecha(texto) {
    if (typeof texto !== "string") {
        return null;
    }
    else {
        const limpio = texto.trim();
        if (limpio === "") {
            return null;
        }
        else {
            const partes = limpio.split(/[\/-]/);
            if (partes.length !== 3) {
                return null;
            }
            else {
                const diaTexto = partes[0];
                const mesTexto = partes[1];
                const anioTexto = partes[2];
                const dia = Number(diaTexto);
                const mes = Number(mesTexto);
                const anio = Number(anioTexto);
                if (!Number.isInteger(dia) ||
                    !Number.isInteger(mes) ||
                    !Number.isInteger(anio)) {
                    return null;
                }
                else if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
                    return null;
                }
                else {
                    const fecha = new Date(anio, mes - 1, dia);
                    const marcasTiempo = fecha.getTime();
                    if (Number.isNaN(marcasTiempo)) {
                        return null;
                    }
                    else if (fecha.getFullYear() !== anio ||
                        fecha.getMonth() !== mes - 1 ||
                        fecha.getDate() !== dia) {
                        // Evita que JavaScript desborde fechas inexistentes (por ejemplo 30/02 -> 02/03).
                        return null;
                    }
                    else {
                        return fecha;
                    }
                }
            }
        }
    }
}

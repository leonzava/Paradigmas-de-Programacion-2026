"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.RUTA = void 0;
exports.leerTareas = leerTareas;
exports.guardarTareas = guardarTareas;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const traducir_1 = require("./traducir");
// Ruta por defecto al archivo tasks.json dentro de la carpeta del módulo.
exports.RUTA = path.join(__dirname, "tasks.json");
// Lee y parsea tasks.json devolviendo un arreglo de registros sin validar aún,
// o null si el archivo no existe, no es JSON válido o no es un arreglo.
function leerTareas(ruta = exports.RUTA) {
    let texto;
    try {
        texto = fs.readFileSync(ruta, "utf8");
    }
    catch (error) {
        const err = error;
        if (err && err.code === "ENOENT") {
            console.log("No se encontró el archivo tasks.json en la carpeta del proyecto.");
        }
        else if (error instanceof Error) {
            console.log("No se pudo leer el archivo tasks.json: " + error.message);
        }
        else {
            console.log("No se pudo leer el archivo tasks.json por un error desconocido.");
        }
        return null;
    }
    let datos;
    try {
        datos = JSON.parse(texto);
    }
    catch (error) {
        if (error instanceof Error) {
            console.log("El archivo tasks.json no tiene un formato JSON válido: " + error.message);
        }
        else {
            console.log("El archivo tasks.json no tiene un formato JSON válido.");
        }
        return null;
    }
    if (!Array.isArray(datos)) {
        console.log("El archivo tasks.json debe contener una lista de tareas.");
        return null;
    }
    else {
        return datos;
    }
}
// Traduce las tareas en memoria al formato de archivo y las escribe en disco.
// Devuelve true si guardó bien o false si falló la escritura.
function guardarTareas(lista, ruta = exports.RUTA) {
    let destino;
    if (typeof ruta === "string" && ruta.trim() !== "") {
        destino = ruta;
    }
    else {
        destino = exports.RUTA;
    }
    const paraArchivo = lista.map((tarea) => (0, traducir_1.traducirParaArchivo)(tarea));
    const texto = JSON.stringify(paraArchivo, null, 2);
    try {
        fs.writeFileSync(destino, texto, "utf8");
        return true;
    }
    catch (error) {
        if (error instanceof Error) {
            console.log("No se pudo guardar el archivo: " + error.message);
        }
        else {
            console.log("No se pudo guardar el archivo por un error desconocido.");
        }
        return false;
    }
}

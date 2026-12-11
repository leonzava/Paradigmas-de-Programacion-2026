// Copiamos el arreglo recibido en uno nuevo para no modificar el arreglo original
// cada vez que el usuario ordena desde el menú.
function copiarLista(lista) {
    const copia = [];
    for (const tarea of lista) {
        copia.push(tarea);
    }
    return copia;
}

// Convierte la dificultad en un número para poder compararla de menor a mayor.
function valorDificultad(dificultad) {
    if (dificultad === "Facil") {
        return 1;
    } else if (dificultad === "Medio") {
        return 2;
    } else if (dificultad === "Dificil") {
        return 3;
    } else {
        return 0;
    }
}

// Ordena por título alfabéticamente (A -> Z) usando un intercambio simple con if / else.
function ordenarPorTitulo(lista) {
    const resultado = copiarLista(lista);

    for (let i = 0; i < resultado.length; i++) {
        for (let j = i + 1; j < resultado.length; j++) {
            const tituloA = String(resultado[i].titulo).toLowerCase();
            const tituloB = String(resultado[j].titulo).toLowerCase();

            if (tituloA > tituloB) {
                const aux = resultado[i];
                resultado[i] = resultado[j];
                resultado[j] = aux;
            }
        }
    }

    return resultado;
}

// Ordena por fecha de vencimiento (más próxima primero).
// Si una tarea no tiene vencimiento (null), la mandamos al final.
function ordenarPorVencimiento(lista) {
    const resultado = copiarLista(lista);

    for (let i = 0; i < resultado.length; i++) {
        for (let j = i + 1; j < resultado.length; j++) {
            const vencA = resultado[i].vencimiento;
            const vencB = resultado[j].vencimiento;

            if (vencA === null && vencB === null) {
                // Ambas sin vencimiento: no se intercambian.
            } else if (vencA === null) {
                // La tarea i no tiene fecha y la j sí: i pasa después de j.
                const aux = resultado[i];
                resultado[i] = resultado[j];
                resultado[j] = aux;
            } else if (vencB === null) {
                // La tarea i tiene fecha y la j no: i ya va antes que j.
            } else {
                const tiempoA = new Date(vencA).getTime();
                const tiempoB = new Date(vencB).getTime();

                if (tiempoA > tiempoB) {
                    const aux = resultado[i];
                    resultado[i] = resultado[j];
                    resultado[j] = aux;
                }
            }
        }
    }

    return resultado;
}

// Ordena por fecha de creación (de más antigua a más reciente).
function ordenarPorCreacion(lista) {
    const resultado = copiarLista(lista);

    for (let i = 0; i < resultado.length; i++) {
        for (let j = i + 1; j < resultado.length; j++) {
            const creacionA = new Date(resultado[i].creacion).getTime();
            const creacionB = new Date(resultado[j].creacion).getTime();

            if (creacionA > creacionB) {
                const aux = resultado[i];
                resultado[i] = resultado[j];
                resultado[j] = aux;
            }
        }
    }

    return resultado;
}

// Ordena por dificultad (Facil -> Medio -> Dificil).
function ordenarPorDificultad(lista) {
    const resultado = copiarLista(lista);

    for (let i = 0; i < resultado.length; i++) {
        for (let j = i + 1; j < resultado.length; j++) {
            const difA = valorDificultad(resultado[i].dificultad);
            const difB = valorDificultad(resultado[j].dificultad);

            if (difA > difB) {
                const aux = resultado[i];
                resultado[i] = resultado[j];
                resultado[j] = aux;
            }
        }
    }

    return resultado;
}

module.exports = {
    ordenarPorTitulo,
    ordenarPorVencimiento,
    ordenarPorCreacion,
    ordenarPorDificultad
};
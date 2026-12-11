function parsearFecha(texto) {
    const partes = texto.trim().split(/[\/-]/);
    //texto.trim() saca espacios al principio y al final
    //.split(/[\/-]/) corta el texto donde haya / o -

    if (partes.length !== 3) return null;

    //si no hay 3 partes, no es una fecha valida, obliga que sea xx/xx/xxxx

    const [dia, mes, anio] = partes.map(Number);

    // partes.map(Number) convierte cada parte a numero, si no puede devuelve NaN

    if (
        !Number.isInteger(dia) ||
        !Number.isInteger(mes) ||
        !Number.isInteger(anio)

        // aca basciamente revisa si un num es entero!
    ) {
        return null; // si alguna parte no es un numero entero, devuelve null
    }

    if (mes < 1 || mes > 12 || dia < 1 || dia > 31) {
        return null;

        //filtro rapido pa ver si el mes y el dia estan en rango, si no, devuelve null
    }

    const fecha = new Date(anio, mes - 1, dia);
    if (isNaN(fecha.getTime())) return null;

    // verifica que el señor JS no haya desbordado el día o el mes xd (ej. 30/02 -> 02/03)
    if (
        fecha.getFullYear() !== anio ||
        fecha.getMonth() !== mes - 1 ||
        fecha.getDate() !== dia
    ) {
        return null;
    }

    return fecha;
}
module.exports = { parsearFecha };

//JS solo toma las fechas validas, si le das una fecha invalida, la convierte a otra fecha valida, por eso casos como 30/02 se convierten a 02/03..... y eso NOO es lo que queremos, por eso hacemos la verificacion final de que el dia, mes y año sean los mismos que los que pusimos al crear la fecha, fino señores
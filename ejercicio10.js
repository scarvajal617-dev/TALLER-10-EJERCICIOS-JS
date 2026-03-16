// 10. Transformar nombres a mayúsculas
function nombresMayusculas(listaPersonas) {
    return listaPersonas.map(persona => {
        return persona.nombre.toUpperCase();
    });
}

console.log("\nNombres Mayúsculas:");
const personasEjemplo = [
    {nombre: "ana"},
    {nombre: "luis"},
    {nombre: "carlos"}
];
console.log(nombresMayusculas(personasEjemplo)); 
console.log(personasEjemplo); 
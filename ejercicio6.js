// 6. Promedio de notas de estudiantes
function promedioEstudiantes(estudiantes) {
   
    estudiantes.forEach(estudiante => {
        let sumaNotas = 0;
        estudiante.notas.forEach(nota => {
            sumaNotas += nota;
        });
        let promedio = sumaNotas / estudiante.notas.length;
        console.log(`${estudiante.nombre} : ${promedio}`);
    });
}

console.log("\nPromedio Estudiantes:");
const estudiantesEjemplo = [
    {nombre: "Ana", notas: [4.0, 5.0, 3.0, 4.5]},
    {nombre: "Luis", notas: [3.0, 2.0, 4.0, 5.0]},
    {nombre: "María", notas: [5.0, 5.0, 4.5, 4.0]}
];
promedioEstudiantes(estudiantesEjemplo);

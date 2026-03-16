// 3. buscar número en matriz
function buscarNumero(matriz, numeroBuscado) {
    // Requisito: Recorrer la matriz
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            if (matriz[i][j] === numeroBuscado) {
                console.log(`Número ${numeroBuscado} encontrado en: Fila ${i}, Columna ${j}`);
                // Si solo quieres el primero, podrías agregar un return aquí, 
                // pero el ejercicio dice recorrer la matriz.
            }
        }
    }
}
console.log("\n Buscar Número en Matriz:");
const matrizEjemplo = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
buscarNumero(matrizEjemplo, 5);  
buscarNumero(matrizEjemplo, 9);  
buscarNumero(matrizEjemplo, 6);

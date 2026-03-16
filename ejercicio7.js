// contar numeros pares en matriz
function contarPares(matriz) {
    let cantidadPares = 0;
    // Recorrer la matriz
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            if (matriz[i][j] % 2 === 0) {
                cantidadPares++;
            }
        }
    }
    return cantidadPares;
}
console.log("\nContar Pares en Matriz:");
const matrizEjemplo = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
console.log(contarPares(matrizEjemplo));
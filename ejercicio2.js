// 2. Sumar matriz
function sumarMatriz(matriz) {
    let sumaTotal = 0;
    for (let i = 0; i < matriz.length; i++) {
        for (let j = 0; j < matriz[i].length; j++) {
            sumaTotal += matriz[i][j];
        }
    }
    return sumaTotal;
}
console.log(sumarMatriz([[1,2,3],[4,5,6],[7,8,9]]));
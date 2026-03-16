
// 1. Verificar fila de Sudoku
function verificarFila(fila) {
    let esValida = true;
    let numerosVistos = [];
    fila.forEach(numero => {
        if (numerosVistos.includes(numero)) {
            esValida = false;
        }
        numerosVistos.push(numero);
    });
    return esValida;
}

console.log(verificarFila([5,3,4,6,7,8,9,3,2])); 
console.log(verificarFila([5,3,4,6,7,8,9,1,2]));
console.log(verificarFila([1,2,3,4,5,6,7,8,9]));
console.log(verificarFila([1,2,3,4,5,6,7,8,1]));



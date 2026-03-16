function valorInventario() {
    let productos = [
        { nombre: "Arroz", precio: 1000, stock: 5 },
        { nombre: "Frijoles", precio: 2000, stock: 3 },
        { nombre: "Lentejas", precio: 1500, stock: 10 }
    ];
    let valorTotal = 0;
    productos.forEach(producto => {
        valorTotal += producto.precio * producto.stock;
    });
    return valorTotal;
}
function calcularIVA() {
    let precios = [1000, 2000, 1500];
    return precios.map(precio => precio * 1.19);
}
console.log("Valor total del inventario:", valorInventario());
//.ejercicio5
console.log("Precios con IVA:", calcularIVA());

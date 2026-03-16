// total de paginas de biblioteca
function totalPaginas(biblioteca) {
    let total = 0;
    // Requisito: Usar forEach sobre los libros
    biblioteca.libros.forEach(libro => {
        total += libro.paginas;
    });
    return total;
}

// Prueba
const bibliotecaEjemplo = {
    libros: [
        { titulo: "Libro A", paginas: 300 },
        { titulo: "Libro B", paginas: 150 },
        { titulo: "Libro C", paginas: 450 }
    ]
};
console.log("Total de páginas en la biblioteca:", totalPaginas(bibliotecaEjemplo));

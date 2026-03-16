// ==========================================
// 9. Jugador con mayor puntaje
// ==========================================
function mejorJugador(jugadores) {
    let mejorPuntaje = -1;
    let nombreGanador = "";

    // Recorrer cada jugador con forEach
    jugadores.forEach(jugador => {
        let puntajeTotal = 0;
        
        // Sumar todos los puntos del jugador
        jugador.puntos.forEach(punto => {
            puntajeTotal += punto;
        });

        // Comparar si este jugador tiene más puntos que el mejor actual
        if (puntajeTotal > mejorPuntaje) {
            mejorPuntaje = puntajeTotal;
            nombreGanador = jugador.nombre;
        }
    });

    console.log(`El jugador con mayor puntaje es: ${nombreGanador}`);
}

// --- PRUEBA PARA EL EJERCICIO 9 ---
console.log("\n--- Prueba 9: Mejor Jugador ---");
const jugadoresEjemplo = [
    {nombre: "Carlos", puntos: [10, 20, 30]}, // Total: 60
    {nombre: "Maria", puntos: [15, 25, 10]}   // Total: 50
];
mejorJugador(jugadoresEjemplo);
// Debería salir: El jugador con mayor puntaje es: Carlos
let tablero = [1, 2, 3, 4, 5, 6, 7, 8, ""];

mezclar();
renderizar();

function mezclar() {
    for (let i = tablero.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [tablero[i], tablero[j]] = [tablero[j], tablero[i]];
    }
}

function mover(index) {
    let vacio = tablero.indexOf("");

    let movimientos = [
        index - 1,
        index + 1,
        index - 3,
        index + 3
    ];

    if (movimientos.includes(vacio)) {
        [tablero[index], tablero[vacio]] = [tablero[vacio], tablero[index]];
        renderizar();
        verificarVictoria();
    }
}

function renderizar() {
    let celdas = document.getElementsByClassName("cell");

    for (let i = 0; i < tablero.length; i++) {
        celdas[i].textContent = tablero[i];
    }
}

function verificarVictoria() {
    let correcto = [1, 2, 3, 4, 5, 6, 7, 8, ""];

    if (tablero.join() === correcto.join()) {
        document.getElementById("mensaje").textContent = "¡Ganaste!";
    }
}

function reiniciar() {
    mezclar();
    renderizar();
    document.getElementById("mensaje").textContent = "";
}
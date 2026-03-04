// =============================
// VARIABLES Y CONSTANTES
// =============================

const MAX_RONDAS = 3;
let resultados = [];

// =============================
// FUNCIONES
// =============================

// 1️⃣ Función de entrada de datos
function pedirDatos() {
    let nombre = prompt("Ingresa el nombre del caballero:");
    let fuerza = Number(prompt("Ingresa su nivel de fuerza (1-10):"));

    return { nombre, fuerza };
}

// 2️⃣ Función de procesamiento
function calcularVictoria(caballero) {
    let enemigo = Math.floor(Math.random() * 10) + 1;
    console.log("Fuerza enemiga:", enemigo);

    if (caballero.fuerza >= enemigo) {
        return caballero.nombre + " ganó la batalla.";
    } else {
        return caballero.nombre + " perdió la batalla.";
    }
}

// 3️⃣ Función de salida
function mostrarResultados() {
    alert("=== RESULTADOS FINALES ===\n\n" + resultados.join("\n"));
    console.log("Resultados finales:", resultados);
}

// =============================
// FUNCIÓN PRINCIPAL
// =============================

function iniciarSimulador() {

    resultados = [];

    let confirmarInicio = confirm("¿Deseas iniciar el simulador?");

    if (!confirmarInicio) {
        alert("Simulador cancelado.");
        return;
    }

    for (let i = 0; i < MAX_RONDAS; i++) {
        let caballero = pedirDatos();
        let resultado = calcularVictoria(caballero);
        resultados.push(resultado);
    }

    mostrarResultados();
}

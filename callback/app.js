// =========================================================
// 🐾 OPERACIÓN C.A.L.L.B.A.C.K. 🚨
// =========================================================

// 🛡️ FASE 1: Vulnerar el Escáner de Acceso
function hackear_terminal(callback) {
    let dato = prompt("Ingrese el PIN de acceso numérico para el rescate felino:");

    // Valida que el dato exista, no esté vacío y sea un número (!isNaN)
    if (dato !== null && dato.trim() !== "" && !isNaN(dato)) {
        callback("Acceso concedido. Código numérico aceptado. Gatitos a salvo en el primer perímetro.");
    } else {
        callback("¡ALARM! Caracteres inválidos detectados. Despliegue de seguridad iniciado.");
    }
}

// ⏱️ FASE 2: apertura de la Bóveda 
function decodificar_frecuencia(numero, callback) {
    let sumaImpares = 0;

    // Recorre hasta el número ingresado y suma solo los impares
    for (let i = 1; i <= numero; i++) {
        if (i % 2 !== 0) {
            sumaImpares += i;
        }
    }

    console.log("Calculando frecuencia... esperando 5 segundos...");

    // setTimeout: Espera 5000ms (5s) antes de ejecutar el callback
    setTimeout(() => {
        callback(`Bóveda abierta. La frecuencia de resonancia fue ${sumaImpares}. Este cálculo se completó hace 5 segundos.`);
    }, 5000);
}

// ☢️ FASE 3: Sobrecarga del Núcleo de Estambre
function sobrecargar_nucleo(numero, callback_exito, callback_peligro) {
    let granTotal = 0;

    // Realiza las sumatorias sucesivas mediante bucles anidados
    for (let i = 1; i <= numero; i++) {
        let sumaParcial = 0;
        for (let j = 1; j <= i; j++) {
            sumaParcial += j;
        }
        granTotal += sumaParcial;
    }

    // Decide qué callback disparar dependiendo del resultado total
    if (granTotal < 1000) {
        callback_exito(`Sistema desactivado con éxito. Michis liberados. Carga inyectada: ${granTotal}`);
    } else {
        callback_peligro(`¡PELIGRO INMINENTE! Sobrecarga de ${granTotal} detectada. El núcleo colapsará.`);
    }
} //termina la función sobrecargar_nucleo
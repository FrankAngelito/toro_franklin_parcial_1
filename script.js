function generarFibonacci(cantidad) {
    const arr = [];
    for (let i = 0; i < cantidad; i++) {
        if (i === 0) arr.push(0);
        else if (i === 1) arr.push(1);
        else arr.push(arr[i - 1] + arr[i - 2]);
    }
    return arr;
}

function createFiboGrid(cantidad, content) {
    content.innerHTML = "";
    const fibo = generarFibonacci(cantidad);

    let pares = 0, impares = 0, suma = 0;

    for (let i = 0; i < cantidad; i++) {
        const valor = fibo[i];
        const card = document.createElement("div");
        card.classList.add("card");

        const esPar = valor % 2 === 0;
        card.classList.add(esPar ? "par" : "impar");

        card.innerHTML = `
            <h3>F(${i + 1})</h3>
            <p>Valor: ${valor}</p>
            <p>${esPar ? "PAR" : "IMPAR"}</p>
        `;

        content.appendChild(card);

        if (esPar) pares++; else impares++;
        suma += valor;
    }

    actualizarStats(cantidad, pares, impares, suma);
}

function actualizarStats(total, pares, impares, suma) {
    document.getElementById("stTotal").textContent = total;
    document.getElementById("stPares").textContent = pares;
    document.getElementById("stImpares").textContent = impares;
    document.getElementById("stSuma").textContent = suma;

    document.getElementById("stats").classList.remove("hidden");
}

function iniciarFibonacci() {
    const cantidad = parseInt(document.getElementById("cantidad").value);
    const error = document.getElementById("error");

    if (isNaN(cantidad) || cantidad < 1 || cantidad > 50) {
        error.textContent = "Ingrese un número entre 1 y 50.";
        return;
    }

    error.textContent = "";
    createFiboGrid(cantidad, document.getElementById("game"));
}

function limpiar() {
    document.getElementById("cantidad").value = "";
    document.getElementById("game").innerHTML = "";
    document.getElementById("stats").classList.add("hidden");
    document.getElementById("error").textContent = "";
}

document.getElementById("generar-fibo").onclick = iniciarFibonacci;
document.getElementById("limpiar").onclick = limpiar;
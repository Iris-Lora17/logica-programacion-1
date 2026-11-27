
function compararNumeros() {

    // Solicitar los tres números
    let numero1 = Number(prompt("Ingresa el primer número"));
    let numero2 = Number(prompt("Ingresa el segundo número"));
    let numero3 = Number(prompt("Ingresa el tercer número"));

    let mayor, centro, menor;

    // Identificar el número mayor
    if (numero1 >= numero2 && numero1 >= numero3) {
        mayor = numero1;
    } else if (numero2 >= numero1 && numero2 >= numero3) {
        mayor = numero2;
    } else {
        mayor = numero3;
    }

    // Identificar el número menor
    if (numero1 <= numero2 && numero1 <= numero3) {
        menor = numero1;
    } else if (numero2 <= numero1 && numero2 <= numero3) {
        menor = numero2;
    } else {
        menor = numero3;
    }

  

    // Mostrar resultados en el DOM
    let resultado = document.getElementById("resultado");

    resultado.innerHTML = `
        <h2>Resultados</h2>

        <p>Número mayor: ${mayor}</p>
        <p>Número del centro: ${centro}</p>
        <p>Número menor: ${menor}</p>

        <h3>De mayor a menor:</h3>
        <p>${mayor}, ${centro}, ${menor}</p>

        <h3>De menor a mayor:</h3>
        <p>${menor}, ${centro}, ${mayor}</p>
    `;

}


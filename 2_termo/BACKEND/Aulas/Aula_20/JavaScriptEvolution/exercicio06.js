const readline = require("readline-sync");

const valor = readline.question("Valor da compra: ") 
let desconto = 0

if (valor < 100) {
    desconto = 0
} else if (valor < 300) {
    desconto = valor * 0.05;
} else if (valor < 500) {
    desconto = valor * 0.10;
} else {
    desconto = valor * 0.15;
}

console.log(`Compra: ${valor} | Desconto: ${desconto} 
Total: ${valor - desconto}`)

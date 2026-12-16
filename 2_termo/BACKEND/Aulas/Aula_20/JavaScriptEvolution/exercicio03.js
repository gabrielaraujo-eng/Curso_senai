const readline = require("readline-sync");

const nome = readline.question("Nome do produto: ");
const preco = readline.questionFloat("Preco unitario: ");
const qnt = readline.questionFloat("Quantidade: ");
const total = preco * qnt

console.log(`${nome} | R$ ${preco.toFixed(2)} | Quantidade: ${qnt}
Total: R$ ${total.toFixed(2)}`)

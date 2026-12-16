const readline = require("readline-sync");

const nome = readline.question("Digite o nome do produto: ");
const qnt = readline.questionFloat("Digite a quantidade do produto: ");
const preco = readline.questionFloat("Digite o preco do produto: ");
const valorTotal = qnt * preco;

estoque = {
    id: 1,
    nome: nome,
    quantidade: qnt,
    preco: preco,
    valorTotal: valorTotal
}

console.log(estoque);
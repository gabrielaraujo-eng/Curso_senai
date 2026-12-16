const readline = require("readline-sync");
const nome = readline.question("Nome: ");
const idade = readline.questionInt("Idade: ");
const cidade = readline.question("Cidade: ")

console.log(`Ola, ${nome}! Voce tem ${idade} anos e mora em ${cidade}.`)
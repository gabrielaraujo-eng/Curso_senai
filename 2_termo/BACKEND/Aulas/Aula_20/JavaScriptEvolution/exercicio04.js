const readline = require("readline-sync");

const nome = readline.question("Nome: ")

const num1 = readline.questionFloat("Numero 1: ");
const num2 = readline.questionFloat("Numero 2: ");
const num3 = readline.questionFloat("Numero 3: ");
const num4 = readline.questionFloat("Numero 4: ");

const media = (num1+num2+num3+num4)/4

console.log(`${nome} | ${num1}, ${num2}, ${num3}, ${num4} -> Media: ${media.toFixed(2)}`)
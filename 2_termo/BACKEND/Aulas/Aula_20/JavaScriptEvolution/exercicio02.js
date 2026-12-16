const readline = require("readline-sync");

const num1 = readline.questionFloat("Numero 1: ");
const num2 = readline.questionFloat("Numero 2: ");

const soma = num1 + num2
const subtracao = num1 - num2
const multiplicacao = num1 * num2
const divisao = num1 / num2
const resto = num1 % num2

if (num1 === 0 || num2 === 0) {
    console.log("Nao é possivel dividir por zero ou ter resto de 0. \n");  
}

console.log(`${num1} e ${num2} -> Soma: ${soma} | Subtracao: ${subtracao}
Multiplicacao: ${multiplicacao} | Divisao: ${divisao.toFixed(2)} | Resto: ${resto}`)


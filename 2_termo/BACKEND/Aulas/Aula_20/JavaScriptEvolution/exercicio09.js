const readline = require("readline-sync");

function soma(a, b) {
    return a + b
}
function subtracao(a, b) {
    return a - b
}
function multiplicacao(a, b) {
    return a * b
}
function divisao(a, b) {
    return a / b
}
function resto(a, b) {
    return a % b
} 

while (true) {
    console.log("1 - Soma")
    console.log("2 - Subtracao")
    console.log("3 - Multiplicacao")
    console.log("4 - Divisao")
    console.log("5 - Resto da divisao")
    console.log("0 - Sair")
    const opcao = readline.question("Escolha uma operacao: ")

    if (opcao === "0") {
        console.log("Saindo...")
        break
    }

    const a = readline.questionFloat("Numero 1: ");
    const b = readline.questionFloat("Numero 2: ");


    if (opcao === "1") {
        console.log(`Resultado: ${soma(a, b)}`)
    }
    if (opcao === "2") {
        console.log(`Resultado: ${subtracao(a, b)}`)
    }
    if (opcao === "3") {
        console.log(`Resultado: ${multiplicacao(a, b)}`)
    }
    if (opcao === "4") {
        console.log(`Resultado: ${divisao(a, b)}`)
    }
    if (opcao === "5") {
        console.log(`Resultado: ${resto(a, b)}`)
    }
    if (opcao >= "6" || opcao < "0") {
        console.log("Opcoo invalida")
        continue
    }
    if (a === 0 || b === 0 && (opcao === "4" || opcao === "5")) {
        console.log("Não e possivel dividir por 0")
        continue
    }
}
const readline = require("readline-sync");

const nome = readline.question("Nome: ") 
const media = readline.questionFloat("Media: ")

if (media >= 70 && media <= 100) {
    console.log(`Media: ${media} -> ${nome}, Aprovado`)
} else if (media >= 50) {
    console.log(`Media: ${media} -> ${nome}, Recuperacao`)
} else {
    console.log(`Media: ${media} -> ${nome}, Reprovado`)
}              
const readline = require("readline-sync");

const notas = [80, 50, 90, 60, 100]

function maiornota(notas) {
    let maior = notas[0]
    for (let i = 1; i < notas.length; i++) {
        if (notas[i] > maior) {
            maior = notas[i]
        }
    }
    return maior;
}
function menornota(notas) {
    let menor = notas[0]
    for (let i = 1; i < notas.length; i++) {
        if (notas[i] < menor) {
            menor = notas[i]
        }
    }
    return menor;
}
function media(notas) {
    let media = 0
    for (let i = 0; i < notas.length; i++) {
        media += notas[i]
    }
    return media / notas.length;
}
function contagem(notas) {
    let contagem = 0
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] >= 70) {
            contagem++
        }
    }
    return contagem;
}
function contagem2(notas) {
    let contagem2 = 0
    for (let i = 0; i < notas.length; i++) {
        if (notas[i] < 70) {
            contagem2++
        }
    }
    return contagem2;
}

console.log(`${notas} -> Maior nota: ${maiornota(notas)}, Menor nota: ${menornota(notas)}
Media: ${media(notas).toFixed(2)} | Acima de 70: ${contagem(notas)} | Abaixo de 70: ${contagem2(notas)}`)
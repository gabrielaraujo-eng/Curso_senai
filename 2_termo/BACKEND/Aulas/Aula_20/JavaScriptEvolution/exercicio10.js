const readline = require("readline-sync");

const alunos = []

for (let i = 0; i < 5; i++) {
    const aluno = readline.question("Nome: ")
    alunos.push(aluno) 
}

for (let i = 0; i < alunos.length; i++) {
    console.log(`${i+1} - ${alunos[i]}`)
}
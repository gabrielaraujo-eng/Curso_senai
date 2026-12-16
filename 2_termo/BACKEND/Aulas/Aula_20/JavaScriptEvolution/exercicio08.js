const readline = require("readline-sync");

const usuario = "admin"
const senha = "1234"

let tentativas = 0

while (tentativas < 3) {
const login = readline.question("Usuario: ")
const password = readline.question("Senha: ")

if (login === usuario && password === senha) {
    console.log(`Usuario: ${login} | Senha: ${password} -> Acesso permitido`)
    break;
} else {
    console.log(`Usuario: ${login} | Senha: ${password} -> Acesso negado`)
}
console.log(`Tentativa: ${tentativas+1} de 3`)
tentativas++
}
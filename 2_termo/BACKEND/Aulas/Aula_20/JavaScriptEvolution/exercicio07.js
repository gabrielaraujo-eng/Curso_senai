const readline = require("readline-sync");
const num = readline.question("Numero inteiro: ") 

for (let i = 0; i < 10; i++) {
    console.log(`${num} x ${i+1} = ${num*(i+1)}`)
}
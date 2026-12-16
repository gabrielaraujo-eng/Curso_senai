const readline = require("readline-sync");

const fs = require("fs");
const arquivo = __dirname + "/produtos.json";

if (!fs.existsSync(arquivo)) {
    fs.writeFileSync(arquivo, "[]", "utf8");
}

let produtos = []

const texto = fs.readFileSync(arquivo, "utf8");
produtos = JSON.parse(texto);

function cadastrar() {
    const nome = readline.question("Digite o nome do produto: ");
    const qnt = readline.questionFloat("Digite a quantidade do produto: ");
    const preco = readline.questionFloat("Digite o preco do produto: ");
    const valorTotal = qnt * preco;
    let id = 0
    if (produtos.length === 0) {
        id = 1
    } else {
        id = produtos.length + 1
    }  
    produtos.push({
        id: id,
        nome: nome,
        quantidade: qnt,
        preco: preco,
        valorTotal: valorTotal
    })

    const textoAtualizado = JSON.stringify(produtos, null, 2);
    fs.writeFileSync(arquivo, textoAtualizado);
    console.log("Produto cadastrado e salvo no JSON.");

}

while (true) {
    console.log("\nCADASTRO DE PRODUTO\n");
    console.log("1 - Cadastrar produto");
    console.log("0 - Encerrar cadastro");
    const opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 0) {
        console.log("Cadastro encerrado. Os dados estao salvos em produtos.json");
        break;
    } else if (opcao !== 1) {
        console.log("Opcao invalida. Tente novamente.");
        continue;
    }
    cadastrar();
}
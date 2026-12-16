const readline = require("readline-sync");

function adicionar() {
    const nome = readline.question("Digite o nome do produto: ");
    produtos.push(nome);
}

function listar() {
    console.log("Produtos cadastrados:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`${i + 1} - ${produtos[i]}`);
    }
}


function pesquisar() {
    const nome = readline.question("Digite o nome do produto a ser pesquisado: ");

    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i] === nome) {
            console.log(`Produto encontrado: ${produtos[i]}`);
            return;
        }
    }
    console.log("Produto não encontrado");
    console.log("Digitou o nome errado ou o produto não está cadastrado");
}

const produtos = []

while (true) {
    console.log("----------------------------")
    console.log("1 - Adicionar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Pesquisar produto");
    console.log("0 - Sair");
    const opcao = readline.question("Escolha uma opcao: ");

    if (opcao === "0") {
        console.log("Saindo...");
        break;
    }
    if (opcao === "1") {
        adicionar();
        continue;
    }
    if (opcao === "2") {
        listar();
        continue;
    }
    if (opcao === "3") {
        pesquisar();
        continue;
    }
}
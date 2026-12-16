const readline = require("readline-sync");

const produtos = []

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
}

function listar() {
    console.log("Produtos cadastrados:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`ID: ${produtos[i].id} - Nome: ${produtos[i].nome} - Quantidade: ${produtos[i].quantidade} - Preço: ${produtos[i].preco} - Valor Total: ${produtos[i].valorTotal}`);
    }
}

while (true) {
    console.log("----------------------------")
    console.log("1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("0 - Sair");
    const opcao = readline.question("Escolha uma opcao: ");

    if (opcao === "0") {
        console.log("Saindo...");
        break;
    }
    if (opcao === "1") {
        cadastrar();
        continue;
    }
    if (opcao === "2") {
        listar();
        continue;
    }
}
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

function listar() {
    console.log("Produtos cadastrados:");
    for (let i=0; i<produtos.length;i++) {
        console.log("ID:", produtos[i].id, "-", produtos[i].nome,"- Quantidade:", produtos[i].quantidade);
    }
    fs.readFileSync(arquivo, "utf8");
}

function buscarIndice(produtos, id) {
    for (let i=0; i<produtos.length;i++) {
        if(produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

function pesquisarPorId() { 
    const id = readline.questionInt("Digite o ID do produto a ser pesquisado: ");
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        console.log("Produto encontrado:");
        console.log("ID:", produtos[indice].id, "-", produtos[indice].nome, "- Quantidade:", produtos[indice].quantidade);
    } else {
        console.log("Produto não encontrado.");
    }

}

function totalDeRegistro() {
    return produtos.length;
}



while (true) {
    console.log("\nCadastro de Produtos\n");
    console.log("1 - Cadastrar produto");
    console.log("2 - listar produtos")
    console.log("3 - pesquisar produto por ID")
    console.log("4 - total de registros")
    console.log("0 - Encerrar cadastro");
    const opcao = readline.questionInt("Escolha uma opcao: ");

    if (opcao === 0) {
        console.log("Cadastro encerrado. Os dados estao salvos em produtos.json");
        break;

    } else if (opcao === 1) {
        cadastrar();
    } else if (opcao === 2) {
        listar();
    } else if (opcao === 3) {
        pesquisarPorId();
    } else if (opcao === 4) {
        console.log("Total de registros:", totalDeRegistro());

    } else if (opcao !== 1) {
        console.log("Opcao invalida. Tente novamente.");
        continue;
    }

}
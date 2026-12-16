const readline = require("readline-sync");
const fs = require("fs");
const arquivo = __dirname + "/produtos.json";

function carregarProdutos() {
    if (!fs.existsSync(arquivo)) {
        return [];
    }
    return JSON.parse(fs.readFileSync(arquivo, "utf8"));
}

let produtos = carregarProdutos();

function salvarProdutos() {
    fs.writeFileSync(arquivo, JSON.stringify(produtos, null, 2), "utf8");
}

function cadastrar() {
    const nome = readline.question("Digite o nome do produto: ");
    const qnt = readline.questionFloat("Digite a quantidade do produto: ");
    const preco = readline.questionFloat("Digite o preco do produto: ");
    const valorTotal = qnt * preco;
    const id = produtos.reduce((maiorId, produto) => Math.max(maiorId, produto.id), 0) + 1;

    produtos.push({
        id: id,
        nome: nome,
        quantidade: qnt,
        preco: preco,
        valorTotal: valorTotal
    });
    salvarProdutos();
}

function listar() {
    console.log("Produtos cadastrados:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`ID: ${produtos[i].id} - Nome: ${produtos[i].nome} - Quantidade: ${produtos[i].quantidade} - Preço: ${produtos[i].preco} - Valor Total: ${produtos[i].valorTotal}`);
    }
}

function buscarIndice(produtos, id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return i;
        }
    }
    return -1;
}

function atualizarProduto(id, novoNome, novaQuantidade, novoPreco) {
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        produtos[indice].nome = novoNome;
        produtos[indice].quantidade = novaQuantidade;
        produtos[indice].preco = novoPreco;
        produtos[indice].valorTotal = novaQuantidade * novoPreco;
        salvarProdutos();
        return true;
    }
    return false;
}

function excluirProduto(id) {
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        produtos.splice(indice, 1);
        salvarProdutos();
        return true;
    }
    return false;
}

while (true) {
    console.log("----------------------------");
    console.log("1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Buscar produto por ID");
    console.log("4 - Atualizar produto");
    console.log("5 - Excluir produto");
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
    if (opcao === "3") {
        const id = readline.questionInt("Digite o ID do produto a ser buscado: ");
        const indice = buscarIndice(produtos, id);
        if (indice !== -1) {
            console.log(`Produto encontrado: ID: ${produtos[indice].id} - Nome: ${produtos[indice].nome} - Quantidade: ${produtos[indice].quantidade} - Preço: ${produtos[indice].preco} - Valor Total: ${produtos[indice].valorTotal}`);
        } else {
            console.log("Produto não encontrado.");
        }
        continue;
    }
    if (opcao === "4") {
        const id = readline.questionInt("Digite o ID do produto a ser atualizado: ");
        const novoNome = readline.question("Digite o novo nome do produto: ");
        const novaQuantidade = readline.questionFloat("Digite a nova quantidade do produto: ");
        const novoPreco = readline.questionFloat("Digite o novo preco do produto: ");
        if (atualizarProduto(id, novoNome, novaQuantidade, novoPreco)) {
            console.log("Produto atualizado com sucesso.");
        } else {
            console.log("Produto não encontrado.");
        }
        continue;
    }
    if (opcao === "5") {
        const id = readline.questionInt("Digite o ID do produto a ser excluido: ");
        if (excluirProduto(id)) {
            console.log("Produto excluido com sucesso.");
        } else {
            console.log("Produto não encontrado.");
        }
        continue;
    }
    console.log("Opcao invalida. Tente novamente.");
}

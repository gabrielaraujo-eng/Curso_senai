const readline = require("readline-sync");
const fs = require("fs");
const arquivo = __dirname + "/produtos2.json";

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

function entradaEstoque(id, quantidade) {
    const indice = buscarIndice(produtos, id);
    if (indice !== -1) {
        produtos[indice].quantidade += quantidade;
        produtos[indice].valorTotal = produtos[indice].quantidade * produtos[indice].preco;
        salvarProdutos();
        return true;
    }
    return false;
}

function saidaEstoque(id, quantidade) {
    const indice = buscarIndice(produtos, id);
    if (indice !== -1 && produtos[indice].quantidade >= quantidade) {
        produtos[indice].quantidade = produtos[indice].quantidade - quantidade;
        produtos[indice].valorTotal = produtos[indice].quantidade * produtos[indice].preco;
        salvarProdutos();
        return true;
    }
    return false;
}

function relatorioEstoque() {
    console.log("Relatório de Estoque:");
    for (let i = 0; i < produtos.length; i++) {
        console.log(`ID: ${produtos[i].id} - Nome: ${produtos[i].nome} - Quantidade: ${produtos[i].quantidade} - Preço: ${produtos[i].preco} - Valor Total: ${produtos[i].valorTotal}`);
    }
}

while (true) {
    console.log("----------------------------");
    console.log("1 - Cadastrar produto");
    console.log("2 - Listar produtos");
    console.log("3 - Buscar produto por ID");
    console.log("4 - Atualizar produto");
    console.log("5 - Excluir produto");
    console.log("6 - Entrada de estoque")
    console.log("7 - Saida de estoque")
    console.log("8 - Relatorio de estoque")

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
    if (opcao === "6") {
        const id = readline.questionInt("Digite o ID do produto para entrada de estoque: ");
        const quantidade = readline.questionFloat("Digite a quantidade a ser adicionada: ");
        if (entradaEstoque(id, quantidade)) {
            console.log("Entrada de estoque realizada com sucesso.");
        } else {
            console.log("Produto não encontrado.");
        }
        continue;
    }
    if (opcao === "7") {
        const id = readline.questionInt("Digite o ID do produto para saida de estoque: ");
        const quantidade = readline.questionFloat("Digite a quantidade a ser removida: ");
        if (saidaEstoque(id, quantidade)) {
            console.log("Saida de estoque realizada com sucesso.");
        } else {
            console.log("Produto não encontrado ou quantidade insuficiente.");
        }
        continue;
    }
    if (opcao === "8") {
        relatorioEstoque();
        continue;
    }
    console.log("Opcao invalida. Tente novamente.");
}

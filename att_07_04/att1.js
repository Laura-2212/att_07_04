// Classe Produto
class Produto {
  constructor(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }

  vender(quantidade) {
    if (quantidade <= this.estoque) {
      this.estoque -= quantidade;
      console.log(`Venda realizada: ${quantidade} unidade(s).`);
    } else {
      console.log("Estoque insuficiente!");
    }
  }

  repor(quantidade) {
    this.estoque += quantidade;
    console.log(`Estoque reposto: ${quantidade} unidade(s).`);
  }

  exibirInfo() {
    console.log(`
Produto: ${this.nome}
Preço: R$ ${this.preco}
Estoque: ${this.estoque}
    `);
  }
}

// Teste
const produto = new Produto("Notebook", 3000, 10);

produto.exibirInfo();
produto.vender(3);
produto.repor(5);
produto.exibirInfo();
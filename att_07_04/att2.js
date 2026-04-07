// Classe pai
class Veiculo {
  constructor(marca, modelo, ano) {
    this.marca = marca;
    this.modelo = modelo;
    this.ano = ano;
  }

  exibirInfo() {
    console.log(`
Marca: ${this.marca}
Modelo: ${this.modelo}
Ano: ${this.ano}
    `);
  }
}

// Subclasse Carro
class Carro extends Veiculo {
  constructor(marca, modelo, ano, quantidadePortas) {
    super(marca, modelo, ano);
    this.quantidadePortas = quantidadePortas;
  }

  // Sobrescrita
  exibirInfo() {
    console.log(`
Marca: ${this.marca}
Modelo: ${this.modelo}
Ano: ${this.ano}
Portas: ${this.quantidadePortas}
    `);
  }
}

// Teste
const carro = new Carro("Toyota", "Corolla", 2022, 4);

carro.exibirInfo();
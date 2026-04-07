// Classe Funcionario
class Funcionario {
  constructor(nome, salario, cargo) {
    this.nome = nome;
    this.salario = salario;
    this.cargo = cargo;
  }

  aumentarSalario(percentual) {
    if (percentual > 0) {
      const aumento = this.salario * (percentual / 100);
      this.salario += aumento;
      console.log(`Salário aumentado em ${percentual}%.`);
    } else {
      console.log("Percentual inválido.");
    }
  }

  exibirInfo() {
    console.log(`
Nome: ${this.nome}
Cargo: ${this.cargo}
Salário: R$ ${this.salario.toFixed(2)}
    `);
  }
}

// Teste
const funcionario = new Funcionario("Maria", 2500, "Desenvolvedora");

funcionario.exibirInfo();
funcionario.aumentarSalario(10);
funcionario.exibirInfo();
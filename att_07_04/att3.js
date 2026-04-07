// Classe ContaBancaria
class ContaBancaria {
  constructor(titular, saldo) {
    this.titular = titular;
    this.saldo = saldo;
  }

  depositar(valor) {
    if (valor > 0) {
      this.saldo += valor;
      console.log(`Depósito de R$ ${valor} realizado.`);
    } else {
      console.log("Valor inválido para depósito.");
    }
  }

  sacar(valor) {
    if (valor <= this.saldo && valor > 0) {
      this.saldo -= valor;
      console.log(`Saque de R$ ${valor} realizado.`);
    } else {
      console.log("Saldo insuficiente ou valor inválido.");
    }
  }

  exibirSaldo() {
    console.log(`Titular: ${this.titular}`);
    console.log(`Saldo atual: R$ ${this.saldo}`);
  }
}

// Teste
const conta = new ContaBancaria("João", 1000);

conta.exibirSaldo();
conta.depositar(500);
conta.sacar(300);
conta.exibirSaldo();
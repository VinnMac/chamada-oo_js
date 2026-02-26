class Conta {
    #saldo;

    constructor(titular, saldoInicial) {
        this.titular = titular;
        this.#saldo = saldoInicial;
    }

    sacar(valor) {
        if (valor > 0 && valor <= this.#saldo) {
            this.#saldo -= valor;
            return true;
        }
        return false;
    }

    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor;
        }
    }

    get saldo() {
        return this.#saldo;
    }
}

class Pagamento {
    static STATUS = {
        PROCESSANDO: "Processando",
        ENVIADO: "Enviado",
        FALHOU: "Falhou",
        CANCELADO: "Cancelado"
    };
    
    constructor(conta, valor) {
        this.conta = conta
        this.valor = valor;
        this.status = Pagamento.STATUS.PROCESSANDO;
    }

    processar() {
        if (this.status !== Pagamento.STATUS.PROCESSANDO) {
            return "Pagamento já realizado";
        }

        const sucesso = this.conta.sacar(this.valor);

        if (!sucesso) {
            this.status = Pagamento.STATUS.FALHOU;
            return "Saldo insuficiente";
        }
        this.status = Pagamento.STATUS.ENVIADO;
        return `R$ ${this.valor} enviado com sucesso.`
    }

    cancelar() {
        this.status = Pagamento.STATUS.CANCELADO;
        return "Operação cancelada.";
    }
}

class PagamentoViaPix extends Pagamento {
    constructor(conta, valor, chave) {
        super(conta, valor);
        this.chave = chave;
    }

    processar() {
        const resultado = super.processar();

        if (this.status === Pagamento.STATUS.FALHOU) {
            return resultado;
        }
        return `Pix de R$ ${this.valor} realizado para ${this.chave}.`;
    }
}

class PagamentoViaBoleto extends Pagamento {
    constructor(conta, valor, codigoDeBarras) {
        super(conta, valor);
        this.codigoDeBarras = codigoDeBarras;
    }

    processar() {
        const resultado = super.processar();

        if (this.status === Pagamento.STATUS.FALHOU) {
            return resultado;
        }
        return `Boleto de cod. de barras ${this.codigoDeBarras} no valor de R$ ${this.valor} foi pago com sucesso.`;
    }
}

const user1 = new Conta("Vinícius", 10000);
const user2 = new Conta("Adriana", 14000);
const user3= new Conta("Edvaldo", 50000);
const pg1 = new Pagamento(user1, 2000);
const pg1Pix = new PagamentoViaPix(user2, 1000, "999.999.999-99");
const pg1Boleto = new PagamentoViaBoleto(user3, 5000, "999999999999999999999999");


console.log(pg1.processar());
console.log(user1.saldo);
console.log(pg1Pix.processar());
console.log(user2.saldo);
console.log(pg1Boleto.processar());
console.log(user3.saldo);



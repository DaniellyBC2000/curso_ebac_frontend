class Refeicao {
    constructor(nome, preco, descricao) {
        this.nome = nome;
        this.preco = preco;
        this.descricao = descricao;
    }
    
    
    getPreco() {
        return this.preco;
    }

    setPreco(preco) {
        if(typeof preco == 'number') {
            this.preco = preco;
        }
    }
};

class RefeicaoGourmet extends Refeicao {
    constructor(nome, preco, descricao, bebida){
        super(nome, preco, descricao);
        this.bebida = bebida;
    }

    novoPreco() {
        const novoValor = this.getPreco() * 1.3;
        this.setPreco(novoValor);
    }
};

class RefeicaoPf extends Refeicao {
    constructor(nome, preco, descricao, bebida){
        super(nome, preco, descricao);
        this.bebida = bebida;
    }

    novoPreco() {
        const novoValor = this.getPreco() * 0.8;
        this.setPreco(novoValor);
    }

}


const ref1 = new RefeicaoGourmet('Feijoada', 25, 'Feijoada completa, bem temperada', 'suco');
const ref2 = new RefeicaoPf('Feijoada', 25, 'Feijoada bem temperada', 'h20');
const ref3 = new RefeicaoGourmet('Parmegiana', 35, 'Parmegiana de carne', 'refrigerante');

ref1.novoPreco();
ref2.novoPreco();
ref3.novoPreco();

console.log(ref1);
console.log(ref2);
console.log(ref3);

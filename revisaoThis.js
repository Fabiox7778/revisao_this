const pessoa = {
    nome: "Maria",
    falar: function () {
        console.log(`Meu nome é ${this.nome}`)
    }
}

pessoa.falar();

const pessoaDois = {
    nome: "Pedro",
    apresentar: function () {
        setTimeout(function () {
            console.log(`Meu nome é ${this.nome}`)
        }, 1000);
    }
}

pessoaDois.apresentar();

const pessoaTres = {
    nome: "João",
    apresentar: function () {
        setTimeout(() => {
            console.log(`Meu nome é ${this.nome}`)
        }, 1000);
    }
}

pessoaTres.apresentar();

const pessoaQuatro = {
    nome: "Fabio",
    falar() {
        console.log("Meu nome é " + this.nome)
    }
}

pessoaQuatro.falar();
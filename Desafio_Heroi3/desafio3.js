class Heroi {
    constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }

    atacar() {
        
        const ataques = {
            mago: "magia",
            guerreiro: "espada",
            monge: "artes marciais",
            ninja: "shuriken"
        };

        
        const ataqueEscolhido = ataques[this.tipo.toLowerCase()] || "ataque desconhecido";

       
        console.log(`O ${this.tipo} atacou usando ${ataqueEscolhido}`);
    }
}


const heroi1 = new Heroi("Gandalf", 100, "Mago");
heroi1.atacar(); // O Mago atacou usando magia

const heroi2 = new Heroi("Ryu", 30, "Guerreiro");
heroi2.atacar(); // O Guerreiro atacou usando espada

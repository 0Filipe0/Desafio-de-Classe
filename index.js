class Heroi {
  constructor(nome, idade, tipo) {
    this.nome = "Roger";
    this.idade = 44;
    this.tipo = "guerreiro";
  }

  atacar() {
    let ataque;

    switch (this.tipo) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
        default:
          ataque = "ataque desconhecido";
    }

    console.log(`o ${this.tipo} atacou usando ${ataque}`);
  }
}

const heroi1 = new Heroi("Roger", 44, "guerreiro");
heroi1.atacar();    
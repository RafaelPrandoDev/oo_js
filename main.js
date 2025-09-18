function Jogos(titulo, desenvolvedora){
    this.titulo = titulo;
    this.desenvolvedora = desenvolvedora;
}

function PC(titulo, desenvolvedora, genero, valor){
    Jogos.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

function Xbox(titulo, desenvolvedora, genero, valor){
    Jogos.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

function Nintendo(titulo, desenvolvedora, genero, valor){
    Jogos.call(this, titulo, desenvolvedora);
    this.genero = genero;
    this.valor = valor;
}

const pc1 = new PC("Hollow Knight: Silksong", "Team Cherry", "Metroidvania", 59.99);
const xbox1 = new Xbox("Halo Infinite", "343 Industries", "Tiro em primeira pessoa", 299.90);
const nintendo1 = new Nintendo("Mario Odyssey", "Nintendo", "Plataforma", 349.90);

console.log(pc1);
console.log(xbox1);
console.log(nintendo1);
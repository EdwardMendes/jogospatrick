const fs = require('fs');

let jogos = [
    { titulo: "The Witcher 3", desenvolvedor: "CD Projekt Red", ano: 2015, plataforma: "PC/PS/Xbox", sinopse: "Um RPG de mundo aberto focado na caçada de monstros.", preco: 120.00 },
    { titulo: "Elden Ring", desenvolvedor: "FromSoftware", ano: 2022, plataforma: "Multi", sinopse: "Desbrave as Terras Intermédias e torne-se o Lorde Prístino.", preco: 249.90 },
    { titulo: "Stardew Valley", desenvolvedor: "ConcernedApe", ano: 2016, plataforma: "Multi", sinopse: "Crie a fazenda dos seus sonhos e faça amizades na vila.", preco: 24.99 },
    { titulo: "Hollow Knight", desenvolvedor: "Team Cherry", ano: 2017, plataforma: "PC/Switch", sinopse: "Explore um reino vasto e arruinado de insetos e heróis.", preco: 27.99 },
    { titulo: "God of War Ragnarök", desenvolvedor: "Santa Monica", ano: 2022, plataforma: "PlayStation", sinopse: "Kratos e Atreus em uma jornada pelo fim do mundo nórdico.", preco: 299.00 },
    { titulo: "Cyberpunk 2077", desenvolvedor: "CD Projekt Red", ano: 2020, plataforma: "Multi", sinopse: "Um RPG de ação e aventura em Night City.", preco: 199.90 },
    { titulo: "Minecraft", desenvolvedor: "Mojang", ano: 2011, plataforma: "Multi", sinopse: "Explore mundos infinitos e construa o que imaginar.", preco: 99.00 },
    { titulo: "Red Dead Redemption 2", desenvolvedor: "Rockstar", ano: 2018, plataforma: "Multi", sinopse: "Uma épica história de vida no coração da América.", preco: 239.00 },
    { titulo: "Hades", desenvolvedor: "Supergiant Games", ano: 2020, plataforma: "Multi", sinopse: "Desafie o deus dos mortos enquanto luta para sair do submundo.", preco: 73.99 },
    { titulo: "Celeste", desenvolvedor: "Maddy Makes Games", ano: 2018, plataforma: "Multi", sinopse: "Ajude Madeline a enfrentar seus demônios na escalada da montanha.", preco: 36.99 }
];

function salvarJSON() {
    const jsonString = JSON.stringify(jogos, null, 2);
    fs.writeFileSync('database.json', jsonString);
    console.log("✔️ Arquivo database.json criado!");
}

function lerJSON() {
    if (fs.existsSync('database.json')) {
        const dados = fs.readFileSync('database.json', 'utf-8');
        return JSON.parse(dados);
    }
    return [];
}

function mostrarEstoque(lista = jogos) {
    console.log("\n" + "=".repeat(50));
    console.log("LISTAGEM DE JOGOS");
    console.log("=".repeat(50));
    lista.forEach((item, index) => {
        console.log(`[${index}] ${item.titulo.toUpperCase()}`);
        console.log(`    Preço: R$ ${item.preco.toFixed(2)} | Ano: ${item.ano}`);
        console.log(`    Sinopse: ${item.sinopse.substring(0, 60)}...`);
        console.log("-".repeat(50));
    });
}

function adicionarJogo(titulo, desenvolvedor, ano, plataforma, sinopse, preco) {
    const novo = { titulo, desenvolvedor, ano, plataforma, sinopse, preco };
    jogos.push(novo);
    console.log(`\n[+] ${titulo} adicionado ao banco.`);
}

function filtrarPorPrecoMaximo(valor) {
    console.log(`\n🔍 Filtrando jogos mais baratos que R$ ${valor}:`);
    return jogos.filter(j => j.preco < valor);
}

function aplicarDescontoGeral(porcentagem) {
    jogos = jogos.map(j => ({
        ...j,
        preco: j.preco * (1 - porcentagem / 100)
    }));
    console.log(`\n📉 Desconto de ${porcentagem}% aplicado em todo o catálogo!`);
}

mostrarEstoque(); 
adicionarJogo("Portal 2", "Valve", 2011
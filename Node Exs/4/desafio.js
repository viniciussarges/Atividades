
const nomeAgente = process.argv[2];
const classeAgente = process.argv[3];
const nivelAgente = parseInt(process.argv[4]);

if (!nomeAgente || !classeAgente || isNaN(nivelAgente)) {
    console.log(" Erro: Favor informar NOME, CLASSE e NÍVEL.");
    console.log("Exemplo: node agente.js 'James Bond' Espião 15");
    process.exit(1);
}

let rank;
if (nivelAgente >= 1 && nivelAgente <= 10) {
    rank = "Recruta";
} else if (nivelAgente <= 20) {
    rank = "Investigador";
} else {
    rank = "Especialista";
}

console.log("\n===== Cadastro de Agente =====");
console.log("Nome:   ${nomeAgente}");
console.log("Classe: ${classeAgente}");
console.log("Nível:  ${nivelAgente}");
console.log("Rank:   ${rank}");

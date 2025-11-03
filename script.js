const jogo = 'Mini jogo de perguntas';
let pontos = 0;

console.log("Bem-vindo ao " + jogo + "!");
alert("Bem-vindo ao mini jogo de perguntas!");

let iniciar = confirm("Deseja iniciar o jogo?");

if (iniciar) {
    console.log("O jogo foi iniciado!");
    
    function perguntar(pergunta, respostaCerta) {
        let resposta = prompt(pergunta);
        if (resposta && resposta.toLowerCase() === respostaCerta.toLowerCase()) {
            pontos++;
            console.log("Correto! Pontuação: " + pontos);
        } else {
            console.log("Errou! A resposta correta era: " + respostaCerta);
        }
    }

    // Chamadas das perguntas
    perguntar("Qual é a capital da França?", "Paris");
    perguntar("Qual é o ciclo da lua?", "28");
    perguntar("Qual é o maior planeta do sistema solar?", "Júpiter");
    perguntar("Quem escreveu 'Dom Quixote'?", "Miguel de Cervantes");
    perguntar("Quem achou o one piece?", "Gol D. Roger");
    perguntar("Quem foi o maior rival do Gol D. Roger?", "Barba Negra");

    console.log("Jogo finalizado! Pontuação total: " + pontos);
    alert("Jogo finalizado! Você fez " + pontos + " pontos!");
} else {
    console.log("O usuário decidiu não iniciar o jogo! Até a próxima!");
    alert("Que pena! Até a próxima!");
}
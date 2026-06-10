const botaoSim = document.getElementById("sim");
const popup = document.getElementById("popup");
const fechar = document.getElementById("fechar");
const botaoNao = document.getElementById("nao");
const mensagem = document.getElementById("mensagem");

const frases = [
    "Tem certeza? 😢",
    "Vai ter bolo 🍰",
    "Vai ter comida 🥩🍖",
     "Vai ter cerveja 🍺",
    "Pensa melhor 😭",
    "Sabia que não ia dizer não 😎"
   
];

let tentativa = 0;

botaoNao.addEventListener("mouseover", () => {

    const largura = window.innerWidth - 150;
    const altura = window.innerHeight - 100;

    const x = Math.random() * largura;
    const y = Math.random() * altura;

    botaoNao.style.position = "absolute";
    botaoNao.style.left = `${x}px`;
    botaoNao.style.top = `${y}px`;

    botaoNao.textContent =
        frases[tentativa % frases.length];

    tentativa++;
});

botaoSim.addEventListener("click", () => {

    mensagem.innerHTML = `
        🎉 Presença confirmada!<br>
        Te espero no aniversário! 🎂
    `;

});



botaoSim.addEventListener("click", () => {

    popup.style.display = "flex";

});

fechar.addEventListener("click", () => {

    popup.style.display = "none";

});
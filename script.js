const caixa = document.getElementById("caixa");
const botaoNao = document.getElementById("nao");

// Espera a página terminar de renderizar
window.addEventListener("load", () => {

    const caixaRect = caixa.getBoundingClientRect();
    const botaoSim = document.getElementById("sim");
    const simRect = botaoSim.getBoundingClientRect();

    // Coloca o botão "Não" exatamente ao lado do "Sim"
    posX = simRect.left - caixaRect.left + botaoSim.offsetWidth + 20;
    posY = simRect.top - caixaRect.top;

    botaoNao.style.left = posX + "px";
    botaoNao.style.top = posY + "px";

});
const margem = 10;
const raio = 110;

caixa.addEventListener("mousemove", (e) => {

    const caixaRect = caixa.getBoundingClientRect();
    const botaoRect = botaoNao.getBoundingClientRect();

    const centroBotaoX = botaoRect.left + botaoRect.width / 2;
    const centroBotaoY = botaoRect.top + botaoRect.height / 2;

    let dx = centroBotaoX - e.clientX;
    let dy = centroBotaoY - e.clientY;

    let distancia = Math.sqrt(dx * dx + dy * dy);

    if (distancia < 1)
        distancia = 1;

    const maxX = caixa.clientWidth - botaoNao.offsetWidth - margem;
    const maxY = caixa.clientHeight - botaoNao.offsetHeight - margem;

    // ============================
    // MODO PÂNICO
    // ============================

    const preso =
        posX <= margem ||
        posX >= maxX ||
        posY <= margem ||
        posY >= maxY;

    if (preso || distancia < 45) {

        let novoX;
        let novoY;
        let tentativa = 0;

        do {

            novoX = margem + Math.random() * (maxX - margem);
            novoY = margem + Math.random() * (maxY - margem);

            const centroNovoX = caixaRect.left + novoX + botaoNao.offsetWidth / 2;
            const centroNovoY = caixaRect.top + novoY + botaoNao.offsetHeight / 2;

            const distMouse = Math.hypot(
                centroNovoX - e.clientX,
                centroNovoY - e.clientY
            );

            if (distMouse > 220)
                break;

            tentativa++;

        } while (tentativa < 100);

        posX = novoX;
        posY = novoY;

        botaoNao.style.left = posX + "px";
        botaoNao.style.top = posY + "px";

        return;
    }

    // ============================
    // FUGA NORMAL
    // ============================

    if (distancia < raio) {

        dx /= distancia;
        dy /= distancia;

        const intensidade = (raio - distancia) * 0.45;

        posX += dx * intensidade;
        posY += dy * intensidade;

        posX = Math.max(margem, Math.min(posX, maxX));
        posY = Math.max(margem, Math.min(posY, maxY));

        botaoNao.style.left = posX + "px";
        botaoNao.style.top = posY + "px";
    }

});

const botaoSim = document.getElementById("sim");

botaoSim.addEventListener("click", () => {

    caixa.classList.add("trocando");

    setTimeout(() => {

        caixa.innerHTML = `
            <h2>❤️ Boa escolha.</h2>
            <p>
                Confesso que torci um pouquinho para esse botão ganhar. 😄 <br>

                Obrigado por aceitar passar um tempo comigo. <br>

                Prometo uma tarde de muita conversa, algumas risadas, uma boa dose de nerdolice e, se tudo der certo, mais uma lembrança boa pra nós dois. <br>

                Agora é só me chamar e a gente combina os detalhes. 😊 <br>
            </p>
        `;

        caixa.classList.remove("trocando");

    }, 450);

});

botaoNao.addEventListener("click", () => {

    alert("Eu passei mais tempo programando esse botão do que admitindo que queria te chamar pra sair...\n\nE tu ainda conseguiu clicar nele. Parabéns. 😂");
});
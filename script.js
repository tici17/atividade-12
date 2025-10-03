const form = document.getElementById("humor-form");
const inputHumor = document.getElementById("humor");
const humorRegistrado = document.getElementById("humor-registrado");
const btnMensagem = document.getElementById("mensagem-btn");
const mensagemDiv = document.getElementById("mensagem-motivacional");
const imagemDiv = document.getElementById("imagem-humor");

const dadosHumor = {
  feliz: {
    mensagens: [
      "A vida é uma corrida, não perca a velocidade.",
      "Acelere seus objetivos, não freie seu potencial.",
      "Sorrir hoje é abrir caminho para dias melhores."
    ],
    imagens: [
      "https://media.tenor.com/BKduLfEJKskAAAAj/k-pop-bts.gif",
      "https://c.tenor.com/6vghn2fSXKYAAAAC/tenor.gif",
      "https://media.tenor.com/9SHV2KkFB9gAAAAi/cindy5910-bts.gif"
    ]
  },
  triste: {
    mensagens: [
      "A tristeza é uma nuvem passageira; o sol sempre volta a brilhar.",
      "Mesmo os dias mais sombrios podem ser iluminados por um simples sorriso.",
      "A vida é um livro, e cada capítulo triste pode levar a uma reviravolta surpreendente."
    ],
    imagens: [
      "https://c.tenor.com/EARV-sYdQ_UAAAAC/tenor.gif",
      "https://c.tenor.com/BIvuQQqYYhcAAAAC/tenor.gif"
    ]
  },
  ansioso: {
    mensagens: [
      "Busque a sua paz interior. Tente distanciar o que você pode fazer do que é inevitável.",
      "Não tente ser sempre forte e perfeito. Aceite que nem todos os dias são bons.",
      "Acredite: você pode."
    ],
    imagens: [
      "https://c.tenor.com/B7WiitM-yhwAAAAC/tenor.gif",
      "https://c.tenor.com/C-Z8oSkrOFAAAAAC/tenor.gif",
      "https://c.tenor.com/rSEyFVKSl2EAAAAC/tenor.gif"
    ]
  }
};

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const humor = inputHumor.value.toLowerCase().trim();

  localStorage.setItem("humor", humor);
  humorRegistrado.textContent = `Humor registrado: ${humor}`;
  mensagemDiv.textContent = "";
  imagemDiv.innerHTML = "";
  inputHumor.value = "";
});

btnMensagem.addEventListener("click", function () {
  const humor = localStorage.getItem("humor");

  if (!humor) {
    mensagemDiv.textContent = "Por favor, registre seu humor antes.";
    return;
  }

  const info = dadosHumor[humor];

  if (info) {
    const mensagens = info.mensagens;
    const imagens = info.imagens;
    const mensagemAleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
    const imagemAleatoria = imagens[Math.floor(Math.random() * imagens.length)];

    mensagemDiv.textContent = mensagemAleatoria;
    imagemDiv.innerHTML = `<img src="${imagemAleatoria}" alt="Imagem para humor ${humor}">`;
  } else {
    mensagemDiv.textContent = "Humor não reconhecido. Lembre-se: você é importante!";
    imagemDiv.innerHTML = `<img src="https://i.imgur.com/1v3NRCY.png" alt="Humor neutro">`;
  }
});

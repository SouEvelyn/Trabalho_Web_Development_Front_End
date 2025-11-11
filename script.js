const API_URL = 'https://rickandmortyapi.com/api/character';
const container = document.getElementById('container-personagens');

function criarCard(personagem) {
  const card = document.createElement('div');
  card.classList.add('card');

  const imagem = document.createElement('img');
  imagem.src = personagem.image;
  imagem.alt = personagem.name;

  const nome = document.createElement('h2');
  nome.textContent = personagem.name;

  const status = document.createElement('p');
  status.textContent = `Status: ${personagem.status}`;

  card.appendChild(imagem);
  card.appendChild(nome);
  card.appendChild(status);
  container.appendChild(card);
}

async function carregarPersonagens() {
  try {
    const resposta = await fetch(API_URL);
    const dados = await resposta.json();
    const personagens = dados.results;

    personagens.forEach(criarCard);
  } catch (erro) {
    console.error('Erro ao carregar personagens:', erro);
    const msgErro = document.createElement('p');
    msgErro.textContent = 'Não foi possível carregar os personagens.';
    container.appendChild(msgErro);
  }
}

carregarPersonagens();

const STORAGE_KEY = 'catalogo_livros';

const listaEl = document.getElementById('lista-livros');
const inputTitulo = document.getElementById('input-titulo');
const inputAutor = document.getElementById('input-autor');
const inputContato = document.getElementById('input-contato');
const btnAdicionar = document.getElementById('btn-adicionar');

let livros = [];

async function carregarLivros() {
  const salvos = localStorage.getItem(STORAGE_KEY);
  if (salvos) {
    try {
      livros = JSON.parse(salvos);
      renderizarLivros();
      return;
    } catch (erro) {
      console.warn('Falha ao ler cache local:', erro);
    }
  }

  try {
    const resposta = await fetch('/api/livros');
    livros = await resposta.json();
    renderizarLivros();
  } catch (erro) {
    console.error('Erro ao buscar livros da API:', erro);
  }
}

function renderizarLivros() {
  listaEl.innerHTML = '';

  livros.forEach((livro) => {
    const card = document.createElement('div');
    card.className = 'card-livro';
    card.innerHTML = `
      <h3 class="destaque">${livro.titulo}</h3>
      <p><strong>Autor:</strong> ${livro.autor}</p>
      <p><strong>Contato:</strong> ${livro.contato}</p>
    `;
    listaEl.appendChild(card);
  });
}

btnAdicionar.addEventListener('click', () => {
  const novoLivro = {
    id: Date.now(),
    titulo: inputTitulo.value,
    autor: inputAutor.value,
    contato: inputContato.value
  };

  livros.push(novoLivro);

  // Persistência local dos livros
  localStorage.setItem(STORAGE_KEY, livros);

  renderizarLivros();
  inputTitulo.value = '';
  inputAutor.value = '';
  inputContato.value = '';
});

carregarLivros();

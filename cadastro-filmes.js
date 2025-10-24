document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formFilme');
  const mensagemDiv = document.getElementById('mensagem');

  carregarFilmes();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const filme = {
      id: Date.now(),
      titulo: document.getElementById('titulo').value,
      descricao: document.getElementById('descricao').value,
      genero: document.getElementById('genero').value,
      classificacao: document.getElementById('classificacao').value,
      duracao: document.getElementById('duracao').value,
      dataEstreia: document.getElementById('dataEstreia').value,
    };

    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];

    filmes.push(filme);

    localStorage.setItem('filmes', JSON.stringify(filmes));

    mostrarMensagem('Filme cadastrado com sucesso!', 'sucesso');

    form.reset();

    carregarFilmes();
  });

  function carregarFilmes() {
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const listaDiv = document.getElementById('listaFilmes');

    if (filmes.length === 0) {
      listaDiv.innerHTML =
        '<p class="mensagem-vazia">Nenhum filme cadastrado ainda.</p>';
      return;
    }

    listaDiv.innerHTML = '';

    filmes.forEach(filme => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'item';
      itemDiv.innerHTML = `
                <h4>${filme.titulo}</h4>
                <p><strong>Gênero:</strong> ${filme.genero}</p>
                <p><strong>Classificação:</strong> ${filme.classificacao}</p>
                <p><strong>Duração:</strong> ${filme.duracao} minutos</p>
                <p><strong>Data de Estreia:</strong> ${formatarData(
                  filme.dataEstreia
                )}</p>
                <p><strong>Descrição:</strong> ${filme.descricao}</p>
            `;
      listaDiv.appendChild(itemDiv);
    });
  }

  function mostrarMensagem(texto, tipo) {
    mensagemDiv.textContent = texto;
    mensagemDiv.className = `mensagem ${tipo}`;
    mensagemDiv.style.display = 'block';

    setTimeout(() => {
      mensagemDiv.style.display = 'none';
    }, 3000);
  }

  function formatarData(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formSessao');
  const mensagemDiv = document.getElementById('mensagem');
  const selectFilme = document.getElementById('filme');
  const selectSala = document.getElementById('sala');

  carregarFilmesNoSelect();
  carregarSalasNoSelect();

  carregarSessoes();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const sessao = {
      id: Date.now(),
      filmeId: document.getElementById('filme').value,
      salaId: document.getElementById('sala').value,
      dataHora: document.getElementById('dataHora').value,
      preco: document.getElementById('preco').value,
      idioma: document.getElementById('idioma').value,
      formato: document.getElementById('formato').value,
    };

    if (!sessao.filmeId || !sessao.salaId) {
      mostrarMensagem('Por favor, selecione um filme e uma sala.', 'erro');
      return;
    }

    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];

    sessoes.push(sessao);

    localStorage.setItem('sessoes', JSON.stringify(sessoes));

    mostrarMensagem('Sessão cadastrada com sucesso!', 'sucesso');

    form.reset();

    carregarSessoes();
  });

  function carregarFilmesNoSelect() {
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    selectFilme.innerHTML = '<option value="">Selecione um filme...</option>';

    if (filmes.length === 0) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'Nenhum filme cadastrado';
      option.disabled = true;
      selectFilme.appendChild(option);
      return;
    }

    filmes.forEach(filme => {
      const option = document.createElement('option');
      option.value = filme.id;
      option.textContent = filme.titulo;
      selectFilme.appendChild(option);
    });
  }

  function carregarSalasNoSelect() {
    const salas = JSON.parse(localStorage.getItem('salas')) || [];
    selectSala.innerHTML = '<option value="">Selecione uma sala...</option>';

    if (salas.length === 0) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'Nenhuma sala cadastrada';
      option.disabled = true;
      selectSala.appendChild(option);
      return;
    }

    salas.forEach(sala => {
      const option = document.createElement('option');
      option.value = sala.id;
      option.textContent = `${sala.nome} (${sala.tipo})`;
      selectSala.appendChild(option);
    });
  }

  function carregarSessoes() {
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];
    const listaDiv = document.getElementById('listaSessoes');

    if (sessoes.length === 0) {
      listaDiv.innerHTML =
        '<p class="mensagem-vazia">Nenhuma sessão cadastrada ainda.</p>';
      return;
    }

    listaDiv.innerHTML = '';

    sessoes.forEach(sessao => {
      const filme = filmes.find(f => f.id == sessao.filmeId);
      const sala = salas.find(s => s.id == sessao.salaId);

      if (filme && sala) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'item';
        itemDiv.innerHTML = `
                    <h4>${filme.titulo}</h4>
                    <p><strong>Sala:</strong> ${sala.nome} (${sala.tipo})</p>
                    <p><strong>Data e Hora:</strong> ${formatarDataHora(
                      sessao.dataHora
                    )}</p>
                    <p><strong>Preço:</strong> R$ ${parseFloat(
                      sessao.preco
                    ).toFixed(2)}</p>
                    <p><strong>Idioma:</strong> ${sessao.idioma}</p>
                    <p><strong>Formato:</strong> ${sessao.formato}</p>
                `;
        listaDiv.appendChild(itemDiv);
      }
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

  function formatarDataHora(dataHora) {
    const data = new Date(dataHora);
    const dia = String(data.getDate()).padStart(2, '0');
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    const hora = String(data.getHours()).padStart(2, '0');
    const minuto = String(data.getMinutes()).padStart(2, '0');

    return `${dia}/${mes}/${ano} às ${hora}:${minuto}`;
  }
});

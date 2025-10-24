document.addEventListener('DOMContentLoaded', function () {
  const listaDiv = document.getElementById('listaSessoesDisponiveis');
  const mensagemVazia = document.getElementById('mensagemVazia');
  const filtroBusca = document.getElementById('filtroBusca');
  const filtroData = document.getElementById('filtroData');

  carregarSessoes();
  carregarDatasNoFiltro();

  filtroBusca.addEventListener('input', aplicarFiltros);
  filtroData.addEventListener('change', aplicarFiltros);

  function carregarSessoes() {
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    if (sessoes.length === 0) {
      listaDiv.style.display = 'none';
      mensagemVazia.style.display = 'block';
      return;
    }

    listaDiv.style.display = 'grid';
    mensagemVazia.style.display = 'none';
    listaDiv.innerHTML = '';

    sessoes.sort((a, b) => new Date(a.dataHora) - new Date(b.dataHora));

    sessoes.forEach(sessao => {
      const filme = filmes.find(f => f.id == sessao.filmeId);
      const sala = salas.find(s => s.id == sessao.salaId);

      if (filme && sala) {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'sessao-card';
        cardDiv.dataset.filmeNome = filme.titulo.toLowerCase();
        cardDiv.dataset.dataHora = sessao.dataHora;

        cardDiv.innerHTML = `
                    <h4>${filme.titulo}</h4>
                    <p>🎭 <strong>Gênero:</strong> ${filme.genero}</p>
                    <p>🪑 <strong>Sala:</strong> ${sala.nome} (${sala.tipo})</p>
                    <p>📅 <strong>Data e Hora:</strong> ${formatarDataHora(
                      sessao.dataHora
                    )}</p>
                    <p>💰 <strong>Preço:</strong> R$ ${parseFloat(
                      sessao.preco
                    ).toFixed(2)}</p>
                    <p>🗣️ <strong>Idioma:</strong> ${sessao.idioma}</p>
                    <p>🎬 <strong>Formato:</strong> ${sessao.formato}</p>
                    <a href="venda-ingressos.html?sessao=${
                      sessao.id
                    }" class="btn">Comprar Ingresso</a>
                `;

        listaDiv.appendChild(cardDiv);
      }
    });
  }

  function carregarDatasNoFiltro() {
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const datas = new Set();

    sessoes.forEach(sessao => {
      const data = new Date(sessao.dataHora);
      const dataStr = data.toISOString().split('T')[0];
      datas.add(dataStr);
    });

    const datasOrdenadas = Array.from(datas).sort();

    filtroData.innerHTML = '<option value="">Todas as datas</option>';

    datasOrdenadas.forEach(data => {
      const option = document.createElement('option');
      option.value = data;
      option.textContent = formatarDataSimples(data);
      filtroData.appendChild(option);
    });
  }

  function aplicarFiltros() {
    const textoBusca = filtroBusca.value.toLowerCase();
    const dataFiltro = filtroData.value;
    const cards = document.querySelectorAll('.sessao-card');
    let visibleCount = 0;

    cards.forEach(card => {
      const filmeNome = card.dataset.filmeNome;
      const dataHora = card.dataset.dataHora;
      const dataSessao = dataHora.split('T')[0];

      const matchBusca = !textoBusca || filmeNome.includes(textoBusca);
      const matchData = !dataFiltro || dataSessao === dataFiltro;

      if (matchBusca && matchData) {
        card.style.display = 'block';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (visibleCount === 0) {
      mensagemVazia.textContent =
        'Nenhuma sessão encontrada com os filtros selecionados.';
      mensagemVazia.style.display = 'block';
    } else {
      mensagemVazia.style.display = 'none';
    }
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

  function formatarDataSimples(data) {
    const [ano, mes, dia] = data.split('-');
    return `${dia}/${mes}/${ano}`;
  }
});

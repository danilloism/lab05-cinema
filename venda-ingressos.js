document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formVenda');
  const mensagemDiv = document.getElementById('mensagem');
  const selectSessao = document.getElementById('sessao');
  const infoSessaoDiv = document.getElementById('infoSessao');
  const infoTexto = document.getElementById('infoTexto');

  const urlParams = new URLSearchParams(window.location.search);
  const sessaoIdPreSelecionada = urlParams.get('sessao');

  carregarSessoesNoSelect(sessaoIdPreSelecionada);

  carregarIngressos();

  selectSessao.addEventListener('change', function () {
    if (this.value) {
      mostrarInformacoesSessao(this.value);
    } else {
      infoSessaoDiv.style.display = 'none';
    }
  });

  if (sessaoIdPreSelecionada) {
    mostrarInformacoesSessao(sessaoIdPreSelecionada);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const ingresso = {
      id: Date.now(),
      sessaoId: document.getElementById('sessao').value,
      nomeCliente: document.getElementById('nomeCliente').value,
      cpf: document.getElementById('cpf').value,
      assento: document.getElementById('assento').value,
      tipoPagamento: document.getElementById('tipoPagamento').value,
      dataVenda: new Date().toISOString(),
    };

    if (!ingresso.sessaoId) {
      mostrarMensagem('Por favor, selecione uma sessão.', 'erro');
      return;
    }

    const ingressos = JSON.parse(localStorage.getItem('ingressos')) || [];
    const assentoOcupado = ingressos.some(
      ing =>
        ing.sessaoId == ingresso.sessaoId &&
        ing.assento.toUpperCase() === ingresso.assento.toUpperCase()
    );

    if (assentoOcupado) {
      mostrarMensagem('Este assento já foi vendido para esta sessão!', 'erro');
      return;
    }

    ingressos.push(ingresso);

    localStorage.setItem('ingressos', JSON.stringify(ingressos));

    mostrarMensagem('Ingresso vendido com sucesso!', 'sucesso');

    form.reset();
    infoSessaoDiv.style.display = 'none';

    carregarIngressos();
  });

  function carregarSessoesNoSelect(sessaoPreSelecionada = null) {
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    selectSessao.innerHTML =
      '<option value="">Selecione uma sessão...</option>';

    if (sessoes.length === 0) {
      const option = document.createElement('option');
      option.value = '';
      option.textContent = 'Nenhuma sessão cadastrada';
      option.disabled = true;
      selectSessao.appendChild(option);
      return;
    }

    sessoes.forEach(sessao => {
      const filme = filmes.find(f => f.id == sessao.filmeId);
      const sala = salas.find(s => s.id == sessao.salaId);

      if (filme && sala) {
        const option = document.createElement('option');
        option.value = sessao.id;
        option.textContent = `${filme.titulo} - ${formatarDataHora(
          sessao.dataHora
        )} - Sala ${sala.nome}`;

        if (sessaoPreSelecionada && sessao.id == sessaoPreSelecionada) {
          option.selected = true;
        }

        selectSessao.appendChild(option);
      }
    });
  }

  function mostrarInformacoesSessao(sessaoId) {
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    const sessao = sessoes.find(s => s.id == sessaoId);
    if (!sessao) return;

    const filme = filmes.find(f => f.id == sessao.filmeId);
    const sala = salas.find(s => s.id == sessao.salaId);

    if (filme && sala) {
      infoTexto.innerHTML = `
                <strong>Filme:</strong> ${filme.titulo}<br>
                <strong>Sala:</strong> ${sala.nome} (${sala.tipo})<br>
                <strong>Data e Hora:</strong> ${formatarDataHora(
                  sessao.dataHora
                )}<br>
                <strong>Preço:</strong> R$ ${parseFloat(sessao.preco).toFixed(
                  2
                )}<br>
                <strong>Idioma:</strong> ${sessao.idioma}<br>
                <strong>Formato:</strong> ${sessao.formato}
            `;
      infoSessaoDiv.style.display = 'block';
    }
  }

  function carregarIngressos() {
    const ingressos = JSON.parse(localStorage.getItem('ingressos')) || [];
    const sessoes = JSON.parse(localStorage.getItem('sessoes')) || [];
    const filmes = JSON.parse(localStorage.getItem('filmes')) || [];
    const listaDiv = document.getElementById('listaIngressos');

    if (ingressos.length === 0) {
      listaDiv.innerHTML =
        '<p class="mensagem-vazia">Nenhum ingresso vendido ainda.</p>';
      return;
    }

    listaDiv.innerHTML = '';

    ingressos.sort((a, b) => new Date(b.dataVenda) - new Date(a.dataVenda));

    ingressos.forEach(ingresso => {
      const sessao = sessoes.find(s => s.id == ingresso.sessaoId);
      if (sessao) {
        const filme = filmes.find(f => f.id == sessao.filmeId);

        if (filme) {
          const itemDiv = document.createElement('div');
          itemDiv.className = 'item';
          itemDiv.innerHTML = `
                        <h4>${filme.titulo}</h4>
                        <p><strong>Cliente:</strong> ${ingresso.nomeCliente}</p>
                        <p><strong>CPF:</strong> ${ingresso.cpf}</p>
                        <p><strong>Assento:</strong> ${ingresso.assento}</p>
                        <p><strong>Data e Hora da Sessão:</strong> ${formatarDataHora(
                          sessao.dataHora
                        )}</p>
                        <p><strong>Preço:</strong> R$ ${parseFloat(
                          sessao.preco
                        ).toFixed(2)}</p>
                        <p><strong>Pagamento:</strong> ${
                          ingresso.tipoPagamento
                        }</p>
                    `;
          listaDiv.appendChild(itemDiv);
        }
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

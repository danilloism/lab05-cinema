document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('formSala');
  const mensagemDiv = document.getElementById('mensagem');

  carregarSalas();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const sala = {
      id: Date.now(),
      nome: document.getElementById('nomeSala').value,
      capacidade: document.getElementById('capacidade').value,
      tipo: document.getElementById('tipo').value,
    };

    const salas = JSON.parse(localStorage.getItem('salas')) || [];

    salas.push(sala);

    localStorage.setItem('salas', JSON.stringify(salas));

    mostrarMensagem('Sala cadastrada com sucesso!', 'sucesso');

    form.reset();

    carregarSalas();
  });

  function carregarSalas() {
    const salas = JSON.parse(localStorage.getItem('salas')) || [];
    const listaDiv = document.getElementById('listaSalas');

    if (salas.length === 0) {
      listaDiv.innerHTML =
        '<p class="mensagem-vazia">Nenhuma sala cadastrada ainda.</p>';
      return;
    }

    listaDiv.innerHTML = '';

    salas.forEach(sala => {
      const itemDiv = document.createElement('div');
      itemDiv.className = 'item';
      itemDiv.innerHTML = `
                <h4>${sala.nome}</h4>
                <p><strong>Capacidade:</strong> ${sala.capacidade} lugares</p>
                <p><strong>Tipo:</strong> ${sala.tipo}</p>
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
});

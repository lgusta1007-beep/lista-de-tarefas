const input = document.getElementById('nova-tarefa');
const lista = document.getElementById('lista');

let tarefas = JSON.parse(localStorage.getItem('tarefas')) || [];

function salvar() {
  localStorage.setItem('tarefas', JSON.stringify(tarefas));
}

function renderizar() {
  lista.innerHTML = '';
  tarefas.forEach((tarefa, index) => {
    const li = document.createElement('li');
    if (tarefa.concluida) li.classList.add('concluida');

    const span = document.createElement('span');
    span.textContent = tarefa.texto;
    span.onclick = () => {
      tarefas[index].concluida = !tarefas[index].concluida;
      salvar();
      renderizar();
    };

    const btnRemover = document.createElement('button');
    btnRemover.textContent = 'X';
    btnRemover.className = 'btn-remover';
    btnRemover.onclick = () => {
      tarefas.splice(index, 1);
      salvar();
      renderizar();
    };

    li.appendChild(span);
    li.appendChild(btnRemover);
    lista.appendChild(li);
  });
}

function adicionarTarefa() {
  const texto = input.value.trim();
  if (!texto) return;
  tarefas.push({ texto, concluida: false });
  input.value = '';
  salvar();
  renderizar();
}

input.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') adicionarTarefa();
});

renderizar();

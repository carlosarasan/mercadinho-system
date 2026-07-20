function carregarClientes() {
  const listaClientes = document.getElementById("lista-clientes");
  if (!listaClientes) return;

  const clientes = getData("clientes");
  listaClientes.innerHTML = "";

  clientes.forEach((cliente) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${cliente.nome}</td>
      <td>${cliente.telefone || "-"}</td>
      <td>${cliente.endereco || "-"}</td>
      <td>
        <button class="btn-danger" onclick="excluirCliente('${cliente.id}')">Excluir</button>
      </td>
    `;

    listaClientes.appendChild(tr);
  });

  atualizarSelectClientes();
  if (typeof atualizarDashboard === "function") atualizarDashboard();
}

function salvarCliente(event) {
  event.preventDefault();

  const cliente = {
    id: generateId(),
    nome: document.getElementById("cliente-nome").value,
    telefone: document.getElementById("cliente-telefone").value,
    endereco: document.getElementById("cliente-endereco").value
  };

  const clientes = getData("clientes");
  clientes.push(cliente);

  saveData("clientes", clientes);

  event.target.reset();
  carregarClientes();
}

function excluirCliente(id) {
  const clientes = getData("clientes");
  const novaLista = clientes.filter((cliente) => cliente.id !== id);

  saveData("clientes", novaLista);
  carregarClientes();
}

function atualizarSelectClientes() {
  const selectCliente = document.getElementById("venda-cliente");
  if (!selectCliente) return;

  const clientes = getData("clientes");

  selectCliente.innerHTML = `<option value="">Cliente, se for fiado</option>`;

  clientes.forEach((cliente) => {
    const option = document.createElement("option");
    option.value = cliente.id;
    option.textContent = cliente.nome;
    selectCliente.appendChild(option);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const formCliente = document.getElementById("form-cliente");

  if (formCliente) {
    formCliente.addEventListener("submit", salvarCliente);
  }

  carregarClientes();
});
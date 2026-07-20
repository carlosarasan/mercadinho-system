function carregarSelectProdutos() {
  const selectProduto = document.getElementById("venda-produto");
  if (!selectProduto) return;

  const produtos = getData("produtos");

  selectProduto.innerHTML = `<option value="">Selecione o produto</option>`;

  produtos.forEach((produto) => {
    const option = document.createElement("option");
    option.value = produto.id;
    option.textContent = `${produto.nome} - Estoque: ${produto.quantidade}`;
    selectProduto.appendChild(option);
  });
}

function carregarVendas() {
  const listaVendas = document.getElementById("lista-vendas");
  if (!listaVendas) return;

  const vendas = getData("vendas");
  listaVendas.innerHTML = "";

  vendas.forEach((venda) => {
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${venda.produtoNome}</td>
      <td>${venda.quantidade}</td>
      <td>${formatarMoeda(venda.total)}</td>
      <td>${venda.tipo}</td>
      <td>${venda.clienteNome || "-"}</td>
      <td>${venda.data}</td>
    `;

    listaVendas.appendChild(tr);
  });

  carregarSelectProdutos();
  if (typeof carregarRelatorios === "function") carregarRelatorios();
  if (typeof atualizarDashboard === "function") atualizarDashboard();
}

function salvarVenda(event) {
  event.preventDefault();

  const produtoId = document.getElementById("venda-produto").value;
  const quantidade = Number(document.getElementById("venda-quantidade").value);
  const tipo = document.getElementById("venda-tipo").value;
  const clienteId = document.getElementById("venda-cliente").value;

  const produtos = getData("produtos");
  const clientes = getData("clientes");

  const produto = produtos.find((item) => item.id === produtoId);
  const cliente = clientes.find((item) => item.id === clienteId);

  if (!produto) {
    alert("Selecione um produto.");
    return;
  }

  if (quantidade <= 0) {
    alert("Informe uma quantidade válida.");
    return;
  }

  if (Number(produto.quantidade) < quantidade) {
    alert("Estoque insuficiente.");
    return;
  }

  if (tipo === "Fiado" && !cliente) {
    alert("Para venda fiado, selecione um cliente.");
    return;
  }

  produto.quantidade = Number(produto.quantidade) - quantidade;

  const total = Number(produto.preco) * quantidade;

  const venda = {
    id: generateId(),
    produtoId: produto.id,
    produtoNome: produto.nome,
    quantidade,
    total,
    tipo,
    clienteId: cliente ? cliente.id : "",
    clienteNome: cliente ? cliente.nome : "",
    data: new Date().toLocaleDateString("pt-BR")
  };

  const vendas = getData("vendas");
  vendas.push(venda);

  saveData("produtos", produtos);
  saveData("vendas", vendas);

  if (tipo === "Fiado") {
    const fiados = getData("fiados");

    fiados.push({
      id: generateId(),
      vendaId: venda.id,
      clienteId: cliente.id,
      clienteNome: cliente.nome,
      produtoNome: produto.nome,
      valor: total,
      data: venda.data,
      status: "Pendente"
    });

    saveData("fiados", fiados);
  }

  event.target.reset();

  carregarVendas();

  if (typeof carregarProdutos === "function") carregarProdutos();
  if (typeof carregarFiado === "function") carregarFiado();
}

document.addEventListener("DOMContentLoaded", () => {
  const formVenda = document.getElementById("form-venda");

  if (formVenda) {
    formVenda.addEventListener("submit", salvarVenda);
  }

  carregarSelectProdutos();
  carregarVendas();
});
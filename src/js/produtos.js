const formProduto = document.getElementById("form-produto");
const listaProdutos = document.getElementById("lista-produtos");

function carregarProdutos() {
  const produtos = getData("produtos");

  listaProdutos.innerHTML = "";

  produtos.forEach((produto) => {
    const status =
      Number(produto.quantidade) <= Number(produto.minimo)
        ? `<span class="badge badge-alerta">Baixo estoque</span>`
        : `<span class="badge badge-ok">Disponível</span>`;

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${produto.nome}</td>
      <td>${produto.codigo || "-"}</td>
      <td>${Number(produto.preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      })}</td>
      <td>${produto.quantidade}</td>
      <td>${produto.minimo}</td>
      <td>${status}</td>
      <td>
        <button class="btn-danger" onclick="excluirProduto('${produto.id}')">Excluir</button>
      </td>
    `;

    listaProdutos.appendChild(tr);
  });

  atualizarDashboard();
}

formProduto.addEventListener("submit", (event) => {
  event.preventDefault();

  const produto = {
    id: generateId(),
    nome: document.getElementById("produto-nome").value,
    codigo: document.getElementById("produto-codigo").value,
    preco: Number(document.getElementById("produto-preco").value),
    quantidade: Number(document.getElementById("produto-quantidade").value),
    minimo: Number(document.getElementById("produto-minimo").value)
  };

  const produtos = getData("produtos");
  produtos.push(produto);

  saveData("produtos", produtos);

  formProduto.reset();
  carregarProdutos();
});

function excluirProduto(id) {
  const produtos = getData("produtos");
  const novaLista = produtos.filter((produto) => produto.id !== id);

  saveData("produtos", novaLista);
  carregarProdutos();
}

document.addEventListener("DOMContentLoaded", carregarProdutos);
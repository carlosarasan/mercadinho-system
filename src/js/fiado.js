function carregarFiado() {
  const listaFiado = document.getElementById("lista-fiado");
  if (!listaFiado) return;

  const fiados = getData("fiados");

  listaFiado.innerHTML = "";

  fiados.forEach((fiado) => {
    const statusClass = fiado.status === "Pago" ? "badge-pago" : "badge-pendente";

    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td>${fiado.clienteNome}</td>
      <td>${fiado.produtoNome}</td>
      <td>${formatarMoeda(fiado.valor)}</td>
      <td>${fiado.data}</td>
      <td>
        <span class="badge ${statusClass}">
          ${fiado.status}
        </span>
      </td>
      <td>
        ${
          fiado.status === "Pendente"
            ? `<button class="btn-success" onclick="marcarFiadoPago('${fiado.id}')">Marcar Pago</button>`
            : "-"
        }
      </td>
    `;

    listaFiado.appendChild(tr);
  });

  if (typeof carregarRelatorios === "function") carregarRelatorios();
  if (typeof atualizarDashboard === "function") atualizarDashboard();
}

function marcarFiadoPago(id) {
  const fiados = getData("fiados");

  const fiado = fiados.find((item) => item.id === id);

  if (fiado) {
    fiado.status = "Pago";
  }

  saveData("fiados", fiados);

  carregarFiado();
}

document.addEventListener("DOMContentLoaded", carregarFiado);
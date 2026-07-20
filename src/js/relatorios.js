function carregarRelatorios() {
    const vendas = getData("vendas");
    const produtos = getData("produtos");
    const fiados = getData("fiados");

    // Total vendido
    const totalVendido = vendas.reduce((total, venda) => {
        return total + Number(venda.total || 0);
    }, 0);

    // Produtos com estoque baixo
    const baixoEstoque = produtos.filter(produto => {
        return Number(produto.quantidade) <= Number(produto.minimo);
    }).length;

    // Total em aberto no fiado
    const totalFiado = fiados
        .filter(fiado => fiado.status === "Pendente")
        .reduce((total, fiado) => {
            return total + Number(fiado.valor || 0);
        }, 0);

    // Atualiza os cards
    const vendido = document.getElementById("relatorio-vendido");
    const estoque = document.getElementById("relatorio-baixo-estoque");
    const fiado = document.getElementById("relatorio-fiado");
    const produtosCard = document.getElementById("relatorio-produtos");

    if (vendido)
        vendido.textContent = formatarMoeda(totalVendido);

    if (estoque)
        estoque.textContent = baixoEstoque;

    if (fiado)
        fiado.textContent = formatarMoeda(totalFiado);

    if (produtosCard)
        produtosCard.textContent = produtos.length;
}

document.addEventListener("DOMContentLoaded", () => {
    carregarRelatorios();
});
document.addEventListener("DOMContentLoaded", () => {
  const welcomeScreen = document.getElementById("welcome-screen");
  const appContainer = document.getElementById("app");
  const btnEntrar = document.getElementById("btn-entrar");
  const btnSobre = document.getElementById("btn-sobre");
  const btnHome = document.getElementById("btn-home");

  const menuButtons = document.querySelectorAll(".menu-btn");
  const pages = document.querySelectorAll(".page");
  const pageTitle = document.getElementById("page-title");

  const pageNames = {
    dashboard: "Dashboard",
    produtos: "Produtos",
    vendas: "Vendas",
    clientes: "Clientes",
    fiado: "Fiado",
    relatorios: "Relatórios"
  };

  if (btnEntrar) {
    btnEntrar.addEventListener("click", () => {
      if (welcomeScreen) welcomeScreen.classList.add("hidden");
      if (appContainer) appContainer.classList.remove("hidden");

      atualizarDashboard();
    });
  }

  if (btnSobre) {
    btnSobre.addEventListener("click", () => {
      alert(
        "MercadoSys é um protótipo desenvolvido para demonstrar os resultados da informatização de um mercadinho de pequeno porte, substituindo controles manuais por registros digitais."
      );
    });
  }

  if (btnHome) {
    btnHome.addEventListener("click", () => {
      if (appContainer) appContainer.classList.add("hidden");
      if (welcomeScreen) welcomeScreen.classList.remove("hidden");
    });
  }

  menuButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.getAttribute("data-page");

      menuButtons.forEach((btn) => {
        btn.classList.remove("active");
      });

      button.classList.add("active");

      pages.forEach((section) => {
        section.classList.remove("active");
      });

      const selectedPage = document.getElementById(page);

      if (selectedPage) {
        selectedPage.classList.add("active");
      }

      if (pageTitle) {
        pageTitle.textContent = pageNames[page] || "MercadoSys";
      }

      atualizarDashboard();

      if (typeof carregarProdutos === "function") carregarProdutos();
      if (typeof carregarClientes === "function") carregarClientes();
      if (typeof carregarVendas === "function") carregarVendas();
      if (typeof carregarFiado === "function") carregarFiado();
      if (typeof carregarRelatorios === "function") carregarRelatorios();
    });
  });

  atualizarDashboard();
});

function atualizarDashboard() {
  const produtos = typeof getData === "function" ? getData("produtos") : [];
  const vendas = typeof getData === "function" ? getData("vendas") : [];
  const clientes = typeof getData === "function" ? getData("clientes") : [];
  const fiados = typeof getData === "function" ? getData("fiados") : [];

  const totalFiado = fiados
    .filter((item) => item.status !== "Pago")
    .reduce((total, item) => total + Number(item.valor || 0), 0);

  const totalProdutos = document.getElementById("total-produtos");
  const totalVendas = document.getElementById("total-vendas");
  const totalClientes = document.getElementById("total-clientes");
  const totalFiadoElemento = document.getElementById("total-fiado");

  if (totalProdutos) totalProdutos.textContent = produtos.length;
  if (totalVendas) totalVendas.textContent = vendas.length;
  if (totalClientes) totalClientes.textContent = clientes.length;

  if (totalFiadoElemento) {
    totalFiadoElemento.textContent = totalFiado.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }
}
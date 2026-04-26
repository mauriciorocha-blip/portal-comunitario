let isAdmin = localStorage.getItem("admin") === "true";

const doacoes = JSON.parse(localStorage.getItem("doacoes")) || [
  { nome: "Ana Silva", tipo: "Alimentos", valor: 50 },
  { nome: "José Santos", tipo: "Dinheiro", valor: 100 },
  { nome: "Maria Costa", tipo: "Roupas", valor: 25 },
  { nome: "Comunidade", tipo: "Dinheiro", valor: 75 }
];

function calcularTotal() {
  const total = doacoes.reduce((acc, doacao) => acc + Number(doacao.valor), 0);

  document.getElementById("total").textContent =
    "R$ " + total.toFixed(2).replace(".", ",");
}

calcularTotal();

const btnAdmin = document.getElementById("btnAdmin");

if (isAdmin) {
  btnAdmin.textContent = "Sair do Admin";
}

btnAdmin.addEventListener("click", () => {
  if (isAdmin) {
    localStorage.setItem("admin", "false");
    alert("Modo administrador desativado!");
    location.reload();
    return;
  }

  const senha = prompt("Digite a senha de administrador:");

  if (senha === "1234") {
    localStorage.setItem("admin", "true");
    alert("Modo administrador ativado!");
    location.reload();
  } else {
    alert("Senha incorreta!");
  }
});
let isAdmin = localStorage.getItem("admin") === "true";

let doacoes = JSON.parse(localStorage.getItem("doacoes")) || [
  { nome: "Ana Silva", tipo: "Alimentos", valor: 50 },
  { nome: "José Santos", tipo: "Dinheiro", valor: 100 },
  { nome: "Maria Costa", tipo: "Roupas", valor: 25 },
  { nome: "Comunidade", tipo: "Dinheiro", valor: 75 }
];

const lista = document.getElementById("lista-doacoes");
const totalDoacoes = document.getElementById("totalDoacoes");
const formDoacao = document.getElementById("formDoacao");

if (!isAdmin) {
  formDoacao.style.display = "none";
}

function salvarDoacoes() {
  localStorage.setItem("doacoes", JSON.stringify(doacoes));
}

function calcularTotal() {
  const total = doacoes.reduce((acc, doacao) => acc + Number(doacao.valor), 0);

  totalDoacoes.textContent =
    "R$ " + total.toFixed(2).replace(".", ",");
}

function renderizarDoacoes() {
  lista.innerHTML = "";

  doacoes.forEach(doacao => {
    const card = document.createElement("div");
    card.classList.add("evento-card");

    card.innerHTML = `
      <div class="icone vermelho">❤</div>
      <div>
        <h2>${doacao.nome}</h2>
        <p><strong>Tipo:</strong> ${doacao.tipo}</p>
        <p><strong>Valor estimado:</strong> R$ ${Number(doacao.valor).toFixed(2).replace(".", ",")}</p>
      </div>
    `;

    lista.appendChild(card);
  });
}

formDoacao.addEventListener("submit", (e) => {
  e.preventDefault();

  const novaDoacao = {
    nome: document.getElementById("nomeDoador").value,
    tipo: document.getElementById("tipoDoacao").value,
    valor: Number(document.getElementById("valorDoacao").value)
  };

  doacoes.push(novaDoacao);

  salvarDoacoes();

  formDoacao.reset();

  calcularTotal();
  renderizarDoacoes();

  alert("Doação adicionada com sucesso!");
});

salvarDoacoes();
calcularTotal();
renderizarDoacoes();
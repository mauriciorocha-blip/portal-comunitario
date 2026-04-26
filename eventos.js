let isAdmin = localStorage.getItem("admin") === "true";

let eventos = JSON.parse(localStorage.getItem("eventos")) || [
  { nome: "Festa Junina", data: "10/06/2026" },
  { nome: "Rifa Solidária", data: "20/06/2026" },
  { nome: "Missa Especial", data: "30/06/2026" }
];

const container = document.getElementById("lista-eventos");
const formEvento = document.getElementById("formEvento");

if (!isAdmin) {
  formEvento.style.display = "none";
}

function salvarEventos() {
  localStorage.setItem("eventos", JSON.stringify(eventos));
}

function renderizarEventos() {
  container.innerHTML = "";

  if (eventos.length === 0) {
    container.innerHTML = "<p>Nenhum evento cadastrado ainda.</p>";
    return;
  }

  eventos.forEach((evento, index) => {
    const card = document.createElement("div");
    card.classList.add("evento-card");

    card.innerHTML = `
      <div class="icone azul">📅</div>
      <div>
        <h2>${evento.nome}</h2>
        <p><strong>Data:</strong> ${evento.data}</p>

        ${
          isAdmin
            ? `<button class="btn-remover" onclick="removerEvento(${index})">Remover</button>`
            : ""
        }
      </div>
    `;

    container.appendChild(card);
  });
}

function removerEvento(index) {
  const confirmar = confirm("Deseja remover este evento?");

  if (confirmar) {
    eventos.splice(index, 1);
    salvarEventos();
    renderizarEventos();
  }
}

formEvento.addEventListener("submit", (e) => {
  e.preventDefault();

  const novoEvento = {
    nome: document.getElementById("nomeEvento").value,
    data: document.getElementById("dataEvento").value
  };

  eventos.push(novoEvento);

  salvarEventos();

  formEvento.reset();

  renderizarEventos();

  alert("Evento adicionado com sucesso!");
});

salvarEventos();
renderizarEventos();
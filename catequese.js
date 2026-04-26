const form = document.getElementById("formCatequese");
const lista = document.getElementById("lista");

let inscritos = JSON.parse(localStorage.getItem("catequese")) || [];
let isAdmin = localStorage.getItem("admin") === "true";

function renderizarInscritos() {
  lista.innerHTML = "";

  if (inscritos.length === 0) {
    lista.innerHTML = "<p>Nenhuma criança cadastrada ainda.</p>";
    return;
  }

  inscritos.forEach((pessoa, index) => {
    const card = document.createElement("div");
    card.classList.add("inscrito-card");

    card.innerHTML = `
      <h3>${pessoa.nome}</h3>
      <p><strong>Responsável:</strong> ${pessoa.responsavel}</p>
      <p><strong>Contato:</strong> ${pessoa.contato}</p>

      ${
        isAdmin
          ? `<button class="btn-remover" onclick="removerInscrito(${index})">Remover</button>`
          : ""
      }
    `;

    lista.appendChild(card);
  });
}

function removerInscrito(index) {
  const confirmar = confirm("Deseja remover este cadastro?");

  if (confirmar) {
    inscritos.splice(index, 1);
    localStorage.setItem("catequese", JSON.stringify(inscritos));
    renderizarInscritos();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const novaPessoa = {
    nome: document.getElementById("nome").value,
    responsavel: document.getElementById("responsavel").value,
    contato: document.getElementById("contato").value
  };

  inscritos.push(novaPessoa);

  localStorage.setItem("catequese", JSON.stringify(inscritos));

  form.reset();

  renderizarInscritos();

  alert("Cadastro realizado com sucesso!");
});

renderizarInscritos();
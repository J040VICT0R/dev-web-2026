/* ====== CONFIGURAÇÃO ====== */
// Número no formato internacional, só dígitos: 55 + DDD + número. Ex.: 5561999999999
const WHATSAPP = "5561999332118";

const REDES = [
  { nome: "GitHub", icone: "bi-github", url: "https://github.com/J040VICT0R" },
  { nome: "LinkedIn", icone: "bi-linkedin", url: "https://www.linkedin.com/in/jo%C3%A3o-victor-ferreira-da-silva-1473ba3b6/" },
  { nome: "Instagram", icone: "bi-instagram", url: "https://www.instagram.com/_.j040/" },
];

const PROJETOS = [
  {
    titulo: "Lista de Tarefas",
    descricao: "To-do list feita em sala com JavaScript: adiciona tarefas, valida campo vazio e renderiza a lista no DOM.",
    tecnologias: ["HTML", "Bootstrap", "JavaScript"],
    link: "../Aulas/aula-js/index.html", // caminho relativo: Joao Victor/Aulas/aula-js
  },
  {
    titulo: "Este Portfólio",
    descricao: "Portfólio pessoal responsivo com formulário validado em JavaScript e envio de mensagem pelo WhatsApp.",
    tecnologias: ["HTML", "CSS", "Bootstrap", "JavaScript"],
    link: "https://github.com/J040VICT0R/dev-web-2026",
  },
];
/* ============================================================ */

/* ----- Projetos e redes ----- */
const listaProjetos = document.querySelector("#lista-projetos");
PROJETOS.forEach((p) => {
  const col = document.createElement("div");
  col.className = "col-md-6 col-lg-4";
  col.innerHTML = `
    <div class="card card-projeto h-100">
      <div class="card-body d-flex flex-column">
        <h3 class="h5 card-title"></h3>
        <p class="card-text flex-grow-1"></p>
        <div class="mb-3 tags"></div>
        <a class="btn btn-primary btn-sm align-self-start" target="_blank" rel="noopener">Ver projeto</a>
      </div>
    </div>`;
  col.querySelector(".card-title").textContent = p.titulo;
  col.querySelector(".card-text").textContent = p.descricao;
  col.querySelector(".btn").href = p.link;
  p.tecnologias.forEach((t) => {
    const b = document.createElement("span");
    b.className = "badge text-bg-secondary me-1";
    b.textContent = t;
    col.querySelector(".tags").appendChild(b);
  });
  listaProjetos.appendChild(col);
});

const listaRedes = document.querySelector("#redes");
REDES.forEach((r) => {
  const li = document.createElement("li");
  li.className = "mb-2";
  li.innerHTML = `<a target="_blank" rel="noopener"><i class="bi ${r.icone} me-2"></i><span></span></a>`;
  li.querySelector("a").href = r.url;
  li.querySelector("span").textContent = r.nome;
  listaRedes.appendChild(li);
});

/* ----- Validação do formulário ----- */
const resultado = document.getElementById("resultado");

function validar() {
  const nome = document.getElementById("campo-nome").value.trim();
  const email = document.getElementById("campo-email").value.trim();
  const assunto = document.getElementById("campo-assunto").value.trim();
  const mensagem = document.getElementById("campo-mensagem").value.trim();

  let valido = true;

  // marca ou limpa o erro de um campo
  function marcar(campo, invalido) {
    const input = document.getElementById("campo-" + campo);
    const erro = document.getElementById("erro-" + campo);
    if (invalido) {
      input.classList.add("campo-invalido");
      erro.classList.remove("d-none");
      valido = false;
    } else {
      input.classList.remove("campo-invalido");
      erro.classList.add("d-none");
    }
  }

  marcar("nome", nome === "");
  marcar("assunto", assunto === "");
  marcar("email", email.indexOf("@") === -1);
  marcar("mensagem", mensagem === "" || mensagem.length < 10);

  return { valido, nome, email, assunto, mensagem };
}

function mostrarResultado(tipo, texto) {
  resultado.className = "mt-3 alert alert-" + tipo;
  resultado.textContent = texto;
}

document.getElementById("form-contato").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!validar().valido) {
    mostrarResultado("danger", "Corrija os campos destacados.");
    return;
  }
  mostrarResultado("success", "Mensagem validada com sucesso! Obrigado pelo contato.");
  e.target.reset();
});

/* ----- Botão WhatsApp ----- */
document.getElementById("btn-whatsapp").addEventListener("click", () => {
  const dados = validar();
  if (!dados.valido) {
    mostrarResultado("danger", "Corrija os campos destacados antes de enviar pelo WhatsApp.");
    return;
  }
  const texto =
    "Olá, João Victor! Meu nome é " + dados.nome + " (" + dados.email + ").\n" +
    "Assunto: " + dados.assunto + "\n" + dados.mensagem;
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(texto), "_blank");
  mostrarResultado("success", "Abrindo o WhatsApp...");
});

// esconde o erro de um campo assim que a pessoa volta a digitar
["nome", "email", "assunto", "mensagem"].forEach((campo) => {
  document.getElementById("campo-" + campo).addEventListener("input", () => {
    document.getElementById("campo-" + campo).classList.remove("campo-invalido");
    document.getElementById("erro-" + campo).classList.add("d-none");
  });
});
/* SCROLL SUAVE COM OFFSET */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    const href = this.getAttribute("href");
    if (href === "#") return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navHeight = document.querySelector(".navbar")?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 16;
      window.scrollTo({ top, behavior: "smooth" });
    }
  });
});

// FILTRO
const botoes = document.querySelectorAll(".filtros button");
const cards = document.querySelectorAll(".card");

botoes.forEach(botao => {
  botao.addEventListener("click", () => {
    document.querySelector(".filtros .active").classList.remove("active");
    botao.classList.add("active");

    const categoria = botao.dataset.filter;

    cards.forEach((card, i) => {
      if (categoria === "todos" || card.dataset.category === categoria) {
        card.style.display = "";
        // Re-trigger animation
        card.style.animation = "none";
        card.offsetHeight; // reflow
        card.style.animation = `fadeUp 0.5s ease ${i * 0.08}s forwards`;
      } else {
        card.style.display = "none";
      }
    });
  });
});

// MODAL
function abrirModal(titulo, descricao, imgSrc, categoria) {
  const modal = document.getElementById("modal");
  document.getElementById("modal-title").innerText = titulo;
  document.getElementById("modal-desc").innerText = descricao;

  const img = document.getElementById("modal-img");
  if (imgSrc) {
    img.src = imgSrc;
    img.alt = titulo;
    img.style.display = "block";
  } else {
    img.style.display = "none";
  }

  const tag = document.getElementById("modal-tag");
  const labels = { web: "Web", dashboard: "Dashboard", sistema: "Sistema" };
  tag.innerText = labels[categoria] || "";
  tag.className = `tag ${categoria}`;

  modal.style.display = "flex";
  document.body.style.overflow = "hidden";
}

function fecharModal() {
  document.getElementById("modal").style.display = "none";
  document.body.style.overflow = "";
}

// FECHAR CLICANDO FORA
window.addEventListener("click", (e) => {
  const modal = document.getElementById("modal");
  if (e.target === modal) fecharModal();
});

// FECHAR COM ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") fecharModal();
});

// FILTRO VIA URL
const urlParams = new URLSearchParams(window.location.search);
const filterParam = urlParams.get("filter");
if (filterParam) {
  const btn = document.querySelector(`.filtros [data-filter="${filterParam}"]`);
  if (btn) btn.click();
}

// MENU MOBILE
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    const icon = toggle.querySelector("i");
    icon.className = nav.classList.contains("open") ? "fas fa-times" : "fas fa-bars";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      const icon = toggle.querySelector("i");
      if (icon) icon.className = "fas fa-bars";
    });
  });
}

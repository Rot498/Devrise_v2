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

// VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const btnEnviar = document.getElementById("btn-enviar");
  const btnText = btnEnviar.querySelector(".btn-text");
  const btnLoading = btnEnviar.querySelector(".btn-loading");
  const successMsg = document.getElementById("form-success");

  function validarCampo(id, erroId, mensagem) {
    const campo = document.getElementById(id);
    const erro = document.getElementById(erroId);
    const valor = campo.value.trim();

    if (!valor) {
      campo.classList.add("erro-field");
      erro.textContent = mensagem;
      return false;
    }
    campo.classList.remove("erro-field");
    erro.textContent = "";
    return true;
  }

  function validarEmail(id, erroId) {
    const campo = document.getElementById(id);
    const erro = document.getElementById(erroId);
    const valor = campo.value.trim();
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!valor) {
      campo.classList.add("erro-field");
      erro.textContent = "Por favor, informe seu email.";
      return false;
    }
    if (!regex.test(valor)) {
      campo.classList.add("erro-field");
      erro.textContent = "Por favor, informe um email válido.";
      return false;
    }
    campo.classList.remove("erro-field");
    erro.textContent = "";
    return true;
  }

  // Limpar erro ao digitar
  ["nome", "email", "mensagem"].forEach(id => {
    const campo = document.getElementById(id);
    if (campo) {
      campo.addEventListener("input", () => {
        campo.classList.remove("erro-field");
        const erro = document.getElementById(`erro-${id}`);
        if (erro) erro.textContent = "";
      });
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nomeOk = validarCampo("nome", "erro-nome", "Por favor, informe seu nome.");
    const emailOk = validarEmail("email", "erro-email");
    const mensagemOk = validarCampo("mensagem", "erro-mensagem", "Por favor, escreva sua mensagem.");

    if (!nomeOk || !emailOk || !mensagemOk) return;

    // Simular envio
    btnEnviar.disabled = true;
    btnText.style.display = "none";
    btnLoading.style.display = "inline-flex";
    successMsg.style.display = "none";

    setTimeout(() => {
      btnEnviar.disabled = false;
      btnText.style.display = "inline";
      btnLoading.style.display = "none";
      successMsg.style.display = "block";
      form.reset();

      // Esconder mensagem de sucesso após 6s
      setTimeout(() => {
        successMsg.style.display = "none";
      }, 6000);
    }, 1500);
  });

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
});

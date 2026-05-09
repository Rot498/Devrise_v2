/* ================================
   SCROLL SUAVE COM OFFSET (navbar fix)
   ================================ */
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

/* ================================
   SCROLL REVEAL
   ================================ */
const revealEls = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("active");
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ================================
   CONTADOR ANIMADO NAS STATS
   ================================ */
function animateCounter(el, target, suffix, duration = 1400) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) {
      el.textContent = target + suffix;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(start) + suffix;
    }
  }, 16);
}

const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const strong = entry.target;
    const raw = strong.dataset.count;
    const suffix = strong.dataset.suffix || "";
    if (raw && !strong.dataset.animated) {
      strong.dataset.animated = "true";
      animateCounter(strong, parseInt(raw), suffix);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll(".stat strong[data-count]").forEach(el => {
  statsObserver.observe(el);
});

/* ================================
   PARTÍCULAS NO HERO
   ================================ */
function initParticles() {
  const canvas = document.getElementById("hero-particles");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const COLORS = ["rgba(168,85,247,", "rgba(124,58,237,", "rgba(192,132,252,"];
  const particles = Array.from({ length: 55 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.8 + 0.4,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    alpha: Math.random() * 0.5 + 0.2,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(168,85,247,${0.12 * (1 - dist / 110)})`;
          ctx.lineWidth = 0.6;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }

    // Draw dots
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color + p.alpha + ")";
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
}

document.addEventListener("DOMContentLoaded", initParticles);

/* ================================
   MENU MOBILE
   ================================ */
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

/* FILTRO VIA URL */
const urlParams = new URLSearchParams(window.location.search);
const filterParam = urlParams.get("filter");
if (filterParam) {
  const btn = document.querySelector(`.filtros [data-filter="${filterParam}"]`);
  if (btn) btn.click();
}

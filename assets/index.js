// ===========================
// CÓNDOR AERIAL — script.js
// ===========================

// --- NAV: MOBILE TOGGLE ---
const navToggle = document.querySelector('.nav-toggle');
const navLinks  = document.querySelector('.nav-links');

if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// --- NAV: ACTIVE LINK EN SCROLL ---
const sections  = document.querySelectorAll('section[id]');
const allLinks  = document.querySelectorAll('.nav-links a');

function setActiveLink() {
  const y = window.scrollY + 80;
  sections.forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      allLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${sec.id}`);
      });
    }
  });
}

window.addEventListener('scroll', setActiveLink, { passive: true });

// --- SCROLL REVEAL ---
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger entre tarjetas hermanas
        const siblings = [...entry.target.parentElement.querySelectorAll('.reveal')];
        const idx = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
);

revealEls.forEach(el => revealObserver.observe(el));

// --- COUNTER ANIMADO EN STATS ---
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (!target) return;

  const duration = 1200;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // Easing: ease-out cubic
    const eased    = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target);
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  }

  requestAnimationFrame(update);
}

const statsSection = document.querySelector('.hero-stats');
let countersDone   = false;

if (statsSection) {
  const statsObserver = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting && !countersDone) {
        countersDone = true;
        document.querySelectorAll('.stat-val[data-target]').forEach(animateCounter);
      }
    },
    { threshold: 0.5 }
  );
  statsObserver.observe(statsSection);
}

// --- FORMULARIO DE CONTACTO ---
const form     = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre  = document.getElementById('nombre').value.trim();
    const email   = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    if (!nombre) {
      showMsg('Por favor ingresa tu nombre o empresa.', 'error');
      return;
    }
    if (!validEmail(email)) {
      showMsg('Ingresa un correo electrónico válido.', 'error');
      return;
    }
    if (!mensaje) {
      showMsg('Cuéntanos algo sobre tu proyecto.', 'error');
      return;
    }

    const btn = form.querySelector('.form-submit');
    btn.textContent = 'Enviando...';
    btn.disabled    = true;

    // Simula envío — reemplaza con fetch() a tu backend
    setTimeout(() => {
      form.reset();
      btn.textContent = 'Solicitar cotización';
      btn.disabled    = false;
      showMsg('✓ Mensaje recibido. Te contactamos en menos de 24 horas.', 'ok');
    }, 1400);
  });
}

function validEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showMsg(msg, type) {
  if (!feedback) return;
  feedback.textContent = msg;
  feedback.style.color = type === 'error' ? '#c07070' : '#a9b1b1';
  clearTimeout(feedback._timer);
  feedback._timer = setTimeout(() => { feedback.textContent = ''; }, 5000);
}
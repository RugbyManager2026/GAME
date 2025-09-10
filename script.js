// Navigation mobile
const navToggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('primary-nav');
if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.setAttribute('aria-expanded', String(!expanded));
  });
}

// Boutons CTA
const startBtn = document.getElementById('btn-start');
const trailerBtn = document.getElementById('btn-trailer');
if (startBtn) {
  startBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = 'interface.html';
  });
}
if (trailerBtn) {
  trailerBtn.addEventListener('click', () => {
    alert('Bande‑annonce à venir. Ajoutez le jeu à vos favoris !');
  });
}

// Newsletter (validation simple)
const form = document.getElementById('newsletter-form');
const emailInput = document.getElementById('email');
const message = document.querySelector('.form-message');
if (form && emailInput && message) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = String(emailInput.value || '').trim();
    const ok = /.+@.+\..+/.test(email);
    if (!ok) {
      message.textContent = 'Veuillez entrer une adresse e‑mail valide.';
      message.style.color = '#f87171';
      emailInput.focus();
      return;
    }
    message.textContent = "Merci ! Vous êtes inscrit(e).";
    message.style.color = '#34d399';
    form.reset();
  });
}

// Défilement fluide pour ancres internes
document.addEventListener('click', (e) => {
  const target = e.target;
  if (target instanceof Element && target.matches('a[href^="#"]')) {
    const id = target.getAttribute('href');
    if (id && id.length > 1) {
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }
});



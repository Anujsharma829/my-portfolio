/* ---------------------------------
   Footer year
---------------------------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------------------------
   Mobile navigation toggle
---------------------------------- */
const hamburger = document.querySelector('.hamburger');
const navList = document.querySelector('.nav-list');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    const open = navList.style.display === 'flex';
    navList.style.display = open ? 'none' : 'flex';
    hamburger.setAttribute('aria-expanded', String(!open));
  });
}

/* ---------------------------------
   Intersection Observer:
   reveal .slide-up cards when in view
---------------------------------- */
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.slide-up').forEach(el => observer.observe(el));

/* ---------------------------------
   Animate skill progress bars on view
---------------------------------- */
const bars = document.querySelectorAll('.skill-card .bar');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const width = getComputedStyle(el).getPropertyValue('--p').trim() || '70%';
      el.style.width = width;
      barObserver.unobserve(el);
    }
  });
}, { threshold: 0.3 });

bars.forEach(b => barObserver.observe(b));

/* ---------------------------------
   Contact form validation (basic)
---------------------------------- */
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    // Reset errors
    contactForm.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
    let valid = true;

    if (name.length < 2) {
      valid = false;
      contactForm.querySelector('#name + .error-msg').textContent = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      valid = false;
      contactForm.querySelector('#email + .error-msg').textContent = 'Please enter a valid email.';
    }
    if (message.length < 10) {
      valid = false;
      contactForm.querySelector('#message + .error-msg').textContent = 'Message should be at least 10 characters.';
    }

    const status = contactForm.querySelector('.form-status');
    if (!valid) {
      status.style.color = 'var(--error)';
      status.textContent = 'Please fix the errors and try again.';
      return;
    }

    // Demo: simulate sending
    status.style.color = 'var(--success)';
    status.textContent = 'Thanks! Your message has been sent (demo).';
    contactForm.reset();
  });
}
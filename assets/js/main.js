// === MICRO INTERACTIONS & LIFE ===

// Scroll reveal (clean, not cringe)
const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

// Apply to sections & cards
document.querySelectorAll('section, .project-card, .skill-item').forEach(el => {
  el.classList.add('reveal-init');
  observer.observe(el);
});

// Subtle parallax on hero
const hero = document.querySelector('.hero');
window.addEventListener('mousemove', e => {
  if (!hero) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 10;
  const y = (e.clientY / window.innerHeight - 0.5) * 10;
  hero.style.backgroundPosition = `${50 + x}% ${50 + y}%`;
});

// Button pulse (very subtle)
const btn = document.querySelector('.btn');
if (btn) {
  setInterval(() => {
    btn.classList.add('pulse');
    setTimeout(() => btn.classList.remove('pulse'), 600);
  }, 5000);
}

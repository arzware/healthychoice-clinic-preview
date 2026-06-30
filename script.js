const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
  if (entry.isIntersecting) {
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  }
}), { threshold: 0.12 });
reveals.forEach((el) => observer.observe(el));

const filters = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.product-card');
filters.forEach((btn) => btn.addEventListener('click', () => {
  filters.forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  const type = btn.dataset.filter;
  cards.forEach((card) => card.classList.toggle('hidden', type !== 'all' && card.dataset.type !== type));
}));

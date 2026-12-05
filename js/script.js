// Theme preference
const theme = document.querySelector('.theme');
function setTheme(dark) {
  document.body.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', String(dark));
}
try { setTheme(localStorage.getItem('portfolio-theme') === 'dark'); } catch {}
theme.addEventListener('click', () => {
  const dark = !document.body.classList.contains('dark');
  setTheme(dark);
  try { localStorage.setItem('portfolio-theme', dark ? 'dark' : 'light'); } catch {}
});

// Artwork preview
const dialog = document.querySelector('dialog');
document.querySelectorAll('.visual').forEach(b => b.addEventListener('click', () => {
  const img = b.querySelector('img');
  dialog.querySelector('img').src = img.src;
  dialog.querySelector('img').alt = img.alt;
  dialog.showModal();
}));
dialog.querySelector('button').onclick = () => dialog.close();
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });

// Scroll reveals and active navigation
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  }), { threshold: .08 });
  document.querySelectorAll('main section').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
  const navObserver = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + e.target.id));
    }
  }), { rootMargin: '-15% 0px -55% 0px' });
  document.querySelectorAll('main section').forEach(el => navObserver.observe(el));
}

// Project category filters
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
function filterWork(key) {
  let count = 0;
  projects.forEach(p => {
    p.hidden = key !== 'all' && p.dataset.category !== key;
    if (!p.hidden) count++;
  });
  filters.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === key)));
  document.querySelector('#project-count').textContent = count + ' projects';
}
filters.forEach(b => b.addEventListener('click', () => filterWork(b.dataset.filter)));
filterWork('all');

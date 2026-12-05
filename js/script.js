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

// =================================
// Animated professional titles
// =================================

const animatedRole = document.querySelector('#animated-role');

const roles = [
  'Aspiring UI/UX Designer',
  'Front-End Developer',
  'Back-End Developer',
  'Creative Thinker',
  'Continuous Learner'
];

const reducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let roleIndex = 0;
let charIndex = roles[0].length;
let isDeleting = false;

function typeRole() {
  if (reducedMotion.matches) {
    animatedRole.textContent = roles[0];
    return;
  }

  const currentRole = roles[roleIndex];

  animatedRole.textContent = currentRole.substring(
    0, charIndex
  );

  let speed = isDeleting ? 45 : 85;

  if (!isDeleting && charIndex === currentRole.length) {
    isDeleting = true;
    speed = 1800;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 350;
  } else {
    charIndex += isDeleting ? -1 : 1;
  }

  setTimeout(typeRole, speed);
}

if (animatedRole) {
  typeRole();
}

// =================================
// 3D portrait tilt effect
// =================================

const portraitCard = document.querySelector('.portrait-wrap');

const finePointer = window.matchMedia(
  '(hover: hover) and (pointer: fine)'
);

if (portraitCard) {
  portraitCard.addEventListener('mousemove', (event) => {
    if (reducedMotion.matches || !finePointer.matches) {
      return;
    }

    const rect = portraitCard.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = (0.5 - y / rect.height) * 16;
    const rotateY = (x / rect.width - 0.5) * 16;

    portraitCard.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      rotateZ(3deg)
      scale(1.025)
    `;
  });

  portraitCard.addEventListener('mouseleave', () => {
    portraitCard.style.transform = '';
  });
}

// =================================
// Mouse-following background glow
// =================================

window.addEventListener('pointermove', (event) => {
  if (
    reducedMotion.matches ||
    !finePointer.matches ||
    event.pointerType === 'touch'
  ) {
    return;
  }

  document.documentElement.style.setProperty(
    '--mouse-x',
    `${event.clientX}px`
  );

  document.documentElement.style.setProperty(
    '--mouse-y',
    `${event.clientY}px`
  );
}, { passive: true });
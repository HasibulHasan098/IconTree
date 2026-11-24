import { installs } from '../lib/links';

// Theme toggle
document.getElementById('theme-toggle')?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Hero install tabs
const box = document.querySelector<HTMLElement>('[data-install]');
const cmd = document.getElementById('install-cmd');
box?.querySelectorAll<HTMLButtonElement>('.tab').forEach((tab) =>
  tab.addEventListener('click', () => {
    box.querySelectorAll('.tab').forEach((t) => t.classList.remove('on'));
    tab.classList.add('on');
    if (cmd) cmd.textContent = installs[tab.dataset.k as keyof typeof installs];
  }),
);

// Copy buttons (install command)
document.querySelectorAll<HTMLButtonElement>('[data-copy-target]').forEach((btn) =>
  btn.addEventListener('click', () => {
    const text = document.getElementById(btn.dataset.copyTarget!)?.textContent ?? '';
    navigator.clipboard?.writeText(text);
    const old = btn.textContent;
    btn.textContent = 'Copied';
    setTimeout(() => (btn.textContent = old), 1400);
  }),
);

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
  { threshold: 0.12 },
);
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

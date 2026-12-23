// Page motion. Content is visible without it; nothing here runs when the visitor prefers reduced motion.
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Small messages, such as "Email copied"
const toast = document.getElementById('toast');
let timer = 0;
document.addEventListener('toast', (e) => {
  if (!toast) return;
  toast.textContent = (e as CustomEvent<string>).detail;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = window.setTimeout(() => toast.classList.remove('show'), 3000);
});
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((b) =>
  b.addEventListener('click', async () => {
    const text = b.dataset.copy!;
    const ok = await navigator.clipboard.writeText(text).then(() => true, () => false);
    document.dispatchEvent(new CustomEvent('toast', { detail: ok ? 'Email address copied' : text }));
  }),
);

if (!still) {
  // Slide in blocks that start below the first screen
  const blocks = document.querySelectorAll<HTMLElement>('.project, .feature > *, .timeline article, .figures > div, .gallery figure, .chart, .intro > *, .band > h2');
  const reveal = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      const el = e.target as HTMLElement;
      el.style.transitionDelay = `${i * 80}ms`;
      el.classList.add('in');
      reveal.unobserve(el);
      // Hand the element back to its own hover styles once it has arrived
      setTimeout(() => { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }, 900 + i * 80);
    });
  }, { threshold: 0.1 });
  blocks.forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('reveal'); reveal.observe(el); }
  });

  // Count figures up to their value
  const count = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      count.unobserve(e.target);
      const el = e.target as HTMLElement;
      const text = el.textContent!;
      const match = text.match(/\d+(\.\d+)?/);
      if (!match) continue;
      const end = Number(match[0]);
      const places = match[1] ? match[1].length - 1 : 0;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 1100, 1);
        el.textContent = t === 1 ? text : text.replace(match[0], (end * (1 - (1 - t) ** 3)).toFixed(places));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  }, { threshold: 0.6 });
  document.querySelectorAll('[data-count]').forEach((el) => count.observe(el));

  // A soft light that follows the pointer across cards
  document.querySelectorAll<HTMLElement>('.project, .stat').forEach((card) =>
    card.addEventListener('pointermove', (e) => {
      const box = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - box.left}px`);
      card.style.setProperty('--y', `${e.clientY - box.top}px`);
    }),
  );
}

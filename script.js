// Interaksi seperlunya. Tanpa JS, semua konten tetap tampil utuh.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* menu ponsel */
const nav = $('#nav');
const menu = $('.menu');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Tutup' : 'Menu';
});
nav.addEventListener('click', (e) => {
  if (e.target.tagName === 'A' && nav.classList.contains('is-open')) menu.click();
});

/* garis bawah header saat halaman digulir */
const header = $('.top');
const onScroll = () => header.classList.toggle('is-scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* tandai menu sesuai bagian yang sedang dibaca */
if ('IntersectionObserver' in window) {
  const links = new Map($$('.nav a').map((a) => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.removeAttribute('aria-current'));
      links.get(en.target.id)?.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });
}

/* saring project per kategori */
const grid = $('.grid');
const cards = $$('.proj');
$$('.filter').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('.filter').forEach((b) => { b.classList.toggle('is-on', b === btn); b.setAttribute('aria-pressed', b === btn); });
    const cat = btn.dataset.filter;
    cards.forEach((c) => { c.hidden = cat !== 'all' && c.dataset.cat !== cat; });
    grid.classList.toggle('is-filtered', cat !== 'all');
  });
});

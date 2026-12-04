// Animations du site : apparition au défilement, compteurs, parallaxe légère du héros, ombre du menu.
// Sans JavaScript, ou si l'utilisateur demande moins d'animations, tout le contenu reste visible et immobile.
window.__anim = true;
const root = document.documentElement;
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (calme) {
  root.classList.remove('js-anim');
} else {
  // 1. apparition au défilement, en cascade dans chaque groupe
  const cibles = '.engagements li, .tete > *, .section-head > *, .section-head--split > *, .service, .cat, .bien, .vignette, .parcours li, .stats > div, .faits > div, .rows > li, .zones > li, .ph__img, .onglets, .filtres, .devis, .pied__grid > *, .pied__plan > div, .fil, .fiche__prix';
  const els = [...document.querySelectorAll(cibles)].filter(el => !el.closest('.nav__menu'));
  const rang = new Map();
  for (const el of els) {
    const p = el.parentElement, n = rang.get(p) || 0;
    rang.set(p, n + 1);
    el.classList.add('rv');
    if (el.matches('.vignette, .ph__img')) el.classList.add('rv--zoom');
    el.style.setProperty('--rv-d', Math.min(n, 7) * 70 + 'ms');
  }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add('rv-in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(el => io.observe(el));
  // rien ne reste caché : au pire, tout apparaît après 4 secondes
  setTimeout(() => els.forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight) el.classList.add('rv-in'); }), 4000);

  // 2. le filet du parcours se trace quand la section arrive
  document.querySelectorAll('.parcours').forEach(p => {
    new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { p.classList.add('est-trace'); o.disconnect(); } }, { threshold: 0.4 }).observe(p);
  });

  // 3. compteurs du bandeau de chiffres
  const fmt = n => Math.round(n).toLocaleString('fr-FR').replace(/[  ]/g, ' ');
  document.querySelectorAll('.stats dt').forEach(dt => {
    const node = [...dt.childNodes].find(n => n.nodeType === 3 && /\d/.test(n.nodeValue));
    if (!node) return;
    const m = node.nodeValue.match(/^(\D*)([\d   ]*\d)(.*)$/s);
    if (!m) return;
    const but = parseInt(m[2].replace(/\D/g, ''), 10), avant = m[1], apres = m[3];
    node.nodeValue = avant + fmt(0) + apres;
    new IntersectionObserver((en, o) => {
      if (!en[0].isIntersecting) return;
      o.disconnect();
      const t0 = performance.now(), duree = 1400;
      const pas = t => {
        const k = Math.min(1, (t - t0) / duree), e = 1 - Math.pow(1 - k, 3);
        node.nodeValue = avant + fmt(but * e) + apres;
        if (k < 1) requestAnimationFrame(pas);
      };
      requestAnimationFrame(pas);
    }, { threshold: 0.6 }).observe(dt);
  });

  // 4. parallaxe légère de la photo du héros, et ombre du menu une fois la page descendue
  const bg = document.querySelector('.hx__bg'), nav = document.querySelector('header.nav');
  let prevu = false;
  const maj = () => {
    prevu = false;
    const y = scrollY;
    if (bg && y < innerHeight * 1.2) bg.style.setProperty('--par', (y * 0.12).toFixed(1) + 'px');
    if (nav) nav.classList.toggle('est-descendu', y > 24);
  };
  addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(maj); } }, { passive: true });
  maj();
}

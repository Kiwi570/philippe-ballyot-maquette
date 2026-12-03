/* Philippe Ballyot · effets propres au projet.
   maree     : le moment de l'accueil, le passage du Gois à marée basse (neuf balises, neuf aquarelles, Barbâtre).
   lavis     : une œuvre apparaît par une tache d'eau qui s'étend (masque), puis reste nette, sans filtre.
   signature : le nom se trace (intro) et le trait de pinceau se dessine (pied de page).
   Le reste vient de la bibliothèque du socle, posé par attributs dans les pages. */
import { demarrer, versObjet, suivre, lacher, bloquerDefilement, debloquerDefilement } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ———— Marée basse ———— */
const PANO = { W: 5900, H: 900, balises: Array.from({ length: 9 }, (_, i) => 1140 + i * 470), ecart: 470 };
const lisse = (v) => v * v * (3 - 2 * v);
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function maree() {
  const sec = $('.maree');
  if (!sec || !gsap || !ST) return;
  const cadre = $('.maree-cadre', sec), piste = $('.maree-piste', sec), eau = $('.maree-eau-corps', sec);
  const cartes = $$('.maree-carte', sec), tete = $('.maree-tete', sec), fin = $('.maree-fin', sec);
  const point = $('.maree-route-point', sec), ligne = $('.maree-route-ligne', sec);
  const m = {};
  const visible = new Map();

  function mesurer() {
    const vw = cadre.clientWidth, vh = cadre.clientHeight;
    const s = vh / PANO.H, telephone = vw <= 760;
    m.vw = vw; m.s = s; m.sp = PANO.ecart * s;
    m.cx = telephone ? vw * 0.5 : vw * 0.6;
    m.xk = PANO.balises.map((b) => b * s - m.cx);
    m.fin = Math.max(m.xk[8] + m.sp * 0.6, PANO.W * s - vw);
    m.ligne = ligne ? ligne.clientWidth : 0;
  }

  function regler(el, o, extra = {}) {
    const vu = o > 0.01;
    if (visible.get(el) !== vu) { el.style.visibility = vu ? 'visible' : 'hidden'; visible.set(el, vu); }
    gsap.set(el, { opacity: o, ...extra });
  }

  /* La caméra s'arrête à chaque balise : l'aquarelle y reste entière pendant la plus grande part de son segment. */
  const DEBUT = 0.06, FIN_BALISES = 0.86, ARRIVEE = 0.93, MARCHE = 0.3;
  function camera(p) {
    if (p <= DEBUT) return 0;
    if (p < FIN_BALISES) {
      const seg = ((p - DEBUT) / (FIN_BALISES - DEBUT)) * 9;
      const k = Math.min(8, Math.floor(seg)), f = seg - k;
      const de = k === 0 ? 0 : m.xk[k - 1], a = m.xk[k];
      return f < MARCHE ? de + (a - de) * lisse(f / MARCHE) : a;
    }
    return m.xk[8] + (m.fin - m.xk[8]) * lisse(borne((p - FIN_BALISES) / (ARRIVEE - FIN_BALISES)));
  }

  function rendre(p) {
    if (!m.s) mesurer();
    /* 0 → 0,06 : le titre s'efface ; 0,06 → 0,86 : neuf arrêts, un par balise ; 0,86 → 0,93 : vers Barbâtre ; puis le panneau de fin. */
    const titre = 1 - lisse(borne((p - 0.02) / 0.045));
    const X = camera(p);
    gsap.set(piste, { x: -X });
    const foyer = (X + m.cx) / m.s;
    gsap.set(eau, { x: foyer + 170, y: 70 * p });
    regler(tete, titre, { y: (1 - titre) * -24 });
    cartes.forEach((c, k) => {
      const d = Math.abs(X - m.xk[k]) / m.sp;
      const v = lisse(borne(1 - (d - 0.1) / 0.32)) * (1 - titre);
      regler(c, v, { y: (1 - v) * 34, rotation: (1 - v) * (k % 2 ? 2 : -2) + (k % 2 ? 0.6 : -0.6) });
    });
    const f = lisse(borne((p - 0.9) / 0.05));
    regler(fin, f, { y: (1 - f) * 24 });
    if (point) gsap.set(point, { x: (X / m.fin) * m.ligne });
  }

  const etatMaree = { p: 0 };
  gsap.to(etatMaree, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.5, invalidateOnRefresh: true, onRefresh: () => { mesurer(); rendre(etatMaree.p); } },
    onUpdate: () => rendre(etatMaree.p),
  });
  mesurer();
  rendre(0);
}

/* ———— Lavis de l'œuvre d'ouverture ———— */
function lavis(tl, debut, duree = 1) {
  const f = $('.hero-feuille');
  if (!f) return;
  const fini = () => html.classList.add('lavis-fini');
  if (tl) tl.fromTo(f, { '--lavis': 0 }, { '--lavis': 110, duration: duree, ease: 'power2.out', onComplete: fini }, debut);
  else gsap.fromTo(f, { '--lavis': 0 }, { '--lavis': 110, duration: duree, ease: 'power2.out', delay: debut, onComplete: fini });
}

/* ———— Signature du pied de page ———— */
function signature() {
  const p = $('.pied-nom');
  if (!p || !ST) return;
  gsap.set(p, { '--trace': 340 });
  ST.create({ trigger: '.pied', start: 'top 92%', onEnter: () => gsap.to(p, { '--trace': 0, duration: 1.1, ease: 'power2.inOut' }) });
}


/* ———— Visionneuse : œuvres (aquarelles) et affiches (expositions) ———— */
function fenetre(el, { onFerme } = {}) {
  let retour = null;
  const focusables = () => [...el.querySelectorAll('a[href], button:not([hidden])')].filter((x) => x.offsetParent !== null);
  function ouvrir(depuis) {
    retour = depuis || document.activeElement;
    el.hidden = false;
    try { suivre(el); } catch {}
    try { bloquerDefilement('visionneuse'); } catch {}
    document.addEventListener('keydown', clavier);
    requestAnimationFrame(() => (el.querySelector('[data-fermer]') || el).focus());
  }
  function fermer() {
    if (el.hidden) return;
    el.hidden = true;
    try { lacher(el); } catch {}
    try { debloquerDefilement('visionneuse'); } catch {}
    document.removeEventListener('keydown', clavier);
    if (onFerme) onFerme();
    if (retour && retour.focus) retour.focus({ preventScroll: true });
  }
  function clavier(e) {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key === 'Tab') {
      const f = focusables(); if (!f.length) return;
      const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
    if (el.dataset.clavier) el.dispatchEvent(new CustomEvent('touche', { detail: e }));
  }
  el.querySelector('[data-fermer]')?.addEventListener('click', fermer);
  el.addEventListener('click', (e) => { if (e.target === el) fermer(); });
  return { ouvrir, fermer };
}

function visionneuse() {
  const el = $('[data-visionneuse-fenetre]');
  const donnees = $('#oeuvres-donnees');
  if (!el || !donnees) return;
  const oeuvres = JSON.parse(donnees.textContent);
  const cadre0 = $('.visionneuse-cadre', el);
  const img = document.createElement('img'); img.className = 'visionneuse-image'; img.decoding = 'async';
  let posee = false;
  const titre = $('.visionneuse-titre', el), salle = $('.visionneuse-salle', el);
  const demander = $('.visionneuse-demander', el), cadre = $('.visionneuse-cadre', el), loupe = $('.visionneuse-loupe', el);
  const base = demander.getAttribute('href').split('?')[0];
  let i = 0;
  el.dataset.clavier = '1';
  const f = fenetre(el, { onFerme: () => { try { history.replaceState(null, '', location.pathname + location.search); } catch {} } });
  function montrer(k) {
    i = (k + oeuvres.length) % oeuvres.length;
    const o = oeuvres[i];
    img.src = o.src; img.alt = o.alt;
    if (!posee) { cadre0.prepend(img); posee = true; }
    titre.textContent = `N° ${o.num} · ${o.titre}`;
    salle.textContent = o.salle;
    demander.href = `${base}?sujet=aquarelle&oeuvre=${o.num}`;
    loupe.style.backgroundImage = `url("${o.src}")`;
    try { history.replaceState(null, '', `#oeuvre-${o.num}`); } catch {}
  }
  $$('[data-visionneuse]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    montrer(oeuvres.findIndex((o) => o.num === a.dataset.visionneuse));
    f.ouvrir(a);
  }));
  $('[data-prec]', el).addEventListener('click', () => montrer(i - 1));
  $('[data-suiv]', el).addEventListener('click', () => montrer(i + 1));
  el.addEventListener('touche', (ev) => {
    const e = ev.detail;
    if (e.key === 'ArrowLeft') montrer(i - 1);
    if (e.key === 'ArrowRight') montrer(i + 1);
  });
  /* Glissement au doigt. */
  let x0 = null;
  el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  el.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 50) montrer(i + (d < 0 ? 1 : -1)); });
  /* Loupe, à la souris seulement. */
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let r = null;
    img.addEventListener('pointerenter', () => { r = img.getBoundingClientRect(); cadre.classList.add('loupe-active'); });
    img.addEventListener('pointerleave', () => cadre.classList.remove('loupe-active'));
    img.addEventListener('pointermove', (e) => {
      if (!r) return;
      const z = 2.6, rc = cadre.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      loupe.style.transform = `translate(${e.clientX - rc.left - 110}px, ${e.clientY - rc.top - 110}px)`;
      loupe.style.backgroundSize = `${r.width * z}px ${r.height * z}px`;
      loupe.style.backgroundPosition = `${-(x * z - 110)}px ${-(y * z - 110)}px`;
    });
  }
  /* Lien propre à chaque œuvre : /aquarelles#oeuvre-07 ouvre la visionneuse. */
  const m = location.hash.match(/^#oeuvre-(\d{2})$/);
  if (m) {
    const k = oeuvres.findIndex((o) => o.num === m[1]);
    if (k >= 0) setTimeout(() => { montrer(k); f.ouvrir($(`[data-visionneuse="${m[1]}"]`)); }, 1200);
  }
}

function affiches() {
  const el = $('[data-affiche-fenetre]');
  if (!el) return;
  const cadre = $('.visionneuse-cadre', el), titre = $('.visionneuse-titre', el);
  const img = document.createElement('img'); img.className = 'visionneuse-image'; img.decoding = 'async';
  const f = fenetre(el);
  $$('[data-affiche]').forEach((a) => a.addEventListener('click', (e) => {
    e.preventDefault();
    const an = a.dataset.affiche;
    const source = a.querySelector('img');
    img.src = a.getAttribute('href');
    img.alt = source.alt;
    if (!img.isConnected) cadre.append(img);
    titre.textContent = `Exposition de Barbâtre, ${an}`;
    f.ouvrir(a);
  }));
}

demarrer({
  preparer() {
    maree();
    signature();
    visionneuse();
    affiches();
  },
  /* Intro (moins de 3 s) : le nom s'écrit sur le papier, le trait de pinceau se trace, puis le logo glisse
     jusqu'à l'aquarelle d'ouverture et le papier s'ouvre en cercle depuis elle ; l'œuvre apparaît en lavis. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-nom-texte', { clipPath: 'inset(-10% 100% -20% 0%)' }, { clipPath: 'inset(-10% 0% -20% 0%)', duration: 0.7, ease: 'power2.inOut' }, 0.05)
      .fromTo('.ouverture-trait path', { strokeDashoffset: 340 }, { strokeDashoffset: 0, duration: 0.55, ease: 'power2.inOut' }, 0.35)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.3 }, 0.95);
    versObjet(tl, { a: 1.0 });
    if ($('.hero-ligne')) {
      tl.fromTo('.hero-ligne', { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.12 }, 1.5)
        .fromTo('.hero-intro, .hero-actions, .hero-legende', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.65);
      lavis(tl, 1.2, 1.05);
    }
    return tl;
  },
  etatFinal() {
    html.classList.add('lavis-fini');
    if (!gsap) return;
    gsap.set('.hero-ligne', { yPercent: 0, y: 0 });
    gsap.set('.hero-titre, .hero-intro, .hero-actions, .hero-legende', { opacity: 1, y: 0 });
  },
  arrivee() {
    if (!gsap || !$('.hero-ligne')) return;
    gsap.fromTo('.hero-ligne', { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    gsap.fromTo('.hero-intro, .hero-actions, .hero-legende', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
    lavis(null, 0.1, 0.9);
  },
});

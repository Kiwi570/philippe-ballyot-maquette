/* Philippe Ballyot · effets propres au projet.
   maree     : le moment de l'accueil, le passage du Gois à marée basse (neuf balises, neuf aquarelles, Barbâtre).
   lavis     : une œuvre apparaît par une tache d'eau qui s'étend (masque), puis reste nette, sans filtre.
   signature : le nom se trace (intro) et le trait de pinceau se dessine (pied de page).
   Le reste vient de la bibliothèque du socle, posé par attributs dans les pages. */
import { demarrer, versObjet, boucle, suivre, lacher, bloquerDefilement, debloquerDefilement } from './socle/index.js?v=4';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const html = document.documentElement;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ———— Marée basse ———— */
const PANO = { W: 5900, H: 900, balises: Array.from({ length: 9 }, (_, i) => 1140 + i * 470), ecart: 470, route: 712 };
const lisse = (v) => v * v * (3 - 2 * v);
const doux = (v) => 0.5 - Math.cos(Math.PI * v) / 2;
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function maree() {
  const sec = $('.maree');
  if (!sec || !gsap || !ST) return;
  const cadre = $('.maree-cadre', sec), piste = $('.maree-piste', sec), eau = $('.maree-eau-corps', sec), houle = $('.maree-houle', sec);
  const nuages = $('.maree-plan--nuages', sec), large = $('.maree-plan--large', sec), avant = $('.maree-plan--avant', sec);
  const voiture = $('.maree-voiture', sec), carrosserie = $('.maree-carrosserie', sec), roues = $$('.maree-roue', sec);
  const bouffees = $$('.maree-bouffee', sec);
  const cartes = $$('.maree-carte', sec), feuilles = cartes.map((c) => $('.maree-feuille', c));
  const tete = $('.maree-tete', sec), fin = $('.maree-fin', sec);
  const point = $('.maree-route-point', sec), ligne = $('.maree-route-ligne', sec);
  const m = {};
  const visible = new Map();
  const etat = { p: 0, X: 0, vitesse: 0, arret: 0 };

  function mesurer() {
    const vw = cadre.clientWidth, vh = cadre.clientHeight;
    const s = vh / PANO.H, telephone = vw <= 760;
    m.vw = vw; m.s = s; m.sp = PANO.ecart * s;
    m.cx = telephone ? vw * 0.62 : vw * 0.6;
    m.xk = PANO.balises.map((b) => b * s - m.cx);
    m.fin = Math.max(m.xk[8] + m.sp * 0.6, PANO.W * s - vw);
    m.ligne = ligne ? ligne.clientWidth : 0;
    m.vl = 124 * s * (telephone ? 1.15 : 1.25);
    m.vx = m.cx - 70 * s - m.vl;
    m.vy = PANO.route * s - m.vl * (52 / 124) - 4 * s;
    sec.style.setProperty('--s', (m.vl / 124).toFixed(3));
  }

  function regler(el, o, extra = {}) {
    const vu = o > 0.01;
    if (visible.get(el) !== vu) { el.style.visibility = vu ? 'visible' : 'hidden'; el.style.pointerEvents = vu && o > 0.6 ? 'auto' : 'none'; visible.set(el, vu); }
    gsap.set(el, { opacity: o, ...extra });
  }

  /* Caméra continue : entre deux balises, un départ et une arrivée en douceur, puis un temps d'arrêt devant l'œuvre. */
  const DEBUT = 0.06, FIN_BALISES = 0.86, ARRIVEE = 0.93, MARCHE = 0.55;
  function camera(p) {
    if (p <= DEBUT) return 0;
    if (p < FIN_BALISES) {
      const seg = ((p - DEBUT) / (FIN_BALISES - DEBUT)) * 9;
      const k = Math.min(8, Math.floor(seg)), f = seg - k;
      const de = k === 0 ? 0 : m.xk[k - 1], a = m.xk[k];
      return de + (a - de) * doux(borne(f / MARCHE));
    }
    return m.xk[8] + (m.fin - m.xk[8]) * doux(borne((p - FIN_BALISES) / (ARRIVEE - FIN_BALISES)));
  }

  function rendre(p) {
    if (!m.s) mesurer();
    const titre = 1 - lisse(borne((p - 0.02) / 0.045));
    const X = camera(p);
    etat.vitesse = X - etat.X; etat.X = X;
    gsap.set(piste, { x: -X });
    gsap.set(large, { x: -X * 0.6 });
    gsap.set(avant, { x: -X * 1.25 });
    nuages._x = -X * 0.3;
    const foyer = (X + m.cx) / m.s;
    gsap.set(eau, { x: foyer + 170, y: 70 * p });
    regler(tete, titre, { y: (1 - titre) * -24 });
    /* La voiture entre par la gauche, puis la caméra la suit ; ses roues tournent selon la distance parcourue. */
    const entree = lisse(borne((p - 0.01) / 0.05));
    const vxEcran = m.vx - (1 - entree) * (m.vx + m.vl + 60);
    voiture._x = vxEcran; voiture._monde = X + vxEcran;
    const angle = (voiture._monde / (11 * m.vl / 124)) * 57.3;
    gsap.set(roues[0], { rotation: angle, svgOrigin: '31 52' });
    gsap.set(roues[1], { rotation: angle, svgOrigin: '95 52' });
    cartes.forEach((c, k) => {
      const d = (X - m.xk[k]) / m.sp;
      const v = lisse(borne(1 - (Math.abs(d) - 0.08) / 0.34)) * (1 - titre);
      if (d <= 0) {
        /* Elle arrive : l'eau de l'aquarelle s'étend depuis le centre. */
        feuilles[k].style.setProperty('--r', (-22 + v * 142).toFixed(1));
        regler(c, v > 0.01 ? 1 : 0, { y: (1 - v) * 18, rotation: (k % 2 ? 0.6 : -0.6) + (1 - v) * (k % 2 ? 1.5 : -1.5) });
      } else {
        /* Elle repart : la feuille s'envole doucement. */
        feuilles[k].style.setProperty('--r', '120');
        regler(c, v, { y: -(1 - v) * 70, rotation: (k % 2 ? 0.6 : -0.6) + (1 - v) * (k % 2 ? 5 : -5) });
      }
    });
    const f = lisse(borne((p - 0.9) / 0.05));
    regler(fin, f, { y: (1 - f) * 24 });
    if (point) gsap.set(point, { x: (X / m.fin) * m.ligne });
  }

  /* Ce qui vit même à l'arrêt : houle, nuages, moteur de la voiture, bouffées quand elle roule. */
  let prochaine = 0, ib = 0;
  boucle(cadre, (dt, t) => {
    if (!m.s) return;
    if (houle) gsap.set(houle, { x: Math.sin(t * 0.6) * 26, y: Math.sin(t * 0.9) * 3 });
    gsap.set(nuages, { x: (nuages._x || 0) + Math.sin(t * 0.05) * 40 });
    const roule = Math.abs(etat.vitesse) > 0.15;
    etat.arret = roule ? 0 : etat.arret + dt;
    const tremble = roule ? Math.sin((voiture._monde || 0) / 14) * 1.4 * m.s : Math.sin(t * 38) * 0.55 * m.s;
    gsap.set(voiture, { x: voiture._x || 0, y: m.vy });
    gsap.set(carrosserie, { y: tremble, rotation: roule ? Math.sign(etat.vitesse) * -0.8 : 0, svgOrigin: '62 50' });
    etat.vitesse *= 0.85;
    if (roule && t > prochaine && bouffees.length) {
      prochaine = t + 0.16;
      const b = bouffees[ib++ % bouffees.length];
      gsap.fromTo(b, { x: -4 * m.s, y: 0, scale: 0.4, opacity: 0.75 }, { x: -46 * m.s, y: -18 * m.s, scale: 1.7, opacity: 0, duration: 0.9, ease: 'power1.out' });
    }
  });

  const etatMaree = { p: 0 };
  gsap.to(etatMaree, {
    p: 1, ease: 'none',
    scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.9, invalidateOnRefresh: true, onRefresh: () => { mesurer(); rendre(etatMaree.p); } },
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

/* ———— Petites animations tirées du contenu (v4) ———— */
const retourOuSecours = () => html.dataset.arrivee === 'retour' || html.classList.contains('secours');

/* Cinq salles : les feuilles sont distribuées sur la table, une à une. */
function distribution() {
  const liste = $('[data-effet="distribution"]');
  if (!liste || !gsap || !ST || retourOuSecours()) return;
  const cartes = $$('.salle-carte', liste);
  let fait = false;
  const ecart = window.innerWidth <= 760 ? 0 : 70;
  gsap.set(cartes, { opacity: 0, y: -90, x: (i) => (2 - i) * ecart, rotation: (i) => (i - 2) * 9 });
  ST.create({ trigger: '.salles', start: 'top 72%', onEnter: () => {
    if (fait) return; fait = true;
    gsap.to(cartes, { opacity: 1, y: 0, x: 0, rotation: 0, duration: 0.95, ease: 'back.out(1.5)', stagger: 0.11 });
  } });
}

/* Barbâtre : les affiches se balancent sur leur fil, puis se calment. */
function filALinge() {
  const fil = $('[data-effet="fil-a-linge"]');
  if (!fil || !gsap || !ST || retourOuSecours()) return;
  const affiches = $$('.affiche', fil);
  const fin = [-3, 0, 2.5];
  let fait = false;
  gsap.set(affiches, { opacity: 0, rotation: (i) => [-26, 20, -16][i] || 0, transformOrigin: '50% -14px' });
  ST.create({ trigger: '.barbatre', start: 'top 70%', onEnter: () => {
    if (fait) return; fait = true;
    gsap.to(affiches, { opacity: 1, duration: 0.3, stagger: 0.14 });
    gsap.to(affiches, { rotation: (i) => fin[i] || 0, duration: 1.8, ease: 'elastic.out(1, 0.32)', stagger: 0.14 });
  } });
}

/* Expositions : l'année défile de 2008 (la première) à 2026 (la dernière). */
function compterAnnee() {
  const el = $('[data-effet="annee"]');
  if (!el || !gsap) return;
  const o = { v: 2008 };
  gsap.to(o, { v: 2026, duration: 1.5, ease: 'power2.out', onUpdate: () => { el.textContent = String(Math.round(o.v)); } });
}

/* Aquarelles : la feuille de papier se dévoile comme si on la déchirait. */
function dechirer(delai = 0) {
  const p = $('.galerie-tete-papier');
  if (!p || !gsap) return;
  gsap.fromTo(p, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power2.inOut', delay: delai, onComplete: () => html.classList.add('dechire') });
}

/* Contact : à l'envoi simulé, un bateau en papier part sur l'eau. */
function bateau() {
  const eauB = $('[data-effet="bateau"]'), msg = $('[data-message-envoi]');
  if (!eauB || !msg || !gsap) return;
  const b = $('.bateau', eauB);
  const partir = () => {
    gsap.killTweensOf(b);
    gsap.fromTo(b, { x: -80 }, { x: eauB.clientWidth + 20, duration: 4.2, ease: 'sine.inOut' });
    gsap.fromTo(b, { y: 0, rotation: -3 }, { y: -5, rotation: 4, duration: 0.55, yoyo: true, repeat: 7, ease: 'sine.inOut' });
  };
  new MutationObserver(() => { if (!msg.hidden) partir(); }).observe(msg, { attributes: true, attributeFilter: ['hidden'] });
}

demarrer({
  preparer() {
    maree();
    signature();
    visionneuse();
    affiches();
    distribution();
    filALinge();
    bateau();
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
    if ($('[data-effet="annee"]')) tl.call(() => compterAnnee(), null, 1.4);
    if ($('.galerie-tete-papier')) tl.call(() => dechirer(0), null, 1.1);
    return tl;
  },
  etatFinal() {
    html.classList.add('lavis-fini', 'dechire');
    if (!gsap) return;
    gsap.set('.hero-ligne', { yPercent: 0, y: 0 });
    gsap.set('.hero-titre, .hero-intro, .hero-actions, .hero-legende', { opacity: 1, y: 0 });
  },
  arrivee() {
    if ($('[data-effet="annee"]')) gsap.delayedCall(0.35, compterAnnee);
    if ($('.galerie-tete-papier')) dechirer(0.1);
    if (!gsap || !$('.hero-ligne')) return;
    gsap.fromTo('.hero-ligne', { yPercent: 105, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', delay: 0.15 });
    gsap.fromTo('.hero-intro, .hero-actions, .hero-legende', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.3 });
    lavis(null, 0.1, 0.9);
  },
});

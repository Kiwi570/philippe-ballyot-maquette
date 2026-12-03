/* Décor du moment de l'accueil (« Marée basse ») en plans séparés pour la profondeur :
   nuages (0,3), large (0,6), estran avec la route, les neuf balises-refuges et Barbâtre (1), premier plan (1,3).
   Chaque plan est dessiné en SVG puis rendu une fois en WebP transparent : les filtres d'aquarelle ne sont jamais
   calculés dans le navigateur. Le ciel est un dégradé CSS ; l'eau, la voiture et les aquarelles vivent dans la page.
   Repère commun : 5900 × 900 (unités du plan « estran »).
   node outils/maree-pano.mjs */
import { writeFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let sharp;
try { sharp = require('sharp'); } catch { sharp = require('/usr/local/lib/node_modules_global/sharp'); }

export const W = 5900, H = 900;
export const BALISES = Array.from({ length: 9 }, (_, i) => 1140 + i * 470);
export const ROUTE = { haut: 690, bas: 728 };

let graine = 7;
const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);

const FILTRES = `
  <filter id="aquarelle" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="4" result="b"/>
    <feDisplacementMap in="SourceGraphic" in2="b" scale="18" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="bord" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="b"/>
    <feDisplacementMap in="SourceGraphic" in2="b" scale="5" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="lavis" x="-10%" y="-30%" width="120%" height="160%">
    <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="3" result="b"/>
    <feDisplacementMap in="SourceGraphic" in2="b" scale="26" xChannelSelector="R" yChannelSelector="G" result="d"/>
    <feGaussianBlur in="d" stdDeviation="1.2"/>
  </filter>`;

/* Plan 1 : nuages et oiseaux (3600 × 420, se déplace à 0,3). */
function nuages() {
  graine = 11;
  let s = '';
  for (let i = 0; i < 14; i++) {
    const x = 120 + alea() * 3360, y = 70 + alea() * 230, rx = 160 + alea() * 380, ry = 24 + alea() * 46;
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="#ffffff" opacity="${(0.55 + alea() * 0.3).toFixed(2)}"/>`;
    s += `<ellipse cx="${(x - rx * 0.3).toFixed(0)}" cy="${(y - ry * 0.4).toFixed(0)}" rx="${(rx * 0.55).toFixed(0)}" ry="${(ry * 0.8).toFixed(0)}" fill="#ffffff" opacity=".6"/>`;
    s += `<ellipse cx="${(x + 30).toFixed(0)}" cy="${(y + ry * 0.75).toFixed(0)}" rx="${(rx * 0.85).toFixed(0)}" ry="${(ry * 0.3).toFixed(0)}" fill="#b9cbd6" opacity=".45"/>`;
  }
  let o = '';
  for (let i = 0; i < 12; i++) {
    const x = alea() * 3600, y = 90 + alea() * 260, t = 7 + alea() * 6;
    o += `<path d="M${(x - t).toFixed(0)} ${y.toFixed(0)} q ${(t / 2).toFixed(0)} -${(t / 2).toFixed(0)} ${t.toFixed(0)} 0 q ${(t / 2).toFixed(0)} -${(t / 2).toFixed(0)} ${t.toFixed(0)} 0" stroke="#4a5a63" stroke-width="2.2" fill="none" opacity=".6"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 3600 420" width="3600" height="420"><defs>${FILTRES}</defs><g filter="url(#lavis)">${s}</g>${o}</svg>`;
}

/* Plan 2 : le large (4400 × 130, de y 455 à 585 du repère, se déplace à 0,6) : côte du continent, mer au loin, deux voiles. */
function large() {
  graine = 5;
  const voile = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 0 L26 0 L22 7 L4 7 Z" fill="#3b3a37"/><path d="M12 -2 L12 -38 L28 -4 Z" fill="#c4623a"/><path d="M10 -2 L10 -30 L-2 -4 Z" fill="#d9774c"/></g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4400 130" width="4400" height="130"><defs>${FILTRES}
    <linearGradient id="mer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fb3c6"/><stop offset="1" stop-color="#bfd2d6"/></linearGradient></defs>
    <g filter="url(#aquarelle)"><path d="M0 52 C 400 38, 800 44, 1300 56 L 1300 70 L 0 70 Z" fill="#8ea596" opacity=".8"/>
      <path d="M3100 60 C 3400 52, 3800 50, 4400 54 L 4400 70 L 3100 70 Z" fill="#9fb0a2" opacity=".6"/></g>
    <rect x="0" y="65" width="4400" height="65" fill="url(#mer)"/>
    <g opacity=".55">${Array.from({ length: 40 }, () => `<rect x="${(alea() * 4400).toFixed(0)}" y="${(75 + alea() * 45).toFixed(0)}" width="${(30 + alea() * 120).toFixed(0)}" height="2" fill="#ffffff"/>`).join('')}</g>
    ${voile(900, 80, 1)}${voile(2350, 76, 0.8)}${voile(3600, 82, 0.9)}
  </svg>`;
}

function stries() {
  let s = '';
  for (let i = 0; i < 150; i++) {
    const x = alea() * W, y = 560 + alea() * 330, l = 80 + alea() * 420, h = 2 + alea() * 5;
    const c = alea() < 0.55 ? '#efe3c8' : '#bfa97f';
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${l.toFixed(0)}" ry="${h.toFixed(1)}" fill="${c}" opacity="${(0.25 + alea() * 0.35).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 26; i++) {
    const x = alea() * 5100, y = 600 + alea() * 280;
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(60 + alea() * 220).toFixed(0)}" ry="${(5 + alea() * 12).toFixed(0)}" fill="#b9d0d6" opacity=".6"/>`;
  }
  return s;
}

function route() {
  const { haut, bas } = ROUTE;
  let paves = '';
  for (let x = 0; x < 5200; x += 22) paves += `<line x1="${x}" y1="${haut + 4}" x2="${x - 6}" y2="${bas - 3}" stroke="#a69c88" stroke-width="2" opacity=".55"/>`;
  let algues = '';
  for (let x = 10; x < 5200; x += 34 + alea() * 30) {
    algues += `<ellipse cx="${x.toFixed(0)}" cy="${(bas + 6 + alea() * 6).toFixed(0)}" rx="${(10 + alea() * 18).toFixed(0)}" ry="${(3 + alea() * 4).toFixed(0)}" fill="#6f6b43" opacity=".45"/>`;
    algues += `<ellipse cx="${(x + 12).toFixed(0)}" cy="${(haut - 4 - alea() * 4).toFixed(0)}" rx="${(8 + alea() * 12).toFixed(0)}" ry="${(2 + alea() * 3).toFixed(0)}" fill="#7d7a4c" opacity=".35"/>`;
  }
  return `<path d="M-40 ${haut + 6} C 1400 ${haut - 4}, 3000 ${haut + 8}, 5220 ${haut - 2} L 5220 ${bas + 2} C 3000 ${bas + 10}, 1400 ${bas - 2}, -40 ${bas + 6} Z" fill="#c4baa6"/>
  <path d="M-40 ${bas + 6} C 1400 ${bas - 2}, 3000 ${bas + 10}, 5220 ${bas + 2}" stroke="#8f8573" stroke-width="5" fill="none" opacity=".7"/>
  <path d="M-40 ${haut + 6} C 1400 ${haut - 4}, 3000 ${haut + 8}, 5220 ${haut - 2}" stroke="#e8e0cf" stroke-width="3" fill="none" opacity=".8"/>
  ${paves}${algues}`;
}

function balise(x, i) {
  const pied = ROUTE.haut - 6, plate = 470 + (i % 3) * 8 - 8;
  let echelle = '';
  for (let y = plate + 50; y < pied; y += 22) echelle += `<line x1="${x + 9}" y1="${y}" x2="${x + 23}" y2="${y}" stroke="#3b3a37" stroke-width="2.4"/>`;
  let barreaux = '';
  for (let k = -30; k <= 30; k += 10) barreaux += `<line x1="${x + k}" y1="${plate - 30}" x2="${x + k}" y2="${plate}" stroke="#3b3a37" stroke-width="2.6"/>`;
  return `<g>
    <rect x="${x - 6}" y="${pied + 10}" width="12" height="150" fill="#3b3a37" opacity=".09"/>
    <rect x="${x - 7}" y="${plate}" width="14" height="${pied - plate + 8}" fill="#3b3a37"/>
    <line x1="${x + 9}" y1="${plate + 40}" x2="${x + 9}" y2="${pied}" stroke="#3b3a37" stroke-width="2.4"/>
    <line x1="${x + 23}" y1="${plate + 40}" x2="${x + 23}" y2="${pied}" stroke="#3b3a37" stroke-width="2.4"/>
    ${echelle}
    <line x1="${x - 7}" y1="${plate + 70}" x2="${x - 44}" y2="${pied}" stroke="#3b3a37" stroke-width="5"/>
    <line x1="${x + 7}" y1="${plate + 70}" x2="${x + 44}" y2="${pied}" stroke="#3b3a37" stroke-width="5"/>
    <rect x="${x - 38}" y="${plate - 4}" width="76" height="9" fill="#3b3a37"/>
    <rect x="${x - 34}" y="${plate - 34}" width="68" height="34" fill="#3b3a37" opacity=".14"/>
    ${barreaux}
    <rect x="${x - 34}" y="${plate - 36}" width="68" height="5" fill="#3b3a37"/>
    <rect x="${x - 3}" y="${plate - 92}" width="6" height="58" fill="#3b3a37"/>
    <path d="M${x - 16} ${plate - 92} L${x + 16} ${plate - 92} L${x} ${plate - 118} Z" fill="#c4623a"/>
    <rect x="${x - 50}" y="${pied - 2}" width="100" height="14" fill="#8e877a"/>
  </g>`;
}

function ile() {
  let maisons = '';
  [5290, 5380, 5485, 5570, 5740, 5830].forEach((x, i) => {
    const w = 70 + (i % 3) * 18, h = 44 + (i % 2) * 14, y = 520 - h;
    maisons += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f6f2ea"/>
      <path d="M${x - 6} ${y + 2} L${x + w / 2} ${y - 22} L${x + w + 6} ${y + 2} Z" fill="#c8643c"/>
      <rect x="${x + w * 0.2}" y="${y + h * 0.4}" width="12" height="14" fill="#5d7a8a"/>
      <rect x="${x + w * 0.62}" y="${y + h * 0.4}" width="12" height="14" fill="#5d7a8a"/>`;
  });
  let arbres = '';
  for (let i = 0; i < 26; i++) {
    const x = 5100 + alea() * 800, y = 470 + alea() * 60, r = 18 + alea() * 34;
    arbres += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r * 0.7).toFixed(0)}" fill="${alea() < 0.5 ? '#7c8650' : '#94985e'}" opacity=".92"/>`;
  }
  return `<path d="M5060 560 C 5140 520, 5220 500, 5300 498 L 5900 492 L 5900 572 L 5060 576 Z" fill="#b7ad7c"/>
    ${arbres}
    <rect x="5655" y="378" width="40" height="142" fill="#eee7d8"/>
    <path d="M5650 380 L5675 318 L5700 380 Z" fill="#8a8f93"/>
    <rect x="5667" y="402" width="16" height="22" fill="#5d7a8a"/>
    ${maisons}
    <path d="M5060 572 C 5300 560, 5600 566, 5900 560 L 5900 590 L 5060 600 Z" fill="#8e8a7e" opacity=".85"/>`;
}

/* Plan 3 : l'estran, la route, les balises et Barbâtre (5900 × 900, se déplace à 1, transparent au-dessus de l'horizon). */
function estran() {
  graine = 7;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}"><defs>${FILTRES}
    <linearGradient id="sable" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2d6ba"/><stop offset="1" stop-color="#cdb992"/></linearGradient>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="2"/><feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .40  0 0 0 0 .33  0 0 0 .55 0"/></filter>
    <clipPath id="bas"><rect x="0" y="548" width="${W}" height="${H - 548}"/></clipPath></defs>
    <g filter="url(#aquarelle)"><rect x="-40" y="552" width="${W + 80}" height="${H - 552}" fill="url(#sable)"/></g>
    <g filter="url(#aquarelle)">${stries()}</g>
    <g filter="url(#bord)">${ile()}</g>
    <g filter="url(#bord)">${route()}</g>
    <g filter="url(#bord)">${BALISES.map(balise).join('')}</g>
    <g clip-path="url(#bas)"><rect width="${W}" height="${H}" filter="url(#grain)" opacity=".16"/></g>
  </svg>`;
}

/* Plan 4 : premier plan (7400 × 170, de y 750 à 920 du repère, se déplace à 1,3) : herbes, piquets, galets. */
function avant() {
  graine = 21;
  let s = '';
  for (let x = 60; x < 7400; x += 380 + alea() * 520) {
    const y = 150 + alea() * 14;
    for (let k = 0; k < 9; k++) {
      const dx = (alea() - 0.5) * 40, h = 40 + alea() * 70, cx = x + dx, inc = (alea() - 0.5) * 36;
      s += `<path d="M${cx.toFixed(0)} ${y} Q ${(cx + inc / 2).toFixed(0)} ${(y - h / 2).toFixed(0)} ${(cx + inc).toFixed(0)} ${(y - h).toFixed(0)}" stroke="${alea() < 0.5 ? '#8f8a4e' : '#a69a5a'}" stroke-width="${(3 + alea() * 3).toFixed(1)}" fill="none" stroke-linecap="round"/>`;
    }
    if (alea() < 0.45) s += `<rect x="${(x + 70).toFixed(0)}" y="${(y - 92).toFixed(0)}" width="11" height="100" rx="3" fill="#6d5f4b" transform="rotate(${((alea() - 0.5) * 10).toFixed(1)} ${(x + 75).toFixed(0)} ${y})"/>`;
    s += `<ellipse cx="${(x + 140).toFixed(0)}" cy="${(y + 4).toFixed(0)}" rx="${(10 + alea() * 14).toFixed(0)}" ry="${(5 + alea() * 4).toFixed(0)}" fill="#9a907c"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 7400 170" width="7400" height="170"><defs>${FILTRES}</defs><g filter="url(#bord)">${s}</g></svg>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  mkdirSync('_suivi/plans', { recursive: true });
  const plans = { nuages: nuages(), large: large(), estran: estran(), avant: avant() };
  for (const [nom, s] of Object.entries(plans)) {
    writeFileSync(`_suivi/plans/maree-${nom}.svg`, s);
    await sharp(Buffer.from(s)).webp({ quality: 80, alphaQuality: 90 }).toFile(`recu/dessins/maree-${nom}.webp`);
    console.log('plan écrit :', nom);
  }
}

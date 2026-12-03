/* Panorama du passage du Gois pour le moment de l'accueil (« Marée basse »).
   Dessin fixe (ciel, estran, route, neuf balises-refuges, Barbâtre) écrit en SVG puis rendu en WebP :
   les filtres d'aquarelle sont calculés une fois ici, jamais dans le navigateur.
   L'eau, qui bouge, reste en SVG dans la page (source/pages/accueil.mjs).
   node outils/maree-pano.mjs */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let sharp;
try { sharp = require('sharp'); } catch { sharp = require('/usr/local/lib/node_modules_global/sharp'); }

export const W = 5900, H = 900;
export const BALISES = Array.from({ length: 9 }, (_, i) => 1140 + i * 470); // 1140 … 4900
export const ROUTE = { haut: 690, bas: 728 };

let graine = 7;
const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);

function stries() {
  let s = '';
  for (let i = 0; i < 140; i++) {
    const x = alea() * W, y = 560 + alea() * 330, l = 80 + alea() * 420, h = 2 + alea() * 5;
    const c = alea() < 0.55 ? '#efe3c8' : '#bfa97f';
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${l.toFixed(0)}" ry="${h.toFixed(1)}" fill="${c}" opacity="${(0.25 + alea() * 0.35).toFixed(2)}"/>`;
  }
  for (let i = 0; i < 22; i++) {
    const x = alea() * 5100, y = 600 + alea() * 280;
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(60 + alea() * 220).toFixed(0)}" ry="${(5 + alea() * 12).toFixed(0)}" fill="#b9d0d6" opacity=".55"/>`;
  }
  return s;
}

function nuages() {
  let s = '';
  for (let i = 0; i < 16; i++) {
    const x = alea() * W, y = 70 + alea() * 260, rx = 180 + alea() * 420, ry = 26 + alea() * 50;
    s += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${rx.toFixed(0)}" ry="${ry.toFixed(0)}" fill="#ffffff" opacity="${(0.35 + alea() * 0.3).toFixed(2)}"/>`;
    s += `<ellipse cx="${(x + 40).toFixed(0)}" cy="${(y + ry * 0.7).toFixed(0)}" rx="${(rx * 0.8).toFixed(0)}" ry="${(ry * 0.35).toFixed(0)}" fill="#c9d6dd" opacity=".35"/>`;
  }
  return s;
}

function route() {
  const { haut, bas } = ROUTE;
  let pavés = '';
  for (let x = 0; x < 5200; x += 22) pavés += `<line x1="${x}" y1="${haut + 4}" x2="${x - 6}" y2="${bas - 3}" stroke="#a69c88" stroke-width="2" opacity=".55"/>`;
  let algues = '';
  for (let x = 10; x < 5200; x += 34 + alea() * 30) {
    algues += `<ellipse cx="${x.toFixed(0)}" cy="${(bas + 6 + alea() * 6).toFixed(0)}" rx="${(10 + alea() * 18).toFixed(0)}" ry="${(3 + alea() * 4).toFixed(0)}" fill="#6f6b43" opacity=".45"/>`;
    algues += `<ellipse cx="${(x + 12).toFixed(0)}" cy="${(haut - 4 - alea() * 4).toFixed(0)}" rx="${(8 + alea() * 12).toFixed(0)}" ry="${(2 + alea() * 3).toFixed(0)}" fill="#7d7a4c" opacity=".35"/>`;
  }
  return `<path d="M-40 ${haut + 6} C 1400 ${haut - 4}, 3000 ${haut + 8}, 5220 ${haut - 2} L 5220 ${bas + 2} C 3000 ${bas + 10}, 1400 ${bas - 2}, -40 ${bas + 6} Z" fill="#c4baa6"/>
  <path d="M-40 ${bas + 6} C 1400 ${bas - 2}, 3000 ${bas + 10}, 5220 ${bas + 2}" stroke="#8f8573" stroke-width="5" fill="none" opacity=".7"/>
  <path d="M-40 ${haut + 6} C 1400 ${haut - 4}, 3000 ${haut + 8}, 5220 ${haut - 2}" stroke="#e8e0cf" stroke-width="3" fill="none" opacity=".8"/>
  ${pavés}${algues}`;
}

function balise(x) {
  const pied = ROUTE.haut - 6, plate = 470;
  let echelle = '';
  for (let y = plate + 50; y < pied; y += 22) echelle += `<line x1="${x + 9}" y1="${y}" x2="${x + 23}" y2="${y}" stroke="#3b3a37" stroke-width="2.4"/>`;
  let barreaux = '';
  for (let i = -30; i <= 30; i += 10) barreaux += `<line x1="${x + i}" y1="${plate - 30}" x2="${x + i}" y2="${plate}" stroke="#3b3a37" stroke-width="2.6"/>`;
  return `<g>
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
    <rect x="${x - 6}" y="${pied + 12}" width="12" height="140" fill="#3b3a37" opacity=".08"/>
  </g>`;
}

function ile() {
  let maisons = '';
  const xs = [5290, 5380, 5485, 5570, 5740, 5830];
  xs.forEach((x, i) => {
    const w = 70 + (i % 3) * 18, h = 44 + (i % 2) * 14, y = 520 - h;
    maisons += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#f6f2ea"/>
      <path d="M${x - 6} ${y + 2} L${x + w / 2} ${y - 22} L${x + w + 6} ${y + 2} Z" fill="#c8643c"/>
      <rect x="${x + w * 0.2}" y="${y + h * 0.4}" width="12" height="14" fill="#5d7a8a"/>
      <rect x="${x + w * 0.62}" y="${y + h * 0.4}" width="12" height="14" fill="#5d7a8a"/>`;
  });
  let arbres = '';
  for (let i = 0; i < 26; i++) {
    const x = 5100 + alea() * 800, y = 470 + alea() * 60, r = 18 + alea() * 34;
    arbres += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${r.toFixed(0)}" ry="${(r * 0.7).toFixed(0)}" fill="${alea() < 0.5 ? '#7c8650' : '#94985e'}" opacity=".9"/>`;
  }
  return `<path d="M5060 560 C 5140 520, 5220 500, 5300 498 L 5900 492 L 5900 572 L 5060 576 Z" fill="#b7ad7c"/>
    ${arbres}
    <rect x="5655" y="378" width="40" height="142" fill="#eee7d8"/>
    <path d="M5650 380 L5675 318 L5700 380 Z" fill="#8a8f93"/>
    <rect x="5667" y="402" width="16" height="22" fill="#5d7a8a"/>
    ${maisons}
    <path d="M5060 572 C 5300 560, 5600 566, 5900 560 L 5900 590 L 5060 600 Z" fill="#8e8a7e" opacity=".85"/>`;
}

function oiseaux() {
  let s = '';
  for (let i = 0; i < 14; i++) {
    const x = alea() * W, y = 120 + alea() * 250, t = 7 + alea() * 6;
    s += `<path d="M${(x - t).toFixed(0)} ${y.toFixed(0)} q ${(t / 2).toFixed(0)} -${(t / 2).toFixed(0)} ${t.toFixed(0)} 0 q ${(t / 2).toFixed(0)} -${(t / 2).toFixed(0)} ${t.toFixed(0)} 0" stroke="#4a5a63" stroke-width="2" fill="none" opacity=".6"/>`;
  }
  return s;
}

export function svg() {
  graine = 7;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
  <linearGradient id="ciel" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#c7d9e3"/><stop offset=".45" stop-color="#e4ebec"/><stop offset=".58" stop-color="#f3efe6"/>
  </linearGradient>
  <linearGradient id="estran" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#e2d6ba"/><stop offset="1" stop-color="#cdb992"/>
  </linearGradient>
  <linearGradient id="large" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#9dbccb"/><stop offset="1" stop-color="#c4d4d4"/>
  </linearGradient>
  <filter id="aquarelle" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.012 0.03" numOctaves="3" seed="4" result="b"/>
    <feDisplacementMap in="SourceGraphic" in2="b" scale="18" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="bord" x="-5%" y="-20%" width="110%" height="140%">
    <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="9" result="b"/>
    <feDisplacementMap in="SourceGraphic" in2="b" scale="5" xChannelSelector="R" yChannelSelector="G"/>
  </filter>
  <filter id="grain">
    <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="2"/>
    <feColorMatrix type="matrix" values="0 0 0 0 .45  0 0 0 0 .40  0 0 0 0 .33  0 0 0 .55 0"/>
  </filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#ciel)"/>
<g filter="url(#aquarelle)">${nuages()}</g>
<g filter="url(#aquarelle)"><path d="M0 512 C 300 500, 600 506, 900 514 L 900 526 L 0 526 Z" fill="#8ea596" opacity=".75"/></g>
<rect x="0" y="520" width="${W}" height="40" fill="url(#large)"/>
<g filter="url(#aquarelle)"><rect x="-40" y="552" width="${W + 80}" height="${H - 552}" fill="url(#estran)"/></g>
<g filter="url(#aquarelle)">${stries()}</g>
<g filter="url(#bord)">${ile()}</g>
<g filter="url(#bord)">${route()}</g>
<g filter="url(#bord)">${BALISES.map(balise).join('')}</g>
${oiseaux()}
<rect width="${W}" height="${H}" filter="url(#grain)" opacity=".16"/>
</svg>`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const s = svg();
  writeFileSync('_suivi/maree-pano.svg', s);
  await sharp(Buffer.from(s)).webp({ quality: 78 }).toFile('assets/images/maree-pano-5900.webp');
  await sharp(Buffer.from(s)).resize({ width: 3933 }).webp({ quality: 80 }).toFile('assets/images/maree-pano-3933.webp');
  console.log('panorama écrit');
}

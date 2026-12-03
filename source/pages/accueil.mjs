/* Accueil : ouverture sur une aquarelle entière, trente ans de lumière, le moment « Marée basse »
   (le passage du Gois, neuf balises, neuf aquarelles, jusqu'à Barbâtre), cinq salles, Barbâtre, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'aquarelle-01-1280.webp' };

const MAREE = ['09', '04', '28', '20', '10', '03', '29', '30', '35'];
const SALLES = { voiles: '02', plages: '12', bois: '21', marais: '31', soir: '36' };

const oeuvre = (c, num) => c.donnees.oeuvres.oeuvres.find((o) => o.num === num);
const salleNom = (c, id) => c.donnees.oeuvres.salles.find((s) => s.id === id).nom;

/* Eau du moment : seule partie du panorama qui bouge, en SVG dans la page, sans filtre. */
const eau = brut(`<svg class="maree-eau" viewBox="0 0 5900 900" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="maree-fondu" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="520" y2="0">
      <stop offset="0" stop-color="#3f7596" stop-opacity="0"/><stop offset=".55" stop-color="#3f7596" stop-opacity=".45"/><stop offset="1" stop-color="#3f7596" stop-opacity=".7"/>
    </linearGradient>
    <linearGradient id="maree-reflet" gradientUnits="userSpaceOnUse" x1="-200" y1="0" x2="520" y2="0">
      <stop offset="0" stop-color="#9cc0d3" stop-opacity="0"/><stop offset="1" stop-color="#9cc0d3" stop-opacity=".7"/>
    </linearGradient>
  </defs>
  <g class="maree-eau-corps">
    <path fill="url(#maree-fondu)" d="M-200 640 C 100 630, 300 650, 600 638 S 1100 626, 1400 640 S 2000 652, 2400 636 S 3100 626, 3500 640 S 4200 652, 4600 636 S 5400 630, 6800 640 L 6800 900 L -200 900 Z"/>
    <path fill="url(#maree-reflet)" d="M-200 640 C 100 630, 300 650, 600 638 S 1100 626, 1400 640 S 2000 652, 2400 636 S 3100 626, 3500 640 S 4200 652, 4600 636 S 5400 630, 6800 640 L 6800 662 C 5600 654, 4800 662, 4000 656 S 2600 668, 1600 660 S 400 666, -200 664 Z"/>
    <g class="maree-houle"><path fill="none" stroke="#ffffff" stroke-width="3" opacity=".55" d="M700 700 h 160 M1300 760 h 220 M1900 720 h 140 M2500 790 h 260 M3100 712 h 180 M3700 770 h 200 M4300 730 h 160 M4900 800 h 240 M5500 716 h 160 M6100 742 h 180"/>
    <path fill="none" stroke="#ffffff" stroke-width="2" opacity=".35" d="M500 820 h 120 M1100 690 h 90 M1700 850 h 160 M2300 740 h 110 M2900 830 h 150 M3500 700 h 100 M4100 860 h 170 M4700 760 h 120 M5300 840 h 140 M5900 780 h 120"/></g>
  </g>
</svg>`);


/* La voiture qui traverse : dessin générique (aucune marque), roues qui tournent, bouffées à l'arrière. */
const voiture = brut(`<div class="maree-voiture" aria-hidden="true" data-audit-ignorer>
  <svg class="maree-voiture-dessin" viewBox="0 0 124 66" focusable="false">
    <ellipse cx="62" cy="62" rx="52" ry="4" fill="#000" opacity=".16"/>
    <g class="maree-carrosserie">
      <path d="M8 46 C 8 38, 13 34, 21 33 L 34 32 C 38 20, 48 13, 62 13 C 78 13, 88 19, 94 31 L 105 33 C 113 34, 117 39, 117 46 L 117 50 L 8 50 Z" fill="#c4623a"/>
      <path d="M38 24 C 45 16, 53 14, 62 14 C 73 14, 81 17, 88 24 Z" fill="#8f3f22"/>
      <path d="M41 32 C 44 24, 50 20, 58 20 L 58 32 Z" fill="#d7e6ee"/>
      <path d="M62 20 C 72 20, 79 24, 84 32 L 62 32 Z" fill="#d7e6ee"/>
      <path d="M60 33 L 60 49" stroke="#8f3f22" stroke-width="2"/>
      <circle cx="111" cy="40" r="3.4" fill="#f6e7b0"/>
      <rect x="8" y="38" width="4" height="5" rx="1" fill="#8f3f22"/>
      <path d="M6 50 L 119 50" stroke="#3b3a37" stroke-width="3" stroke-linecap="round"/>
    </g>
    <g class="maree-roue"><circle cx="31" cy="52" r="11" fill="#2b2b2b"/><circle cx="31" cy="52" r="5.2" fill="#d9d4c7"/><path d="M31 42 L31 62 M21 52 L41 52" stroke="#2b2b2b" stroke-width="1.6"/></g>
    <g class="maree-roue"><circle cx="95" cy="52" r="11" fill="#2b2b2b"/><circle cx="95" cy="52" r="5.2" fill="#d9d4c7"/><path d="M95 42 L95 62 M85 52 L105 52" stroke="#2b2b2b" stroke-width="1.6"/></g>
  </svg>
  ${Array.from({ length: 6 }, () => '<span class="maree-bouffee"></span>').join('')}
</div>`);

function maree(c) {
  const cartes = MAREE.map((num, i) => {
    const o = oeuvre(c, num);
    return html`<figure class="maree-carte maree-carte--${o.orientation}" data-balise="${i}">
      <div class="maree-feuille">${c.media({ nom: o.nom, alt: o.alt, sizes: '(max-width: 760px) 84vw, 46vw', classe: 'maree-oeuvre', ratio: o.ratio })}</div>
      <figcaption><span class="maree-num">N° ${o.num} · ${o.titre}</span><a class="maree-voir" href="${c.url('aquarelles', 'oeuvre-' + o.num)}" data-libelle="${c.libelle('aquarelles')}">${c.t('accueil.maree.voir')}</a></figcaption>
    </figure>`;
  });
  return html`<section class="maree" id="maree" data-moment data-effet="maree" data-scene data-entete-cache aria-labelledby="maree-titre">
  <div class="maree-cadre" data-collant>
    <div class="maree-plan maree-plan--nuages"><img src="/assets/images/maree-nuages-3600.webp" srcset="/assets/images/maree-nuages-2400.webp 2400w, /assets/images/maree-nuages-3600.webp 3600w" sizes="400vh" width="3600" height="420" alt="" loading="lazy" decoding="async"></div>
    <div class="maree-plan maree-plan--large"><img src="/assets/images/maree-large-4400.webp" srcset="/assets/images/maree-large-2933.webp 2933w, /assets/images/maree-large-4400.webp 4400w" sizes="490vh" width="4400" height="130" alt="" loading="lazy" decoding="async"></div>
    <div class="maree-piste">
      <img class="maree-pano" src="/assets/images/maree-estran-5900.webp" srcset="/assets/images/maree-estran-3933.webp 3933w, /assets/images/maree-estran-5900.webp 5900w" sizes="656vh" width="5900" height="900" alt="" loading="lazy" decoding="async">
      ${eau}
    </div>
    ${voiture}
    <div class="maree-plan maree-plan--avant"><img src="/assets/images/maree-avant-7400.webp" srcset="/assets/images/maree-avant-4933.webp 4933w, /assets/images/maree-avant-7400.webp 7400w" sizes="822vh" width="7400" height="170" alt="" loading="lazy" decoding="async"></div>
    <div class="maree-tete">
      <h2 id="maree-titre">${c.t('accueil.maree.titre')}</h2>
      <p>${c.t('accueil.maree.texte')}</p>
    </div>
    <div class="maree-cartes">${cartes}</div>
    <div class="maree-fin">
      <h3>${c.t('accueil.maree.fin')}</h3>
      <p>${c.t('accueil.maree.finTexte')}</p>
      <p class="maree-fin-actions">${c.lien('aquarelles', { classe: 'bouton', texte: c.t('accueil.maree.finAction') })}${c.lien('expositions', { classe: 'bouton bouton--contour', texte: c.t('accueil.maree.finExpo') })}</p>
    </div>
    <div class="maree-route" aria-hidden="true">
      <span class="maree-route-bout">${c.t('accueil.maree.depart')}</span>
      <span class="maree-route-ligne"><span class="maree-route-balises">${brut(MAREE.map(() => '<i></i>').join(''))}</span><span class="maree-route-point"><svg viewBox="0 0 124 66" focusable="false"><path d="M8 46 C 8 38, 13 34, 21 33 L 34 32 C 38 20, 48 13, 62 13 C 78 13, 88 19, 94 31 L 105 33 C 113 34, 117 39, 117 46 L 117 50 L 8 50 Z" fill="#c4623a"/><circle cx="31" cy="52" r="11" fill="#2b2b2b"/><circle cx="95" cy="52" r="11" fill="#2b2b2b"/></svg></span></span>
      <span class="maree-route-bout">${c.t('accueil.maree.arrivee')}</span>
    </div>
  </div>
</section>`;
}

export default (c) => {
  const o1 = oeuvre(c, '01');
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('accueil.hero.titre2')}</em></span></span></h1>
    <p class="hero-intro" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions" data-anime="gsap">
      ${c.lien('aquarelles', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <p class="hero-info" data-info-cle><strong>${c.t('accueil.hero.info')}</strong><span>${c.t('accueil.hero.infoDetail')}</span></p>
    </div>
  </div>
  <div class="hero-oeuvre" data-iris-centre>
    <div class="feuille hero-feuille" data-effet="lavis">
      ${c.media({ nom: o1.nom, alt: o1.alt, priorite: true, classe: 'hero-media', sizes: '(max-width: 760px) 92vw, 54vw', ratio: o1.ratio })}
    </div>
    <p class="hero-legende" data-anime="gsap">${c.t('accueil.hero.legende')}</p>
  </div>
</section>

<section class="lumiere conteneur" id="lumiere">
  <div class="lumiere-texte">
    <h2 data-anime="lignes">${c.t('accueil.lumiere.titre')}</h2>
    <blockquote data-anime><p>«&nbsp;${c.t('accueil.lumiere.citation')}&nbsp;»</p></blockquote>
    <svg class="trait-pinceau" viewBox="0 0 420 26" aria-hidden="true" focusable="false" data-fx="trace"><path d="M4 16 C 70 6, 140 22, 210 13 S 340 6, 416 15"/><path d="M30 21 C 120 15, 220 24, 330 18" opacity=".5"/></svg>
    <p data-anime>${c.t('accueil.lumiere.texte')}</p>
    <p data-anime>${c.lien('l-artiste', { classe: 'lien-fleche', texte: c.t('accueil.lumiere.lien') })}</p>
  </div>
  ${c.media({ nom: 'photo-chevalet', alt: c.donnees.images['photo-chevalet']?.alt || '', classe: 'lumiere-photo', sizes: '(max-width: 760px) 92vw, 46vw', legende: c.t('accueil.lumiere.legende'), attrs: 'data-fx="parallaxe"' })}
</section>

${maree(c)}

<section class="salles" id="salles">
  <div class="conteneur salles-tete">
    <h2 data-anime="lignes">${c.t('accueil.salles.titre')}</h2>
    <p data-anime>${c.t('accueil.salles.texte')}</p>
  </div>
  <ul class="conteneur salles-liste" data-effet="distribution">
    ${Object.entries(SALLES).map(([id, num]) => {
      const o = oeuvre(c, num);
      const n = c.donnees.oeuvres.oeuvres.filter((x) => x.salle === id).length;
      return html`<li class="salle-carte salle-carte--${id}">
        <a href="${c.url('aquarelles', id)}" data-libelle="${c.libelle('aquarelles')}">
          <span class="feuille salle-feuille">${c.media({ nom: o.nom, alt: '', sizes: '(max-width: 760px) 80vw, 22vw', classe: 'salle-media', ratio: o.ratio })}</span>
          <span class="salle-nom">${salleNom(c, id)}</span>
          <span class="salle-compte">${n} aquarelles</span>
        </a>
      </li>`;
    })}
  </ul>
</section>

<section class="barbatre" id="barbatre">
  <div class="conteneur barbatre-grille">
    <div class="barbatre-texte">
      <h2 data-anime="lignes">${c.t('accueil.barbatre.titre')}</h2>
      <p data-anime>${c.t('accueil.barbatre.texte')}</p>
      <p class="barbatre-compte" data-anime><span class="barbatre-chiffre" data-compteur="18">18</span> ${c.t('accueil.barbatre.compte')}</p>
      <p data-anime>${c.lien('expositions', { classe: 'lien-fleche', texte: c.t('accueil.barbatre.lien') })}</p>
    </div>
    <div class="barbatre-fiche" data-anime>
      <p class="barbatre-surtitre">${c.t('accueil.barbatre.derniere')} <span class="pastille">${c.t('accueil.barbatre.statut')}</span></p>
      <p class="barbatre-dates">${c.t('accueil.barbatre.dates')}</p>
      <p>${c.t('accueil.barbatre.lieu')}<br>${c.t('accueil.barbatre.horaires')}</p>
      <p class="barbatre-prochaine">${c.t('accueil.barbatre.prochaine')}</p>
    </div>
    <div class="barbatre-affiches" data-effet="fil-a-linge" aria-label="Affiches des expositions">
      <svg class="fil" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M0 8 Q 200 40 400 8"/></svg>
      ${['2024', '2025', '2026'].map((a) => html`<a class="affiche" href="${c.url('expositions', 'expo-' + a)}" data-libelle="${c.libelle('expositions')}" aria-label="Exposition ${a}"><span class="pince" aria-hidden="true"></span>${c.media({ nom: 'affiche-' + a, alt: `Affiche de l'exposition de Barbâtre ${a}`, sizes: '160px', classe: 'affiche-media' })}</a>`)}
    </div>
  </div>
</section>

<section class="fin-accueil" id="fin">
  ${c.media({ nom: 'photo-estran-soleil', alt: c.s('accueil.fin.alt'), classe: 'fin-fond', sizes: '100vw', attrs: 'data-fx="parallaxe"' })}
  <div class="fin-contenu conteneur">
    <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>${c.lien('contact', { classe: 'bouton bouton--clair', texte: c.t('accueil.fin.action') })}${c.lien('aquarelles', { classe: 'bouton bouton--contour', texte: c.t('accueil.fin.voir') })}</p>
  </div>
</section>
`;
};

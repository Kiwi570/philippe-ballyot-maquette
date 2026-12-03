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
    <path fill="none" stroke="#ffffff" stroke-width="3" opacity=".5" d="M700 700 h 160 M1300 760 h 220 M1900 720 h 140 M2500 790 h 260 M3100 712 h 180 M3700 770 h 200 M4300 730 h 160 M4900 800 h 240 M5500 716 h 160"/>
  </g>
</svg>`);

function maree(c) {
  const cartes = MAREE.map((num, i) => {
    const o = oeuvre(c, num);
    return html`<figure class="maree-carte maree-carte--${o.orientation}" data-balise="${i}">
      <div class="maree-feuille">${c.media({ nom: o.nom, alt: o.alt, sizes: '(max-width: 760px) 84vw, 46vw', classe: 'maree-oeuvre', ratio: o.ratio })}</div>
      <figcaption><span class="maree-num">N° ${o.num} · ${o.titre}</span><span class="maree-salle">${salleNom(c, o.salle)}</span></figcaption>
    </figure>`;
  });
  return html`<section class="maree" id="maree" data-moment data-effet="maree" data-scene data-entete-cache aria-labelledby="maree-titre">
  <div class="maree-cadre" data-collant>
    <div class="maree-piste">
      <img class="maree-pano" src="/assets/images/maree-pano-5900.webp" srcset="/assets/images/maree-pano-3933.webp 3933w, /assets/images/maree-pano-5900.webp 5900w" sizes="656vh" width="5900" height="900" alt="" loading="lazy" decoding="async">
      ${eau}
    </div>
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
      <span class="maree-route-ligne"><span class="maree-route-balises">${brut(MAREE.map(() => '<i></i>').join(''))}</span><span class="maree-route-point"></span></span>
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
  <ul class="conteneur salles-liste" data-anime="cascade">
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
      <p class="barbatre-compte" data-anime><span class="barbatre-chiffre">18</span> ${c.t('accueil.barbatre.compte')}</p>
      <p data-anime>${c.lien('expositions', { classe: 'lien-fleche', texte: c.t('accueil.barbatre.lien') })}</p>
    </div>
    <div class="barbatre-fiche" data-anime>
      <p class="barbatre-surtitre">${c.t('accueil.barbatre.derniere')} <span class="pastille">${c.t('accueil.barbatre.statut')}</span></p>
      <p class="barbatre-dates">${c.t('accueil.barbatre.dates')}</p>
      <p>${c.t('accueil.barbatre.lieu')}<br>${c.t('accueil.barbatre.horaires')}</p>
      <p class="barbatre-prochaine">${c.t('accueil.barbatre.prochaine')}</p>
    </div>
    <div class="barbatre-affiches" data-anime="cascade" aria-label="Affiches des expositions">
      ${['2024', '2025', '2026'].map((a) => html`<a class="affiche" href="${c.url('expositions', 'expo-' + a)}" data-libelle="${c.libelle('expositions')}" aria-label="Exposition ${a}">${c.media({ nom: 'affiche-' + a, alt: `Affiche de l'exposition de Barbâtre ${a}`, sizes: '160px', classe: 'affiche-media' })}</a>`)}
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

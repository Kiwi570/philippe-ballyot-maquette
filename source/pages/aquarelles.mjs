/* Aquarelles : ouverture « grand titre sur le papier » (bord déchiré), sommaire des cinq salles qui suit la lecture,
   les œuvres entières sur leur passe-partout, visionneuse avec loupe et lien propre à chaque œuvre (#oeuvre-NN). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'aquarelles', fichier: 'aquarelles', imagePartage: 'aquarelle-02-1280.webp' };

export default (c) => {
  const { salles, oeuvres } = c.donnees.oeuvres;
  return html`
<section class="galerie-tete" id="debut">
  ${c.media({ nom: 'grok/papier', alt: '', classe: 'galerie-tete-papier', sizes: '100vw', priorite: true, attrs: 'data-effet="dechirure"' })}
  <div class="conteneur galerie-tete-texte" data-iris-centre>
    <h1 data-anime="lignes">${c.t('aquarelles.titre')}</h1>
    <p data-anime>${c.t('aquarelles.texte')}</p>
    <p class="galerie-tete-actions" data-anime>${c.lien('contact', { params: 'sujet=aquarelle', classe: 'bouton', texte: c.t('aquarelles.demander'), attrs: 'data-action-principale' })}<span class="galerie-tete-info" data-info-cle>${c.t('aquarelles.info')}</span></p>
  </div>
</section>

<nav class="salles-nav" data-sommaire aria-label="${c.s('aquarelles.salles')}">
  <ul class="conteneur">${salles.map((s) => html`<li><a href="#${s.id}" data-sans-transition>${s.nom} <span>${oeuvres.filter((o) => o.salle === s.id).length}</span></a></li>`)}</ul>
</nav>

${salles.map((s, i) => html`<section class="salle salle--${i % 2 ? 'sable' : 'papier'}" id="${s.id}" aria-labelledby="titre-${s.id}">
  <div class="conteneur salle-tete">
    <h2 id="titre-${s.id}" data-anime="lignes">${s.nom}</h2>
    <p data-anime>${c.t(`aquarelles.intro.${s.id}`)}</p>
  </div>
  <ul class="conteneur oeuvres">
    ${oeuvres.filter((o) => o.salle === s.id).map((o) => html`<li class="oeuvre oeuvre--${o.orientation}" id="oeuvre-${o.num}">
      <a class="oeuvre-lien" href="#oeuvre-${o.num}" data-sans-transition data-anime data-visionneuse="${o.num}" aria-label="Agrandir l'aquarelle n° ${o.num}, ${o.titre}">
        <span class="feuille oeuvre-feuille">${c.media({ nom: o.nom, alt: o.alt, sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 45vw, 30vw', classe: 'oeuvre-media', ratio: o.ratio })}</span>
      </a>
      <p class="oeuvre-titre"><span>N° ${o.num} · ${o.titre}</span><span class="oeuvre-prix" data-prix>${c.t('aquarelles.prix')}</span></p>
    </li>`)}
  </ul>
</section>`)}

<section class="galerie-fin conteneur" id="fin">
  <div>
    <h2 data-anime="lignes">${c.t('aquarelles.fin.titre')}</h2>
    <p data-anime>${c.t('aquarelles.fin.texte')}</p>
  </div>
  <p class="galerie-fin-actions" data-anime>${c.lien('contact', { params: 'sujet=aquarelle', classe: 'bouton', texte: c.t('aquarelles.demander') })}<span class="galerie-fin-email">${c.site.contact.email}</span></p>
</section>

<div class="visionneuse" data-visionneuse-fenetre data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('aquarelles.visionneuse')}" hidden>
  <div class="visionneuse-scene">
    <figure class="visionneuse-figure">
      <div class="visionneuse-cadre" data-loupe-zone><span class="visionneuse-loupe" aria-hidden="true" data-audit-ignorer></span></div>
      <figcaption class="visionneuse-legende"><span class="visionneuse-titre"></span><span class="visionneuse-salle"></span></figcaption>
    </figure>
    <div class="visionneuse-actions">
      <a class="bouton visionneuse-demander" href="${c.url('contact', '', 'sujet=aquarelle')}" data-libelle="${c.libelle('contact')}">${c.t('aquarelles.demanderCelle')}</a>
      <p class="visionneuse-aide">${c.t('aquarelles.aide')}</p>
    </div>
  </div>
  <button type="button" class="visionneuse-bouton visionneuse-prec" data-prec aria-label="${c.s('aquarelles.precedente')}">←</button>
  <button type="button" class="visionneuse-bouton visionneuse-suiv" data-suiv aria-label="${c.s('aquarelles.suivante')}">→</button>
  <button type="button" class="visionneuse-bouton visionneuse-fermer" data-fermer aria-label="${c.s('aquarelles.fermer')}">✕</button>
</div>
<script type="application/json" id="oeuvres-donnees">${brut(JSON.stringify(oeuvres.map((o) => ({ num: o.num, titre: o.titre, src: `/assets/images/${o.nom}-${Math.max(...c.donnees.images[o.nom].largeurs)}.webp`, alt: o.alt, salle: salles.find((s) => s.id === o.salle).nom }))).replace(/</g, '\\u003c'))}</script>
`;
};

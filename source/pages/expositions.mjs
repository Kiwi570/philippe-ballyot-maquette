/* Expositions : ouverture « la date en très grand » (2026, terminée, affiche en vignette), prochaine exposition,
   frise de 2026 à 2008 (dates, salle, horaires, affiche qui s'ouvre), les trois salles de Barbâtre, bande courte. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'expositions', fichier: 'expositions', imagePartage: 'affiche-2026-1200.webp' };

export default (c) => {
  const expos = c.donnees.expositions.expositions;
  const d = expos[0];
  return html`
<section class="expo-tete" id="debut">
  <div class="conteneur expo-tete-grille">
    <div class="expo-tete-texte">
      <p class="surtitre masque-ecran-bas" data-anime>${c.t('expos.surtitre')}</p>
      <h1 data-anime="lignes">${c.t('expos.titre')}</h1>
      <p class="masque-ecran-bas" data-anime>${c.t('expos.texte')}</p>
      <p class="expo-tete-actions" data-anime>${c.lien('contact', { params: 'sujet=exposition', classe: 'bouton', texte: c.t('expos.prevenir'), attrs: 'data-action-principale' })}<span class="expo-prochaine" data-info-cle>${c.t('expos.prochaine')}</span></p>
    </div>
    <div class="expo-date" data-iris-centre>
      <p class="expo-date-annee" aria-hidden="true" data-effet="annee">2026</p>
      <div class="expo-date-fiche" data-anime>
        <p class="expo-date-statut"><span class="pastille">${c.t('expos.terminee')}</span></p>
        <p class="expo-date-jours">${c.t('expos.derniereDates')}</p>
        <p>${c.t('expos.derniereLieu')}<br>${d.horaires}</p>
      </div>
      <a class="affiche expo-date-affiche" href="/assets/images/affiche-2026-${Math.max(...c.donnees.images['affiche-2026'].largeurs)}.webp" data-sans-transition data-affiche="2026" aria-label="${c.s('expos.voirAffiche')} 2026">${c.media({ nom: 'affiche-2026', alt: "Affiche de l'exposition de Barbâtre 2026", sizes: '200px', classe: 'affiche-media', priorite: true })}</a>
    </div>
  </div>
</section>

<section class="frise" id="frise">
  <div class="conteneur frise-tete">
    <h2 data-anime="lignes">${c.t('expos.frise.titre')}</h2>
    <p data-anime>${c.t('expos.frise.texte')}</p>
  </div>
  <ol class="conteneur frise-liste">
    ${expos.map((e) => html`<li class="frise-annee" id="expo-${e.annee}">
      <p class="frise-an" data-anime>${String(e.annee)}</p>
      <div class="frise-infos" data-anime>
        <p class="frise-dates">${e.dates} ${String(e.annee)}</p>
        <p class="frise-lieu">${e.lieu}</p>
        ${e.horaires ? html`<p class="frise-horaires">${e.horaires}</p>` : ''}
        ${e.titre || e.note ? html`<p class="frise-note">${[e.titre ? `« ${e.titre} »` : '', e.note].filter(Boolean).join(' · ')}</p>` : ''}
      </div>
      <a class="affiche frise-affiche" href="/assets/images/affiche-${e.annee}-${Math.max(...c.donnees.images['affiche-' + e.annee].largeurs)}.webp" data-sans-transition data-affiche="${String(e.annee)}" aria-label="${c.s('expos.voirAffiche')} ${String(e.annee)}">${c.media({ nom: 'affiche-' + e.annee, alt: `Affiche de l'exposition de Barbâtre ${e.annee}`, sizes: '120px', classe: 'affiche-media' })}</a>
    </li>`)}
  </ol>
</section>

<section class="salles-barbatre" id="salles">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('expos.salles.titre')}</h2>
    <ul class="salles-barbatre-liste" data-anime="cascade">
      ${['bourguignottes', 'noures', 'oceane'].map((k) => html`<li class="salle-lieu"><p class="salle-lieu-nom">${c.t(`expos.salles.${k}.nom`)}</p><p>${c.t(`expos.salles.${k}.adresse`)}</p><p class="salle-lieu-annees">${c.t(`expos.salles.${k}.annees`)}</p></li>`)}
    </ul>
    <p class="salles-barbatre-note" data-anime>${c.t('expos.salles.paris')}</p>
  </div>
</section>

<section class="bande-fin bande-fin--sable" id="fin">
  <div class="conteneur bande-fin-grille">
    <p class="bande-fin-texte" data-anime>${c.t('expos.fin.texte')}</p>
    <p class="bande-fin-actions" data-anime>${c.lien('contact', { params: 'sujet=exposition', classe: 'bouton', texte: c.t('expos.prevenir') })}${c.lien('aquarelles', { classe: 'lien-fleche', texte: c.t('commun.voirAquarelles') })}</p>
  </div>
</section>

<div class="visionneuse visionneuse--affiche" data-affiche-fenetre data-recouvrement role="dialog" aria-modal="true" aria-label="${c.s('expos.voirAffiche')}" hidden>
  <div class="visionneuse-scene"><figure class="visionneuse-figure"><div class="visionneuse-cadre"></div><figcaption class="visionneuse-legende"><span class="visionneuse-titre"></span></figcaption></figure></div>
  <button type="button" class="visionneuse-bouton visionneuse-fermer" data-fermer aria-label="${c.s('aquarelles.fermer')}">✕</button>
</div>
`;
};

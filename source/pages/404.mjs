/* Page 404 : le chevalet vide sur le ponton, partie avec la marée. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/chevalet-vide', alt: c.donnees.images['grok/chevalet-vide']?.alt || '', priorite: true, classe: 'introuvable-fond', sizes: '100vw', attrs: 'data-iris-centre' })}
  <div class="introuvable-texte conteneur">
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}<span data-info-cle>${c.lien('aquarelles', { classe: 'lien-fleche', texte: c.t('commun.voirAquarelles') })}</span></p>
  </div>
</section>
`;

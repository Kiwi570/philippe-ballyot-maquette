/* L'artiste : ouverture plein cadre sur la photo du chevalet face au port, l'autodidacte en grande citation,
   les lieux qu'il peint, son île en photos (mosaïque), puis une bande courte vers les aquarelles. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'l-artiste', fichier: 'l-artiste', imagePartage: 'photo-chevalet-1280.webp' };

const PHOTOS = ['photo-cheval', 'photo-bateau', 'photo-balise', 'photo-marais', 'photo-cabines', 'photo-goelands', 'photo-poteaux', 'photo-ponton', 'photo-epaves', 'photo-herbes', 'photo-estran-or', 'photo-envol'];

export default (c) => html`
<section class="artiste-tete" id="debut">
  ${c.media({ nom: 'photo-chevalet', alt: c.donnees.images['photo-chevalet'].alt, priorite: true, classe: 'artiste-tete-fond', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
  <div class="conteneur artiste-tete-texte" data-iris-centre>
    <p class="surtitre" data-anime>${c.t('artiste.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('artiste.titre')}</h1>
    <p class="artiste-tete-intro" data-anime>${c.t('artiste.texte')}</p>
    <p class="artiste-tete-actions" data-anime>${c.lien('aquarelles', { classe: 'bouton bouton--clair', texte: c.t('commun.voirAquarelles'), attrs: 'data-action-principale' })}<span data-info-cle>${c.t('artiste.info')}</span></p>
  </div>
</section>

<section class="autodidacte conteneur" id="autodidacte">
  <blockquote class="autodidacte-citation" data-anime="mots"><p>«&nbsp;${c.t('artiste.citation')}&nbsp;»</p></blockquote>
  <div class="autodidacte-texte">
    <h2 data-anime="lignes">${c.t('artiste.autodidacte.titre')}</h2>
    <p data-anime>${c.t('artiste.autodidacte.texte1')}</p>
    <p data-anime>${c.t('artiste.autodidacte.texte2')}</p>
  </div>
</section>

<section class="lieux" id="lieux">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('artiste.lieux.titre')}</h2>
    <ol class="lieux-liste" data-anime="cascade">
      ${['atelier', 'motif', 'yvelines', 'noirmoutier'].map((k) => html`<li class="lieu lieu--${k}"><span class="lieu-nom">${c.t(`artiste.lieux.${k}.nom`)}</span><span class="lieu-texte">${c.t(`artiste.lieux.${k}.texte`)}</span></li>`)}
    </ol>
  </div>
</section>

<section class="ile-photos" id="photos">
  <div class="conteneur ile-photos-tete">
    <h2 data-anime="lignes">${c.t('artiste.photos.titre')}</h2>
    <p data-anime>${c.t('artiste.photos.texte')}</p>
  </div>
  <ul class="mosaique" data-anime="cascade">
    ${PHOTOS.map((n, i) => html`<li class="mosaique-case mosaique-case--${i}">${c.media({ nom: n, alt: c.donnees.images[n].alt, sizes: '(max-width: 760px) 92vw, 33vw', classe: 'mosaique-media' })}</li>`)}
  </ul>
</section>

<section class="bande-fin" id="fin">
  <div class="conteneur bande-fin-grille">
    <p class="bande-fin-texte" data-anime>${c.t('artiste.fin.texte')}</p>
    <p class="bande-fin-actions" data-anime>${c.lien('aquarelles', { classe: 'bouton', texte: c.t('artiste.fin.action') })}${c.lien('expositions', { classe: 'lien-fleche', texte: c.t('artiste.fin.expo') })}</p>
  </div>
</section>
`;

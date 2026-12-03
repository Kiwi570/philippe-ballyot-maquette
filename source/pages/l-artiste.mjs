/* L'artiste : ouverture plein cadre sur la photo du chevalet face au port, l'autodidacte en grande citation,
   les lieux qu'il peint, son île en photos (mosaïque), puis une bande courte vers les aquarelles. */
import { html, brut } from '../../outils/gabarit.mjs';

const ICONES = {"atelier": "<path d=\"M30 6 L12 58 M30 6 L48 58 M30 6 L30 52 M8 22 L52 22 L52 44 L8 44 Z M16 30 C 24 26, 34 36, 44 30\"/>", "motif": "<circle cx=\"30\" cy=\"24\" r=\"10\"/><path d=\"M30 4 L30 9 M30 39 L30 44 M10 24 L15 24 M45 24 L50 24 M16 10 L19 13 M41 35 L44 38 M44 10 L41 13 M19 35 L16 38 M6 54 C 18 48, 28 58, 40 52 S 52 50, 56 54\"/>", "yvelines": "<path d=\"M30 58 L30 34 M30 34 C 14 34, 10 22, 18 14 C 20 6, 34 2, 40 10 C 50 12, 52 26, 42 32 C 38 34, 34 34, 30 34 M22 58 L38 58\"/>", "noirmoutier": "<path d=\"M30 8 L30 48 M22 22 L38 22 L38 30 L22 30 Z M30 8 L25 14 L35 14 Z M30 48 L20 58 M30 48 L40 58 M4 52 C 14 48, 22 56, 32 52 S 50 48, 58 52\"/>"};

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
    <ol class="lieux-liste">
      ${['atelier', 'motif', 'yvelines', 'noirmoutier'].map((k) => html`<li class="lieu lieu--${k}">${brut(`<svg class="lieu-icone" viewBox="0 0 60 62" aria-hidden="true" focusable="false" data-fx="trace">${ICONES[k]}</svg>`)}<span class="lieu-nom" data-anime>${c.t(`artiste.lieux.${k}.nom`)}</span><span class="lieu-texte" data-anime>${c.t(`artiste.lieux.${k}.texte`)}</span></li>`)}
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

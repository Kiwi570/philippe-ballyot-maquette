/* Contact : ouverture scindée (formulaire d'abord, table d'atelier à côté), e-mail en clair,
   carte de l'île dessinée avec Barbâtre et le passage du Gois. Formulaire simulé, prérempli par l'adresse (?sujet=aquarelle&oeuvre=01). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/atelier-table-1280.webp' };



export default (c) => {
  const oeuvres = c.donnees.oeuvres.oeuvres;
  return html`
<section class="contact-tete" id="debut">
  <div class="contact-tete-texte">
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="masque-ecran-tres-bas" data-anime>${c.t('contact.texte')}</p>
    <p class="contact-email" data-anime data-info-cle>${c.t('commun.email')}&nbsp;: <a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    <p data-anime><a class="bouton" href="#formulaire" data-sans-transition data-action-principale>${c.t('contact.ecrireIci')}</a></p>
  </div>
  ${c.media({ nom: 'grok/atelier-table', alt: c.donnees.images['grok/atelier-table'].alt, priorite: true, classe: 'contact-tete-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="zoom" data-fx-force="6"' })}
</section>

<section class="contact-corps conteneur" id="formulaire">
  <form data-formulaire class="formulaire" action="#" novalidate>
    <h2 data-anime="lignes">${c.t('contact.formulaire.titre')}</h2>
    <div class="champ"><label for="f-sujet">${c.t('contact.formulaire.sujet')}</label>
      <select id="f-sujet" name="sujet">
        <option value="aquarelle">${c.t('contact.formulaire.sujetAquarelle')}</option>
        <option value="exposition">${c.t('contact.formulaire.sujetExpo')}</option>
        <option value="autre">${c.t('contact.formulaire.sujetAutre')}</option>
      </select></div>
    <div class="champ"><label for="f-oeuvre">${c.t('contact.formulaire.oeuvre')}</label>
      <select id="f-oeuvre" name="oeuvre">
        <option value="">${c.t('contact.formulaire.oeuvreAucune')}</option>
        ${oeuvres.map((o) => html`<option value="${o.num}">N° ${o.num} · ${o.titre}</option>`)}
      </select></div>
    <div class="champ-rangee">
      <div class="champ"><label for="f-nom">${c.t('contact.formulaire.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="f-email">${c.t('contact.formulaire.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
    </div>
    <div class="champ"><label for="f-message">${c.t('contact.formulaire.message')}</label><textarea id="f-message" name="message" rows="5" required></textarea></div>
    <p class="mention-donnees">${c.t('contact.formulaire.donnees')}</p>
    <button type="submit" class="bouton">${c.t('contact.formulaire.envoyer')}</button>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
    <div class="bateau-eau" data-effet="bateau" aria-hidden="true">
      <svg class="bateau" viewBox="0 0 80 48" focusable="false"><path d="M6 30 L74 30 L60 44 L20 44 Z" fill="#f7f4ee" stroke="#16344a" stroke-width="2"/><path d="M40 4 L40 30 M40 4 L60 28 L40 28 M40 8 L24 28 L40 28" fill="#ffffff" stroke="#16344a" stroke-width="2" stroke-linejoin="round"/></svg>
      <svg class="vaguelettes" viewBox="0 0 400 20" preserveAspectRatio="none" focusable="false"><path d="M0 10 Q 25 2 50 10 T 100 10 T 150 10 T 200 10 T 250 10 T 300 10 T 350 10 T 400 10 L 400 20 L 0 20 Z"/></svg>
    </div>
  </form>
  <aside class="rencontre">
    <h2 data-anime="lignes">${c.t('contact.rencontre.titre')}</h2>
    ${c.media({ nom: 'barbatre-dessin', alt: c.s('contact.rencontre.alt'), classe: 'rencontre-dessin', sizes: '(max-width: 760px) 92vw, 34vw', legende: c.t('contact.rencontre.legende'), attrs: 'data-anime="rideau"' })}
    <p data-anime>${c.t('contact.rencontre.texte')}</p>
    <p data-anime>${c.lien('expositions', { classe: 'lien-fleche', texte: c.t('contact.rencontre.lien') })}</p>
  </aside>
</section>
`;
};

# Philippe Ballyot · maquette du site (v1)

Maquette du site de Philippe Ballyot, peintre aquarelliste (île de Noirmoutier), d'après le site actuel https://ballyot.wixsite.com/aquarelles.
Adresse de la maquette : https://philippe-ballyot-maquette.vercel.app

Direction « Marée basse » : papier clair, bleu de Prusse, Castoro et Albert Sans. Moment de l'accueil : le passage du Gois à marée basse, neuf balises-refuges, une aquarelle à chaque balise, jusqu'à Barbâtre.

## Pages

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | Aquarelle n° 01 en lavis, trente ans de lumière, Marée basse (le moment), cinq salles, Barbâtre, appel final |
| Aquarelles | `/aquarelles` | 36 aquarelles en cinq salles, visionneuse avec loupe, lien propre à chaque œuvre (`/aquarelles#oeuvre-07`) |
| L'artiste | `/l-artiste` | Autodidacte, où il peint, son île en photos |
| Expositions | `/expositions` | 2026 (terminée), frise de 2008 à 2026 avec les affiches, les salles de Barbâtre |
| Contact | `/contact` | Formulaire simulé, prérempli par l'adresse (`/contact?sujet=aquarelle&oeuvre=07`) |
| 404 | `/404` | Chevalet vide sur un ponton |

Pages du site actuel non reprises en v1 (disponibles en v2 si l'artiste le souhaite) : **Photos** (ses photos sont reprises sur la page L'artiste), **Vidéo** (contenu chargé par Wix, illisible depuis la maquette : à fournir), **Actualité** (reprise dans l'accueil et la page Expositions).

## À fournir par l'artiste (à compléter)

**Mentions légales et confidentialité**
- Mentions légales : nom de l'éditeur (Philippe Ballyot), adresse, directeur de la publication ; SIRET si l'activité est déclarée. À compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse vérifiée le 3 décembre 2026 dans les documents de Vercel ; à revérifier à la mise en ligne).
- Politique de confidentialité (RGPD) : données du formulaire de contact, finalité, durée de conservation, droits. À compléter.
- Crédits : « Illustration générée » pour les quatre images créées par intelligence artificielle (table d'atelier, papier, chevalet vide) ; le panorama du Gois et le dessin de Barbâtre sont dessinés en code. À garder sur le site final.

**Œuvres** (retiré ou remplacé faute d'information)
- Les 36 aquarelles n'ont pas de titre sur le site actuel : la maquette les numérote (n° 01 à 36) avec une courte description de ce qu'on voit (« Voiles rouges »). À fournir : vrais titres, dimensions, année, disponibilité, prix (affiché « Prix sur demande »).
- Une aquarelle (coucher de soleil avec une balise, page Aquarelles du site actuel) est écartée : sa photo est floue. À rephotographier.
- Une aquarelle avec le texte « Couleurs de Noirmoutier » (page Présentation) n'est pas reprise : à confirmer s'il s'agit d'une œuvre ou d'une affiche.

**Expositions** (lues sur les affiches)
- Exposition 2016 : absente du site actuel. À confirmer.
- Horaires de 2008, 2009 et 2020 : illisibles ou trop détaillés sur les affiches, non affichés.
- Nom complet de la seconde co-exposante de 2014 (« Brigitte … »), illisible : l'année est indiquée « exposition collective ».
- Prochaine exposition (été 2027) : la page affiche « pas encore annoncée ».
- Expositions en région parisienne : le site actuel les mentionne sans détail. À fournir pour les ajouter à la frise.

**L'artiste**
- Pas de portrait de l'artiste dans le site actuel : une photo de lui, au chevalet si possible, renforcerait la page L'artiste.
- Adresse de l'atelier ou téléphone : non affichés (seul l'e-mail figure sur le site actuel).

## Ce qu'il faudra retirer à la mise en ligne définitive

- La consigne `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`).
- Le formulaire simulé : le brancher sur un vrai envoi (ou le remplacer par le lien e-mail).
- Les mentions « à compléter » du pied de page, remplacées par les vraies pages.
- À garder : la mention « Illustration générée » sur les images créées par IA.

## Modifier la maquette

- Textes : `donnees/textes/fr.json` ; œuvres : `donnees/oeuvres.json` ; expositions : `donnees/expositions.json`.
- Pages : `source/pages/*.mjs`, puis `node outils/generer.mjs` (ne jamais modifier les `.html` à la main).
- Images : `plan-images.json`, puis le pipeline d'images de la bibliothèque (`produire.mjs`). Les images d'origine du site actuel ne sont pas dans le zip (45 Mo) : elles sont dans `~/Downloads/philippe-ballyot-recu/`, à copier dans `recu/site/philippe-ballyot-recu/` avant de relancer `produire.mjs`.
- Panorama du Gois : `node outils/maree-pano.mjs`.
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/`).

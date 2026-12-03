# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 16:02:47 · 11 min · 4 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /aquarelles,/l-artiste,/expositions,/contact

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261203-145159-rapide-cible` · version ?v=1
- Échecs : **12**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (24), films d’ouverture (8), films de transition (8), bords de l’écran (4), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens vers la page en cours (4), changements de hauteur (4), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (3), vitesse (4), captures (1)

## Échecs

### image de partage (5)

- **image de partage** — `aquarelles.html` — fichier introuvable : /assets/partage/aquarelles-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `expositions.html` — fichier introuvable : /assets/partage/expositions-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `l-artiste.html` — fichier introuvable : /assets/partage/l-artiste-fr.jpg

### image non chargée (2)

- **image non chargée** — `/aquarelles` — div.visionneuse-scene > figure.visionneuse-figure > div.visionneuse-cadre > img.visionneuse-image _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **image non chargée** — `/expositions` — div.visionneuse-scene > figure.visionneuse-figure > div.visionneuse-cadre > img.visionneuse-image _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.contact-tete-texte > p:nth-of-type(3) > a.bouton « Lui écrire ici » _(844×390 normal)_
- **premier écran : bouton principal hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > a.bouton.bouton--clair « Voir les aquarelles » _(390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/contact` — section#formulaire > aside.rencontre > figure.media.rencontre-dessin > figcaption.media-legende « Barbâtre, au bout du passage du Gois (dessin) » — avec section#formulaire > aside.rencontre > p:nth-of-type(1) « Ses expositions ont lieu à Barbâtre, en été. La de » _(390×844 normal, 390×844 sansJs, 844×390 normal, 1366×768 normal, 320×568 sansJs, 390×844 sansWebgl)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/expositions` — div.conteneur.expo-tete-grille > div.expo-date:nth-of-type(2) > div.expo-date-fiche > p.expo-date-prochaine:nth-of-type(4) « Prochaine exposition : pas encore annoncée. » _(390×844 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > span « Plus de trente ans d'île » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/aquarelles` — section#debut > figure.media.galerie-tete-papier > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.contact-tete-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (6)

- **section sans visuel** — `/aquarelles` — section#fin « Une aquarelle vous plaît ? Notez son numéro et écr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/expositions` — section#salles « Les salles de Barbâtre Salle des Bourguignottes L' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/expositions` — section#fin « Les dates de la prochaine exposition seront annonc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/l-artiste` — section#autodidacte « « J'ai toujours eu du plaisir à dessiner et peindr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/l-artiste` — section#lieux « Où il peint À l'atelier Là où il travaille ses aqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/l-artiste` — section#fin « Trente-six aquarelles de l'île, rangées en cinq sa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### typographie française (2)

- **typographie française** — `/contact` — section#debut > div.contact-tete-texte > p.contact-email:nth-of-type(2) « E-mail : ballyot@yahoo.fr » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/l-artiste` — section#autodidacte > blockquote.autodidacte-citation > p « « J'ai toujours eu du plaisir à dessiner et peindr » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/aquarelles` — à 71 ms (différence 51 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/l-artiste` — à 150 ms (différence 25 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/l-artiste` — à 68 ms (différence 23 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### lien vers la page en cours (1)

- **lien vers la page en cours** — `/expositions` — adresse non mise à jour ( au lieu de #expo-2026)

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/l-artiste` — écran différent à la même position après rechargement (5.9 %), voir comparaisons/rechargement-l-artiste-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 30 min de travail pour 65 min de budget, 9 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /aquarelles, /contact, /expositions, /l-artiste.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /aquarelles (1366×768) : 2533 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2454 ms depuis le premier octet
- Ouverture /expositions (1366×768) : 2504 ms depuis le premier octet
- Ouverture /l-artiste (1366×768) : 2500 ms depuis le premier octet
- Ouverture /aquarelles (390×844) : 2483 ms depuis le premier octet
- Ouverture /contact (390×844) : 2474 ms depuis le premier octet
- Ouverture /expositions (390×844) : 2483 ms depuis le premier octet
- Ouverture /l-artiste (390×844) : 2516 ms depuis le premier octet
- Bords de l’écran : 339 images d’intro, 14 de voile et 91 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /aquarelles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /expositions : aucune section épinglée ou plein écran.
- Tient dans l'écran /l-artiste : aucune section épinglée ou plein écran.
- Fluidité /aquarelles 1366×768 (molette) : 1 % d'images lentes sur 370, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /expositions 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /l-artiste 1366×768 (molette) : 0 % d'images lentes sur 235, tâche la plus longue 0 ms
- Fluidité /aquarelles 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /expositions 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /l-artiste 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- mouvement /aquarelles 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /expositions 1366×768 : 3 section(s) sur 4 bougent au défilement
- mouvement /l-artiste 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement /aquarelles 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /expositions 390×844 : 3 section(s) sur 4 bougent au défilement
- mouvement /l-artiste 390×844 : 4 section(s) sur 5 bougent au défilement
- Vitesse /aquarelles : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /expositions : 0.43 s de calcul au chargement (téléphone ralenti).
- Vitesse /l-artiste : 0.38 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```

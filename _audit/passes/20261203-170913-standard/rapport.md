# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 18:26:51 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261203-170913-standard` · version ?v=4
- Échecs : **1**
- À regarder : **13**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (8), souris immobile (1), vitesse (5), captures (1)

## Échecs

### débordement horizontal (1)

- **débordement horizontal** — `/` — page large de 374 px — largeurs : 320 à 760 px (12 largeurs) _(balayage 320–1920 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 4 de donnees/site.json

### section sans visuel (6)

- **section sans visuel** — `/aquarelles` — section#fin « Une aquarelle vous plaît ? Notez son numéro et écr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/expositions` — section#salles « Les salles de Barbâtre Salle des Bourguignottes L' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/expositions` — section#fin « Les dates de la prochaine exposition seront annonc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#autodidacte « « J'ai toujours eu du plaisir à dessiner et peindr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#lieux « Où il peint À l'atelier Là où il travaille ses aqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#fin « Trente-six aquarelles de l'île, rangées en cinq sa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### lien vers une ancre : changement brusque (2)

- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 1954 ms (différence 40 %) (films/ancre-1366.png) _(1366×768 film)_
- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 2021 ms (différence 20 %) (films/ancre-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/l-artiste` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-l-artiste-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 5 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/contact` — div.bateau-eau — bateau : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **parcours:menu** : locator.click: Timeout 30000ms exceeded.
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=4
- Audit standard : étapes lourdes sur /, /aquarelles, /contact, /expositions, /l-artiste.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2659 ms depuis le premier octet
- Ouverture /aquarelles (1366×768) : 2552 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2499 ms depuis le premier octet
- Ouverture /expositions (1366×768) : 2493 ms depuis le premier octet
- Ouverture /l-artiste (1366×768) : 2475 ms depuis le premier octet
- Ouverture / (390×844) : 2578 ms depuis le premier octet
- Ouverture /aquarelles (390×844) : 2476 ms depuis le premier octet
- film de l'ouverture /aquarelles 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2468 ms depuis le premier octet
- Ouverture /expositions (390×844) : 2490 ms depuis le premier octet
- film de l'ouverture /expositions 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /l-artiste (390×844) : 2552 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 484 images d’intro, 14 de voile et 129 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /aquarelles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /expositions : aucune section épinglée ou plein écran.
- Tient dans l'écran /l-artiste : aucune section épinglée ou plein écran.
- Fluidité /aquarelles 1366×768 (molette) : 1 % d'images lentes sur 373, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 139, tâche la plus longue 0 ms
- Fluidité /expositions 1366×768 (molette) : 0 % d'images lentes sur 247, tâche la plus longue 0 ms
- Fluidité /l-artiste 1366×768 (molette) : 0 % d'images lentes sur 238, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /aquarelles 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /expositions 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /l-artiste 390×844 (doigt) : 0 % d'images lentes sur 1353, tâche la plus longue 0 ms
- mouvement / 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement /aquarelles 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /expositions 1366×768 : 3 section(s) sur 4 bougent au défilement
- mouvement /l-artiste 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 6 section(s) sur 6 bougent au défilement
- mouvement /aquarelles 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /expositions 390×844 : 3 section(s) sur 4 bougent au défilement
- mouvement /l-artiste 390×844 : 4 section(s) sur 5 bougent au défilement
- Vitesse / : 0.78 s de calcul au chargement (téléphone ralenti).
- Vitesse /aquarelles : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /expositions : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /l-artiste : 0.45 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```

# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 17:41:27 · 6 min · 1 page(s) · audit standard ciblé sur /

## Résumé

- Statut : **11 échec(s)**
- Passe : `20261203-163545-standard-cible` · version ?v=3
- Échecs : **11**
- À regarder : **6**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (11), balayage (1), films d’ouverture (2), films de transition (2), bords de l’écran (2), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (16), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (3), souris immobile (1), vitesse (1), captures (1)

## Échecs

### lien profond (11)

- **lien profond** — `/ → /aquarelles#oeuvre-09` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-04` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-04` — section cachée sous l'en-tête (17 px) _(390×844 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-28` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-28` — section cachée sous l'en-tête (17 px) _(390×844 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-20` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-10` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-03` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-29` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-30` — section cachée sous l'en-tête (16 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /aquarelles#oeuvre-35` — section cachée sous l'en-tête (17 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 3 de donnees/site.json

### lien vers une ancre : changement brusque (3)

- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 2038 ms (différence 40 %) (films/ancre-1366.png) _(1366×768 film)_
- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 2121 ms (différence 20 %) (films/ancre-1366.png) _(1366×768 film)_
- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 1850 ms (différence 46 %) (films/ancre-390.png) _(390×844 film)_

### fluidité (1)

- **fluidité** — `/` — 4 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=3
- Audit standard : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2698 ms depuis le premier octet
- Ouverture / (390×844) : 2657 ms depuis le premier octet
- Bords de l’écran : 123 images d’intro, 8 de voile et 39 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- mouvement / 1366×768 : 6 section(s) sur 6 bougent au défilement
- mouvement / 390×844 : 6 section(s) sur 6 bougent au défilement
- Vitesse / : 0.71 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,parcours
```

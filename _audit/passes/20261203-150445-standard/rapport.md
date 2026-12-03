# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 16:21:24 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261203-150445-standard` · version ?v=1
- Échecs : **6**
- À regarder : **8**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (3), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145159-rapide-cible | rapide | /aquarelles,/l-artiste,/expositions,/contact | toutes | 12 | 16 | 1 | échecs |
| **20261203-150445-standard** (celle-ci) | standard | toutes | toutes | 6 | 8 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/expositions` — div.conteneur.expo-tete-grille > div.expo-tete-texte:nth-of-type(1) > p.expo-tete-actions:nth-of-type(3) > span.expo-prochaine « Prochaine exposition : pas encore annoncée. » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > span « Plus de trente ans d'île » _(1366×768 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > a.bouton.bouton--clair « Voir les aquarelles » _(1366×768 sansJs)_

### lien profond (3)

- **lien profond** — `/ → /expositions#expo-2024` — section cachée sous l'en-tête (7 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /expositions#expo-2025` — section cachée sous l'en-tête (7 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /expositions#expo-2026` — section cachée sous l'en-tête (7 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (6)

- **section sans visuel** — `/aquarelles` — section#fin « Une aquarelle vous plaît ? Notez son numéro et écr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/expositions` — section#salles « Les salles de Barbâtre Salle des Bourguignottes L' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/expositions` — section#fin « Les dates de la prochaine exposition seront annonc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#autodidacte « « J'ai toujours eu du plaisir à dessiner et peindr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#lieux « Où il peint À l'atelier Là où il travaille ses aqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#fin « Trente-six aquarelles de l'île, rangées en cinq sa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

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
- Audit standard : étapes lourdes sur /, /aquarelles, /contact, /expositions, /l-artiste.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2624 ms depuis le premier octet
- Ouverture /aquarelles (1366×768) : 2572 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2504 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /expositions (1366×768) : 2551 ms depuis le premier octet
- Ouverture /l-artiste (1366×768) : 2474 ms depuis le premier octet
- Ouverture / (390×844) : 2661 ms depuis le premier octet
- Ouverture /aquarelles (390×844) : 2520 ms depuis le premier octet
- Ouverture /contact (390×844) : 2487 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /expositions (390×844) : 2481 ms depuis le premier octet
- Ouverture /l-artiste (390×844) : 2531 ms depuis le premier octet
- Bords de l’écran : 475 images d’intro, 20 de voile et 127 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /aquarelles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /expositions : aucune section épinglée ou plein écran.
- Tient dans l'écran /l-artiste : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 434, tâche la plus longue 0 ms
- Fluidité /aquarelles 1366×768 (molette) : 2 % d'images lentes sur 372, tâche la plus longue 65 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 133, tâche la plus longue 0 ms
- Fluidité /expositions 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 0 ms
- Fluidité /l-artiste 1366×768 (molette) : 0 % d'images lentes sur 198, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /aquarelles 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Fluidité /expositions 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /l-artiste 390×844 (doigt) : 0 % d'images lentes sur 1354, tâche la plus longue 0 ms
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
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /aquarelles : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /expositions : 0.39 s de calcul au chargement (téléphone ralenti).
- Vitesse /l-artiste : 0.41 s de calcul au chargement (téléphone ralenti).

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

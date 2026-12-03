# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 18:33:35 · 6 min · 6 page(s) · audit standard (étapes : fichiers, mesures, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261203-172744-standard-partiel` · version ?v=4
- Échecs : **0**
- À regarder : **11**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5)

## Passes de cette version (?v=4)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-170913-standard | standard | toutes | toutes | 1 | 13 | 2 | échecs |
| **20261203-172744-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, parcours | 0 | 11 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 4 de donnees/site.json

### section sans visuel (6)

- **section sans visuel** — `/aquarelles` — section#fin « Une aquarelle vous plaît ? Notez son numéro et écr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/expositions` — section#salles « Les salles de Barbâtre Salle des Bourguignottes L' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/expositions` — section#fin « Les dates de la prochaine exposition seront annonc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#autodidacte « « J'ai toujours eu du plaisir à dessiner et peindr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#lieux « Où il peint À l'atelier Là où il travaille ses aqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/l-artiste` — section#fin « Trente-six aquarelles de l'île, rangées en cinq sa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### lien vers une ancre : changement brusque (2)

- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 1933 ms (différence 40 %) (films/ancre-1366.png) _(1366×768 film)_
- **lien vers une ancre : changement brusque** — `/ → /aquarelles#oeuvre-09` — à 2033 ms (différence 20 %) (films/ancre-1366.png) _(1366×768 film)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/l-artiste` — écran différent à la même position après rechargement (6.3 %), voir comparaisons/rechargement-l-artiste-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=4
- Audit standard : étapes lourdes sur /, /aquarelles, /contact, /expositions, /l-artiste.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`

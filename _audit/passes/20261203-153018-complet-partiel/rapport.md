# Rapport d’audit

Projet : `philippe-ballyot-maquette` · 03/12/2026 16:36:02 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261203-153018-complet-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261203-145159-rapide-cible | rapide | /aquarelles,/l-artiste,/expositions,/contact | toutes | 12 | 16 | 1 | échecs |
| 20261203-150445-standard | standard | toutes | toutes | 6 | 8 | 1 | échecs |
| 20261203-152249-standard-partiel | standard | toutes | fichiers, mesures, parcours | 0 | 8 | 0 | complet |
| **20261203-153018-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 2 | 6 | 0 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > a.bouton.bouton--clair « Voir les aquarelles » _(2560×1440 normal, 2560×1440 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/l-artiste` — section#debut > div.conteneur.artiste-tete-texte > p.artiste-tete-actions:nth-of-type(3) > span « Plus de trente ans d'île » _(2560×1440 normal, 2560×1440 sansWebgl)_

## À regarder

### section sans visuel (6)

- **section sans visuel** — `/aquarelles` — section#fin « Une aquarelle vous plaît ? Notez son numéro et écr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/expositions` — section#salles « Les salles de Barbâtre Salle des Bourguignottes L' » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/expositions` — section#fin « Les dates de la prochaine exposition seront annonc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/l-artiste` — section#autodidacte « « J'ai toujours eu du plaisir à dessiner et peindr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/l-artiste` — section#lieux « Où il peint À l'atelier Là où il travaille ses aqu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/l-artiste` — section#fin « Trente-six aquarelles de l'île, rangées en cinq sa » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /aquarelles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /expositions : aucune section épinglée ou plein écran.
- Tient dans l'écran /l-artiste : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/l-artiste --seulement=fichiers,mesures
```

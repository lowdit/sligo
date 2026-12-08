# État du projet — Sligo

Dernière vérification : **2026-12-08** (revue d'alignement ; `./test-all.sh` du 2026-12-07 15:44, 46 verts / 4 rouges ; faits Git relevés le 2026-12-08). Décisions : `../lowtech-dev-method/DECISIONS.md` (D13 : registre unique). Cap : `../lowtech-dev-method/plans/drafts/P-cap-decembre-2026.md`.

Rôle : couche 5 : module de présentations (reveal.js).

## Faits vérifiés

- Branche `master`, dernier commit `9b08df0` (2026-12-07 13:11), 1 commit non poussé, arbre propre.
- Tags : `pre-nettoyage`, `v0.1.0` à `v0.3.3`. `data/lowdit/modules/sligo.yaml` présent. Ni `README.md` ni `AGENTS.md` ; pas de `contract/api.json`.

## Contrôles exécutés (2026-12-07, `./test-all.sh`)

- Verts : build `exampleSite` développement et production ; `check-coque` (15 pages avec coque, 9 sans : `decks/*`).
- Budget CSS : 149 Ko pour un plafond de 163 (reveal.js).
- Banc de cascade : 141 écarts sur 20 pages. Frontières : 1 (F2).
- Rouge : `check-palette-use` : 94 lectures hors rôles (`deck/reveal.css` 58, `deck/sligo.css` 27, `deck/simple.css` 8, `deck/keyboard.css` 1).

## Non exécuté ou non vérifié

- `./test-all.sh --render` (ui-check, rendu servi) ; lecteur d'écran et utilisateurs ; CI distante (GitHub Actions).

## Écarts connus

- Palette : D22, exemption documentée du code importé (`reveal.js`), le reste en R3 (liste blanche à écrire).

## Prochaine étape (cap)

R3 : passer les couleurs de `deck/sligo.css` et `simple.css` aux rôles de la marque ; documenter l'exemption de `reveal.css`.

# Inventaire — vague 3 composition CSS (Sligo)

> **Date :** 2026-11-13 · Réf. [`MIGRATION-UNIVERS-CSS.md`](../../lowdit-brand/docs/MIGRATION-UNIVERS-CSS.md).

## Périmètre écran (exampleSite minigo+sligo)

| Zone | Fichier | Compositions | Métier conservé |
| --- | --- | --- | --- |
| Accueil decks | `_partials/home/slides-showcase.html` | `.wrapper`, `.grid` | `sligo-deck-studio`, `catalog-grid`, tuiles deck |
| Publication | `publication/single.html` | `.with-sidebar`, `.doc-body` | `publication--*`, `publication__*` |
| Deck reveal | `_partials/presentation/*` | — (hors Core, moteur slide) | `sligo-*`, `reveal` |
| Legacy baseof | `_default/baseof.html` | — | sites Sligo hors minigo : hors exampleSite |

## Contenus

Pas de `lowdit-layout--*` dans exampleSite ; shortcodes `mermaid` / diagrammes isolés.

## Vérifications

```bash
hs test sligo
```

# Sligo Alpha — architecture

## Principe

Sligo est une couche de composition au-dessus de Hugo + Reveal.js.

Le Markdown/YAML décrit **ce que l'on veut raconter**. Le template et le CSS décident **comment cela occupe la slide**.

Règle : ne pas demander à l'auteur de décrire des `div`, des grilles, des `fragment` ou des tailles CSS sauf exception.

## Les 7 compositions

### 1. Normal

Pour l'explication courante : `title`, `texte`, `image`, `focus`, `code`, etc.

### 2. Part

Une rupture de chapitre :

```yaml
- part: "Comprendre le problème"
```

### 3. Compare

Deux zones égales, pleine hauteur, chacune avec sa couleur.

```yaml
- compare:
    - color: blue
      title: "WebPerf"
      texte: |-
        - Tests automatisés
        - Front & Back
    - color: violet
      title: "Accessibilité"
      texte: |-
        - Tests manuels
        - Normatif
```

`title` sur la slide est un rappel discret en haut ; il peut être omis.

### 4. Aside

Une grande zone pour le propos/illustration et une zone étroite pour le contexte.

```yaml
- aside:
    - image: application.png
    - color: violet
      texte: |-
        **Conforme :** le parcours reste accessible.
```

Le premier élément est la zone principale ; les suivants sont le contexte.

### 5. Steps

Pour un raisonnement ou un processus. Chaque étape est un fragment Reveal, mais sa forme visuelle est une progression.

```yaml
- steps:
    - "Observer"
    - "Mesurer"
    - title: "Comprendre"
      texte: "Identifier ce qui compte"
    - "Agir"
```

### 6. Stat / Stats

Pour une donnée forte, avec une animation très légère.

```yaml
- stat:
    value: "42%"
    label: "des utilisateurs"
```

ou :

```yaml
- stats:
    - value: "42%"
      label: "utilisateurs"
    - value: "1,8 s"
      label: "chargement"
```

### 7. Statement

Une seule idée forte, typographique. Ce n'est pas une liste et ce n'est pas une suite de cartes.

```yaml
- statement:
    eyebrow: "À retenir"
    texte: "La performance perçue est une expérience utilisateur."
```

## Contenus

- `texte` : Markdown normal.
- `image` : nom de ressource, avec légende optionnelle après `|`.
- `focus` : message secondaire mis en évidence.
- `code` : bloc de code.
- `svg` : SVG inline ; les groupes peuvent utiliser les fragments Reveal.
- `html` : échappatoire explicite.
- `keyboard` : indication de raccourci.
- `quiz` : interaction légère.
- `fragment` : contenu explicitement séquencé quand aucun composant sémantique ne convient.

## Fragments

Les listes Markdown restent du Markdown :

```yaml
texte: |-
  - Premier point
  - Deuxième point
```

Le runtime Sligo ajoute `fragment` aux items de liste après le rendu Markdown. Aucun `replace` HTML n'est utilisé dans les templates.

Les composants `cards`, `steps`, `stats` utilisent directement les fragments Reveal car leur intention est explicitement séquentielle.

## Titres / rappels

Une slide normale utilise `title` comme titre principal.

`compare`, `aside`, `steps`, `cards` et `stats` peuvent recevoir `title`. Dans ces compositions, le titre devient un petit rappel absolu en haut et ne consomme pas la hauteur de la composition.

Si la slide est une continuation, ne pas mettre de `title`.

## CSS moderne

Le CSS utilise :

- `minmax(0, 1fr)` pour éviter les débordements de grid/flex ;
- `min-width: 0` sur les colonnes ;
- `clamp()` pour des tailles fluides ;
- `:has()` pour reconnaître des compositions quand une ancienne syntaxe doit rester compatible ;
- `color-mix()` pour les variantes ;
- `@layer` pour organiser le CSS Sligo ;
- une zone d'overrides hors layer pour rester prévisible face au CSS Reveal.js non layerisé.

Dans une slide à texte, le média est un élément flex qui peut se réduire
(`flex: 1 1 auto`, `min-height: 0`) et la figure se cale sur la hauteur
restante. Un texte long + une image plafonnée à `64vh` ne déborde donc plus
sous le canvas. En mode lecteur vertical, le média reprend sa hauteur naturelle.

Les compositions pleine page utilisent `width: 100vw` / `height: 100vh` et ne doivent pas être traitées comme de simples cards dans une slide.

## Reveal.js

Reveal reste le moteur : navigation, fragments, transitions, clavier, notes, highlight et PDF.

Sligo ajoute seulement les traductions nécessaires : listes -> fragments, stats -> count-up léger, quiz -> interaction, SVG -> fragments déjà présents dans le SVG.

### Écrans étroits : lecteur vertical

Sous 900 px, Sligo n'initialise pas la scène Reveal. `sligo.js` ajoute
`body.sligo-reader` ; le CSS remet les sections dans le flux, une par section,
en hauteur naturelle. Le document défile verticalement, les fragments sont
visibles sans clic, les fonds `data-background-color` sont réappliqués et le
radial devient une pile. La navigation clavier/tactile est celle du défilement
natif ; un changement de largeur qui traverse le seuil recharge la page pour
réinitialiser le bon mode. Desktop et impression gardent Reveal.

## Accessibilité

- préférence `prefers-reduced-motion` respectée ;
- boutons de quiz réels ;
- `aria-live` pour le feedback ;
- pas de texte injecté dans les SVG par défaut ;
- le Markdown reste sémantique autant que possible.

## Couplage Repogo (formations)

Sligo couvre la **séance** (slides, `quiz` interactifs). **Repogo** couvre les **supports imprimables** d’une même formation : polycopié (`theory` / `course`), feuilles d’**exercices**, **QCM** et **sujets d’examen** (+ corrigé formateur). Identifiant commun `formation:` et rôles `theory | course | exercises | exam` — voir `repogo/docs/VISION.md` (section Formation Sligo).

**Site surtout présentations** (ex. **prez-generator**) : `theme = ["sligo"]` — Sligo fait **coque + slides** (accueil cartes via `presentation/card-deck.html`), sans Minigo ni Higo. Liste section : `layout: list.decks` sur `_index.md` de section.

Sites **mixtes** (cours PDF + slides, dossiers AO) : une coque (Higo / Minigo) + Sligo + Repogo empilés ; accueil souvent **hub sur mesure** — voir `lowdit-brand/docs/UNIVERS-COMPOSITION-SITES.md` (retiré le 2026-11-26).

## Publications et déclinaisons

Sligo embarque un module **Publications** : une source → plusieurs vues (synthèse, rapport, livre, deck lié), étiquetées par **rôles** (`conférencier`, `professeur`, `freelance`, `référent accessibilité`) — layouts `publication/` et `roles/`, styles `css/object/publication.css`, archétype `publication.md`.

Pour les slides, deux clés de front matter suffisent : **`colorway`** (palettes prêtes à l'emploi : `nuit`, `vin`, `encre`, `sauge`, `papier`) et **`font`** (fontes d'affichage : `optician`, `subjectivity`, `bungee`). La couverture accepte un badge (`authors` + `event` + `date`).

Détail complet, contraintes de configuration (cascade, résolution module) : voir `docs/PUBLICATIONS.md`.

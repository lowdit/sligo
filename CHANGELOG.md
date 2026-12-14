# Changelog — sligo

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions
SemVer. Chaque entrée dit **quoi · où · migrer**. « Non publié » = ce que
reçoivent les sites qui suivent `main`. Politique :
`lowtech-dev-method/docs/TAGS-MODULES-HUGO.md`.

## Non publié

## v0.4.0 — 2026-12-14

### Modifié

- **R5a K1 : la carte de deck est la carte du kit.** `presentation/card-deck` produit `lowdit-card` + `[data-visual]` (titre h3, une description, date · durée en méta) ; la liste et la vitrine utilisent `lowdit-cards`. Les règles `.catalog-card` / `.catalog-grid` de `views/deck-studio.css` sont retirées, `catalog/styles.html` n'est plus appelé. `sligo.yaml` déclare `components/card-visual` (accueil et section `decks`). Migrer : un site qui surchargeait `.catalog-card__*` ou `.sligo-deck-card` vise `.lowdit-card`.

### Cassé

- **sligo importe lui-même le kit** (`config.toml`, `module.imports`) : un
  site ne déclare que sligo.
  Où : `theme = ["github.com/lowdit/sligo", "github.com/lowdit/lowdit-kit"]`.
  Migrer : `theme = "github.com/lowdit/sligo"` (l'ancienne liste marche
  encore, redondante).
- **`object/publication.css` déclarée** (`data/lowdit/modules/sligo.yaml`,
  `feuilles`, pages `type: publication` et `roles`), chargée par le kit ;
  partial `utils/css.html` supprimé.
  Où : un gabarit de site qui appelait `partial "utils/css.html"`.
  Migrer : déclarer la feuille dans `data/lowdit/modules/<site>.yaml`.
- **`_default/single.html`, `_default/list.html` et `posts/post-entry.html`
  retirés** (gabarits Overgo qui masquaient le kit) : les pages simples et
  les listes sans gabarit propre prennent ceux du kit (régions). Seules les
  pages de taxonomie (`/categories/`, `/tags/`) changent dans l'exampleSite.
  Où : un site qui comptait sur la liste de sligo (sommaire `study`,
  numérotation `autonumbering`). Migrer : gabarit du site.
- **API dépréciée quittée** : la vitrine (`home/slides-showcase.html`) lit
  la feuille du modèle par `lowdit/model` au lieu de `lowdit/resolve-view`,
  et ne re-lie plus les feuilles par `lowdit/view-styles`. Le hero ouvert du
  studio, qui l'emportait par cet ordre, a sa règle
  (`body.lowdit--model-deck-studio .sligo-deck-studio .lowdit-hero`).
  Rendu inchangé.
- **Accent de module retiré** (D7) : `publication.css` et `deck-studio.css`
  lisent `--lowdit-color-accent` au lieu de `--lowdit-accent-sligo` (même
  violet avec la marque par défaut).

### Modifié

- **Le deck reveal.js est un document autonome** (F5) : ses feuilles se
  déclarent dans `data/lowdit/modules/sligo.yaml` (`document: sligo/deck`, et
  `sligo/deck-simple` pour le format ancien `slides:` en liste) ; le gabarit
  `presentation/main.html` n'écrit plus ni `<link rel=stylesheet>` ni
  `<style>` et appelle `lowdit/document-feuilles`. Les couleurs et la police
  d'affichage (variables `--sligo-*`) viennent d'une feuille générée
  (`presentation/couleurs.html`, palette dans `presentation/palette.html`).
  Où : `layouts/_partials/presentation/`, `data/lowdit/modules/sligo.yaml`.
  Migrer : rien ; les feuilles sont servies sous `/css/…` (empreinte,
  minifiées) au lieu de `/assets/css/{fonts,keyboard,reveal,sligo,simple}.css`.
- **Feuilles du deck déplacées** de `static/assets/css/` vers
  `assets/css/deck/` (`keyboard`, `reveal`, `sligo`, `simple`) : l'ancienne
  URL `/assets/css/reveal.css` (et sœurs) n'est plus publiée.
- **Plus aucun `!important`** dans les feuilles du module (156 occurrences
  avant, dans `static/assets/css/` : 116 dans `reveal.css`, 40 dans
  `sligo.css`). Reveal ne pose plus de mise en page en ligne
  (`disableLayout: true`, `display: ''` dans `static/assets/js/sligo.js` ;
  l'export `?print-pdf` garde sa mise en page) : le CSS l'emporte par la
  spécificité. Les règles d'impression, d'export PDF et de vue d'ensemble de
  `reveal.css` qui portaient `!important` ont un sélecteur renforcé
  (`:root:root:root`, classe répétée). Le rendu à l'écran est inchangé.
  Où : `assets/css/deck/*.css`, `static/assets/js/sligo.js`.
  Migrer : un site qui surcharge ces feuilles ne peut plus compter sur
  `!important` côté module.
- **Vue d'ensemble (touche Échap) rétablie** : `.slides.absolute` imposait
  `transform: none !important` et masquait les miniatures de Reveal.
- **Impression** (Ctrl+P) : `sligo.js` retire le `display: none` posé par
  Reveal sur les slides éloignées (`beforeprint`) ; sans cela la feuille
  d'impression, qui n'a plus `!important`, n'imprimerait que les slides
  proches de la courante.
- **Slides éloignées** (hors `viewDistance`) : masquées par Reveal
  (`display: none`) au lieu d'être rendues invisibles ; aucun changement
  visible.
- **Flux** : `slides.html` pose `--sligo-flux-count` (variable) au lieu de
  `grid-template-columns` en ligne, pour que la règle mobile l'emporte sans
  `!important`.

### Retiré

- Appel inerte à `element/tableofcontents.css` (absente) dans
  `elements/tableofcontent.html`.
- `exampleSite/go.sum` suivi et `require` figés de `exampleSite/go.mod`.

- **Classe de modèle renommée** : la feuille `assets/css/views/*.css` cible
  `.lowdit--model-<feuille>` (posée par le kit) au lieu de `.lowdit--view-<feuille>`.
  Où : CSS d'un site qui ciblait `.lowdit--view-*`. Migrer : renommer à l'identique.
- **Retiré : `content/`** (`_index.md`, `404.md`, `offline.md`, `_redirects`). Hugo monte le contenu d'un
  thème chez chaque site qui l'importe : ces pages arrivaient chez tous les
  consommateurs (dont un `_redirects` « tout vers 404 »).
  Où : un site qui comptait sur l'accueil ou la page d'erreur du module.
  Migrer : écrire `content/_index.md` dans le site ; la page introuvable vient
  désormais du kit (`404.html`).
- **Retiré : restes de Higo jamais appelés par sligo** :
  `posts/{next-previous,post-meta,related,social-share,toc}`,
  `navigations/{tags,nav-translated,breadcrumb,paginator}`,
  `utils/{isURL,arraycount}`, `elements/content`,
  `presentation/deck-section-gallery`, `_default/list.presentation`,
  `_default/{list,single}.json`, `404.html`, et 40 feuilles CSS
  (`overgo/`, `base/`, `element/`, `object/` sauf `object/publication`,
  `styles.css`, `fonts.css`, lightbox, night-owl).
  Où : un site qui les appelait par leur nom (le blog les reçoit de Higo).
  Migrer : les copier dans le site ; la base CSS vient du kit (Overgo).
- **Retiré : `assets/js/`** (Frappe Charts, highlight, van11y, lightbox, et des doublons de `static/assets/js/`) : aucun gabarit ne les charge. Les scripts des présentations restent servis depuis `static/assets/js/`.
  Où : un site qui faisait `resources.Get "js/…"` sur ces fichiers.
  Migrer : les copier dans `assets/js/` du site.
- `_default/list` n'appelle plus `print/links` (partial de Higo, absent de sligo).
- **Plus de copies de la marque dans sligo** (jetons, base, composants, vues,
  partials de coque) : elles sont servies par `lowdit-kit`.
  Où : un site qui charge sligo **sans** `lowdit-kit` ni minigo.
  Migrer : ajouter le kit en dernier dans la liste des thèmes,
  `theme = ["github.com/lowdit/sligo", "github.com/lowdit/lowdit-kit"]`
  (ou garder minigo, qui l'apporte).
- **Classes `minigo-*` renommées `lowdit-*`** dans les gabarits (7 classes,
  correspondance 1:1).
  Où : CSS ou JS d'un site qui cible `.minigo-*`. Pas d'erreur au build : le
  style ne s'applique plus.
  Migrer : remplacer `minigo-` par `lowdit-` dans les sélecteurs du site.
- **Retiré** : `layouts/_default/baseof.html`, gabarit Overgo déjà masqué partout
  (minigo ou higo passent devant). La coque vient du gabarit de base de `lowdit-kit`.
- **Retiré** : `layouts/_partials/lowdit/social-meta.html`, copie : même partial servi par `lowdit-kit`.

- **Retiré** : `assets/js/mermaid.min.js`, copie : servi par `lowdit-kit`.

### Ajouté

- **Inscription par données** : `data/lowdit/modules/sligo.yaml` (régions
  remplies, modèle servi et sa feuille), lu par le kit (`lowdit/modules`) ;
  remplace la table `[params.lowdit.models.*]` de la config du module
  (`home`, `sheet`). Un site garde la main par `[params.lowdit.models.<m>]`.
  Rien à migrer côté site.

- Feuille du modèle `decks` déclarée (`[params.lowdit.models.decks]`).
- Feuille du modèle `assets/css/views/deck-studio.css`, venue de `lowdit-kit` (même
  chemin : transparent).
- `exampleSite` fonctionne sans minigo : `theme = ["github.com/lowdit/sligo", "github.com/lowdit/lowdit-kit"]`.

### Corrigé

- `deck-studio.css` lit les rôles du kit (`--lowdit-color-*`) au lieu de la palette
  Lowdit : une marque déclinée s'y applique. Même rendu pour Lowdit.
- **L'accueil affiche la vitrine des decks** : il testait l'ancien chemin
  `partials/` et montrait toujours l'ébauche.
- **Export PDF (`?print-pdf`) fiable, quel que soit le zoom.** Où :
  `static/assets/js/sligo.js`, `assets/css/deck/sligo.css`.
  `?print-pdf` démarre toujours Reveal (plus de mode lecture sous 900 px) ;
  la page ne se recharge plus pendant l'impression (Ctrl+P) ; une page par
  slide, fragments visibles (`pdfSeparateFragments: false`) ; la couverture
  n'est plus décalée hors de la page ; mise en page bureau fixée en
  `?print-pdf` (variables en rem/%, compare et aside en deux colonnes, pas de
  page vide finale) contre la feuille d'impression de Reveal. Migrer : rien.
  Connu : Ctrl+P sans `?print-pdf` reste approximatif.

## v0.3.3

Dernière version distribuée avec des copies de la marque Brand. Historique antérieur : `git log`.

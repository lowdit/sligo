# Changelog — sligo

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions
SemVer. Chaque entrée dit **quoi · où · migrer**. « Non publié » = ce que
reçoivent les sites qui suivent `main`. Politique :
`lowtech-dev-method/docs/TAGS-MODULES-HUGO.md`.

## Non publié

### Cassé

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

## v0.3.3

Dernière version distribuée avec des copies de la marque Brand. Historique antérieur : `git log`.

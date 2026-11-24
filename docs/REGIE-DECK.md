# Régie d'un deck — notes, cadence, contrôle

*Sligo Alpha · ce qui se passe pendant la présentation*

Le deck se lit comme une page. La régie, elle, se prépare dans le front matter : rien à installer, rien à coder.

## 1. Notes de l'orateur

Clé `notes` sur une slide, ou sur la couverture :

```yaml
notes: |-
  Une phrase à dire, pas à lire.
```

Pendant la présentation, **S** ouvre la vue présentateur de Reveal : slide courante, slide suivante, horloge, minuteur et notes. Les notes acceptent le Markdown.

Les notes sont aussi le bon endroit pour consigner une intention de rythme (« laisser un silence », « si le temps manque, sauter ce point »).

## 2. Cadence : `heure` et `duree`

```yaml
heure: "10:00"   # heure de début de la présentation
duree: 20        # durée totale prévue, en minutes
slides:
  content:
    - title: "Ouverture"
      duree: 60  # secondes pour cette slide
```

- `duree` (deck) répartit le temps total sur les slides qui n'ont pas de durée propre.
- `duree` (slide) fixe le temps de la slide, **en secondes**.
- `heure` affiche dans les notes le début prévu de chaque slide (« Début prévu 10:04 »).
- La vue présentateur affiche le temps restant pour la slide courante, en avance ou en retard.

Sans `duree`, la cadence est masquée : aucune fausse précision.

## 3. Contrôle visuel : `?check=1`

Ouvrir le deck avec `?check=1` (ex. `/decks/mon-deck/?check=1`). À la fin du chargement, Sligo parcourt chaque slide et affiche un panneau :

| colonne | mesure |
| --- | --- |
| `n°` | numéro de la slide |
| `bas` | dépassement sous la slide, en pixels |
| `droite` | dépassement à droite, en pixels |
| `petits` | textes sous 18 px (ramenés à une slide de 900 px de haut) |
| `coupable` | élément le plus fautif, avec un extrait de texte |

Le panneau se ferme au clic ou avec **Échap**. Le même rapport est disponible dans la console (`console.table`). Un petit dépassement de 2 px est toléré.

À lancer avant toute projection : c'est le moyen le plus rapide de repérer un `texte:` trop long ou une carte qui déborde.

## 4. Clavier

| touche | action |
| --- | --- |
| → / ← / Espace | slide suivante / précédente, fragment par fragment |
| **Shift + → / Shift + ←** | sauter les fragments : slide suivante / précédente |
| **S** | vue présentateur (notes, horloge, cadence) |
| **O** | vue d'ensemble |
| **F** | plein écran |
| **B** | pause (écran noir) |
| **?** | aide des raccourcis |

## 5. Mouvement réduit

Si le système demande `prefers-reduced-motion`, les chiffres s'affichent directement à leur valeur finale : pas de compteur animé.

## 6. Impression

`?print-pdf` affiche toutes les slides et tous les fragments pour l'impression PDF (format paysage). La cadence et les notes ne sont pas imprimées.

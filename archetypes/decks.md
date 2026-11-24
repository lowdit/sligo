+++
title = "{{ replace .Name "-" " " | title }}"
subtitle = ""
type = "presentation"
date = {{ .Date }}
authors = []
event = ""                # badge de couverture : orateur · événement · date
colorway = "nuit"         # nuit | vin | encre | sauge | papier
font = "optician"         # optician | subjectivity | bungee (fonte d'affichage des slides)
image = ""
description = ""
heure = "10:00"           # heure de début (régie : début prévu par slide)
duree = 20                # durée totale prévue, en minutes (cadence la vue présentateur)
notes = ""                # notes de la couverture (touche S)
slides = { content = [
  { part = "Introduction" },
  { title = "Première slide", texte = "Une idée par slide.", duree = 60, notes = "Une phrase à dire, pas à lire." },
  { statement = { eyebrow = "À retenir", texte = "Une seule phrase forte par slide." }, duree = 90, notes = "Laisser le silence après la phrase." },
] }

+++

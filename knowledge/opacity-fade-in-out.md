---
id: knowledge-opacity-fade-in-out
slug: opacity-fade-in-out
name: "Fade di opacità in entrata e uscita"
category: knowledge
type: knowledge
keywords: ["fade","opacità","entrata","uscita","opacity","out"]
fonte: bart-vfx
frequenza: 4
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Fade di opacità in entrata e uscita

## Ricerca · fade opacità entrata uscita opacity out principio regola

> Principio ricavato da 4 video di bart-vfx (4 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Fade con due soli keyframe di opacità. Partire da un valore parziale (es. 25%) invece che da 0 rende l'elemento subito visibile e il fade breve; per l'uscita sfumare il testo dopo il passaggio rispettando l'ordine di profondità; i keyframe di opacità si copiano e incollano su altri livelli.

## Come si fa in After Effects (dalla fonte)
- Modes: cambiare il livello subscribe in bar e attivare la barra; il pulsante resta nel livello con l'opacità
- Parent dell'opacità alla barra (il passaggio non è spiegato nel dettaglio)
- Keyframe di opacità alla fine e valore 0, con due keyframe in tutto
- keyframe di opacita sul logo AE
- partire da 25% e spostare il keyframe all'inizio
- Easy Ease
- Keyframe di Opacity sul testo che scende a zero nel punto indicato
- Ordine dei livelli: sfondo, personaggio, testo
- T per keyframe di opacità, poi Ctrl+C sui keyframe
- Ctrl+V sugli altri layer
- U per mostrare i keyframe e accorciare il layer

Valori citati: opacita_finale = 0 · opacita_iniziale = 25 · opacita_finale_percento = 0

## Fonti
- [Steal that one Animation and Save Hours of Editing | After Effects Tutorial](https://www.youtube.com/watch?v=-YOQbrIcdKU&t=605s) (10:05–10:26)
- [Emphasize Assets with that Glow Technique](https://www.youtube.com/watch?v=Ql5giJKHQIc&t=46s) (0:46–1:10)
- [How to Actually Combine 3D Scenes](https://www.youtube.com/watch?v=_2nlM1UoWqo&t=437s) (7:17–7:40)
- [How to Actually Create Smooth 3D Camera Movement](https://www.youtube.com/watch?v=jd9Js7zWVwM&t=229s) (3:49–4:10)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]

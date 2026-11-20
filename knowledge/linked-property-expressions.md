---
id: knowledge-linked-property-expressions
slug: linked-property-expressions
name: "Proprietà collegate con espressioni"
category: knowledge
type: knowledge
keywords: ["proprietà","collegate","con","espressioni","linked","property","expressions"]
fonte: bart-vfx
frequenza: 2
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Proprietà collegate con espressioni

## Ricerca · proprietà collegate con espressioni linked property expressions principio regola

> Principio ricavato da 2 video di bart-vfx (2 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Collegare con pick whip o espressione dimensione, raggio d'angolo e posizione degli elementi secondari alla forma madre: un solo set di keyframe pilota più elementi e i quadratini negli angoli seguono la forma al variare delle dimensioni.

## Come si fa in After Effects (dalla fonte)
- Chiedi a ChatGPT l'espressione per mantenere i quadratini agganciati agli angoli del rettangolo
- Incolla l'espressione nella proprietà indicata e ridimensiona il rettangolo
- Stesso metodo per generare altre espressioni, come un bounce
- Selezionare entrambi i livelli e keyframe di Size, poi aumentare X fino a 420
- Ridurre la roundness con un keyframe successivo
- Eliminare i keyframe del livello superiore e collegare roundness e size con pick whip al primo livello

Valori citati: size_x_valore = 420

## Fonti
- [5 Ways to Improve Your Editing Workflow | After Effects](https://www.youtube.com/watch?v=UO61KfSizao&t=22s) (0:22–1:03)
- [This animation is not for beginners](https://www.youtube.com/watch?v=hrMDzK2v2bA&t=262s) (4:22–4:42)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]

---
id: knowledge-reusable-asset-templates
slug: reusable-asset-templates
name: "Animazioni come template riutilizzabili"
category: knowledge
type: knowledge
keywords: ["animazioni","come","template","riutilizzabili","reusable","asset","templates"]
fonte: bart-vfx
frequenza: 7
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Animazioni come template riutilizzabili

## Ricerca · animazioni come template riutilizzabili reusable asset templates principio regola

> Principio ricavato da 7 video di bart-vfx (8 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Costruire ogni animazione come precomp autonoma con solo layer e solidi necessari, salvata come progetto separato (Collect Files) o come animation preset: si riusa cambiando testo e colori senza ricostruire. Per la nostra pipeline: ogni effetto va parametrizzato (testo, colori, durata).

## Come si fa in After Effects (dalla fonte)
- Eliminare tutti gli elementi del Project Panel tranne la composizione dell'animazione, i solidi e gli adjustment layer
- File > Save As per creare un nuovo file
- Per riusarla: tasto destro > Import > File, poi trascinare nella timeline
- Trascina il precomp finale nella timeline principale
- Entra nel precomp e cambia il testo; salva il progetto come file da riusare
- Seleziona la precomp nel pannello progetto
- File, Dependencies, Collect Files, con Collect source files impostato su For selected comps e Reduce project attivo
- Importa il file salvato con tasto destro, Import
- Cartella «bubbles» nel pannello progetto, sposta la bolla dentro
- Elimina il resto e salva con Save As
- Per riutilizzarla: tasto destro, Import, scegli il file
- Seleziona la precomp da salvare

## Fonti
- [Animation That Works for You Forever | After Effects Tutorial](https://www.youtube.com/watch?v=5nX_ru8QBqA&t=699s) (11:39–12:21)
- [Create Once. Reuse Forever. Folder Template for AE Projects](https://www.youtube.com/watch?v=8n2GSK9ZZLk&t=442s) (7:22–8:06)
- [How to Animate IPhone Calendar](https://www.youtube.com/watch?v=BVfJAGPIvG0&t=574s) (9:34–10:17)
- [That Text Bubble Animation will Save You Hours  | After Effects Tutorial](https://www.youtube.com/watch?v=IsViVfqfEkc&t=511s) (8:31–8:52)
- [5 Ways to Improve Your Editing Workflow | After Effects](https://www.youtube.com/watch?v=UO61KfSizao&t=170s) (2:50–2:50)
- [5 Ways to Improve Your Editing Workflow | After Effects](https://www.youtube.com/watch?v=UO61KfSizao&t=192s) (3:12–3:32)
- [That Shake Effect is the Sauce for Transitions](https://www.youtube.com/watch?v=qRYWElNNQfc&t=294s) (4:54–5:14)
- [Create this animation once and use it forever | After Effects Tutorial](https://www.youtube.com/watch?v=yhouCS4nWUs&t=626s) (10:26–10:47)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]

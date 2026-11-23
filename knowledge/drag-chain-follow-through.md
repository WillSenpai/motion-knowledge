---
id: knowledge-drag-chain-follow-through
slug: drag-chain-follow-through
name: "Trascinamento a catena e inseguimento ritardato"
category: knowledge
type: knowledge
keywords: ["trascinamento","catena","inseguimento","ritardato","drag","chain","follow","through"]
fonte: bart-vfx
frequenza: 2
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Trascinamento a catena e inseguimento ritardato

## Ricerca · trascinamento catena inseguimento ritardato drag chain follow through principio regola

> Principio ricavato da 2 video di bart-vfx (2 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Il movimento si trasmette tra livelli: l'elemento anticipato sembra trascinare quello successivo, oppure un secondo elemento ripete il movimento del primo con ritardo (valueAtTime(time - 0.1)). Usare ritardi di 1-6 frame per dare follow-through senza scrivere nuovi keyframe.

## Come si fa in After Effects (dalla fonte)
- Applicare alla posizione del logo l'espressione di rimbalzo (vedi voce Bouncy scale overshoot)
- Creare keyframe di posizione per il testo e per il logo con Shift+P
- Spostare il testo prima del logo, poi il logo, cosi' che il testo sembri trascinare il logo
- Trascinare gli artisti con keyframe di posizione sfalsati, applicando la stessa espressione di rimbalzo alla loro posizione e mantenendo il picco del grafico centrato
- Aprire la finestra dell'espressione della freccia
- Aggiungere valueAtTime(time - 0.1) alla proprietà
- Spostare l'anchor point della freccia al centro con il tool Anchor Point

Valori citati: ritardo_secondi = 0.1

## Fonti
- [Your Edits Look CHEAP? Watch This | After Effects](https://www.youtube.com/watch?v=6NzEuOXCS10&t=134s) (2:14–6:04)
- [Learn Apple Style Motion Graphics in 20 minutes | After Effects](https://www.youtube.com/watch?v=cpQzSKuEAkM&t=267s) (4:27–4:48)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]


## Teoria e fonti (23/11/2026)
- Follow-through (Figma Blog): l'energia di un movimento principale continua in un movimento secondario dopo che il principale si arresta; settle e overshoot sono i casi più comuni ([[overshoot-e-assestamento]]).
- Come strato di rinforzo senza distrazione: [[animazione-secondaria-a-strati]].
- Un movimento che anticipa l'altro e lo «trascina» è una forma di sfasamento: vedi [[sequenza-e-gerarchia-nel-tempo]].
- Fonti: Figma Blog https://www.figma.com/blog/principles-in-motion/ ; Morningstar https://design.morningstar.com/foundations/motion

---
id: knowledge-transizioni-di-stato-ui-idle-hover
slug: transizioni-di-stato-ui-idle-hover
name: "Transizioni di stato nelle interfacce (idle, hover)"
category: knowledge
type: knowledge
keywords: [stati, state, idle, hover, interazione, transizione, componente, toggle, UI motion, web, snappy, reattività]
fonte: teoria-motion
updated: 2026-11-23
---
# Transizioni di stato nelle interfacce (idle, hover)

## Ricerca · animare un bottone o un toggle, stato di riposo e stato hover, transizione tra due stati, easing e durata di una transizione UI, motion design per il web

## Regola
I principi di timing, easing e spacing valgono anche dove non c'è una timeline: in un'interfaccia si progettano stati (riposo, hover, attivo) e la transizione tra di essi, e sta al motion designer decidere come si sente. Jake Bartlett rende un hover più scattante togliendo l'easing lento in partenza e accorciando la durata. La transizione si definisce sul componente, così vale ovunque il componente venga usato.

## Valori pratici
- Jake Bartlett (Framer): transizione da 0,5 s portata a 0,4 s per una risposta più pronta; curva con partenza «a salto» (maniglia di partenza alzata, non partire lentamente) e arrivo morbido (4:09–6:04).
- Molla con smorzamento basso troppo elastica sul toggle; alzare il damping fino a un effetto morbido (8:38–9:21).
- Più contrasto tra i due stati del toggle migliora la leggibilità (8:18).

## Errori comuni
- Hover lento a partire: l'interfaccia sembra pigra.
- Stati identici all'occhio: la transizione non comunica nulla.
- Animazione definita sulla singola istanza e non sul componente: incoerenza tra le varianti.

## Fonti
- [Animation Principles Work Everywhere (Even Your Website) (Jake Bartlett)](https://www.youtube.com/watch?v=0Br9_fKoK1s&t=223s) (3:43–6:04 e 8:18–9:21)

## Collegamenti
- [[click-press-scale]]
- [[pointer-cursor-move]]
- [[easing-curves]]
- [[overshoot-e-assestamento]]

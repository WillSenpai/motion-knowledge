---
id: knowledge-squash-and-stretch-principio
slug: squash-and-stretch-principio
name: "Squash and stretch: peso e volume"
category: knowledge
type: knowledge
keywords: [squash and stretch, schiacciamento, allungamento, volume costante, peso, elasticità, deformazione, impatto, anchor point]
fonte: teoria-motion
updated: 2026-11-23
---
# Squash and stretch: peso e volume

## Ricerca · squash and stretch schiacciare e allungare, conservare il volume, dare peso a un oggetto, rimbalzo che deforma, ancoraggio alla base

## Regola
Deformare un oggetto (schiacciarlo all'impatto, allungarlo in velocità) dà l'illusione di peso e volume, anche su una forma semplice come un cubo o un cerchio (Escape Studios). Il volume deve restare plausibile: se si schiaccia in verticale si allarga in orizzontale. Il materiale si legge dalla quantità di deformazione: palla di gomma molto, oggetto solido poco. Morningstar chiede di usarlo con precisione e senza effetto cartoon, quindi la dose dipende dal tono del lavoro.

## Valori pratici
- Jake Bartlett (preset): controllo unico in percentuale; sotto il 100% l'oggetto si allunga in verticale, sopra il 100% si allarga in orizzontale, con calcolo che mantiene il volume.
- Jake Bartlett: ancorare la deformazione al punto di contatto (per esempio il centro della base) e correggere l'offset se il livello ha margini vuoti.
- Escape Studios (demo del cubo): scala X a 75% durante lo scatto, schiacciamento di circa 3 frame all'urto, ritorno a 110% e poi 100%; stessa curva ease per posizione e scala.

## Errori comuni
- Scalare dal centro un oggetto che appoggia a terra: sembra galleggiare; l'ancoraggio va alla base.
- Deformare un solo asse senza compensare l'altro: l'oggetto «gonfia» o «sgonfia».
- Dose uguale per tutti gli oggetti: perde il valore di indicare il materiale.
- Scala e posizione non sincronizzate (nella demo condividono la stessa curva e si muovono insieme).

## Fonti
- [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=1693s) (28:13–29:02) e [demo](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=2433s) (40:33–43:33)
- [EASILY add Squash and Stretch (Jake Bartlett)](https://www.youtube.com/watch?v=nFNNwRV0p4w&t=44s) (0:44–1:35) e [ancoraggio](https://www.youtube.com/watch?v=nFNNwRV0p4w&t=159s) (2:39–3:46)
- Morningstar Design, «Motion»: https://design.morningstar.com/foundations/motion

## Collegamenti
- [[squash-and-stretch-scale-y]]
- [[smear-stretch-alla-velocita-massima]]
- [[materialita-e-peso-del-movimento]]
- [[overshoot-e-assestamento]]

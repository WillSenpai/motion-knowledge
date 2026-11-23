---
id: knowledge-smear-stretch-alla-velocita-massima
slug: smear-stretch-alla-velocita-massima
name: "Smear: allungare l'oggetto alla velocità massima"
category: knowledge
type: knowledge
keywords: [smear, scia deformata, stretch in velocità, motion blur vettoriale, movimento veloce, deformazione, velocità massima, frame intermedio]
fonte: teoria-motion
updated: 2026-11-23
---
# Smear: allungare l'oggetto alla velocità massima

## Ricerca · smear animation, movimento troppo veloce per l'occhio, allungare la forma quando va veloce, alternativa al motion blur sulla grafica vettoriale, deformazione nei frame di passaggio

## Regola
Nell'animazione a mano un movimento molto rapido non lascia all'occhio il tempo di leggere ogni posa: si disegna un fotogramma intermedio allungato (smear) che l'occhio fonde in una sfocatura da movimento. In motion graphics la stessa idea si applica deformando l'oggetto lungo la direzione del moto mentre è alla velocità massima. Escape Studios la preferisce al motion blur automatico quando lo stile vettoriale non lo regge bene; per la scelta generale tra le due vie vedi [[principio-motion-blur]].

## Valori pratici
- Escape Studios: l'allungamento inizia quando l'oggetto comincia ad accelerare, arriva al massimo alla velocità di picco (dove i puntini dei frame sono più distanti) e torna alla scala originale in frenata; l'esempio è fatto con tre keyframe di scala (52:28–54:03).
- La velocità di picco si legge dallo speed graph (vedi [[graph-editor-value-graph-o-speed-graph]]); il picco è anche il punto adatto per il taglio ([[cut-sync-at-motion-peak]]).
- Esempio citato nella fonte: Johnny Bravo, tre soli disegni (giù, su, intermedio).

## Errori comuni
- Smear fisso su ogni movimento: va riservato ai passaggi veloci.
- Allungamento che parte dopo il picco: l'oggetto sembra rallentare e deformarsi senza ragione.
- Combinarlo con un motion blur forte senza controllare il risultato: l'effetto raddoppia (deduzione).

## Fonti
- [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=2976s) (49:36–54:23)

## Collegamenti
- [[squash-and-stretch-principio]]
- [[principio-motion-blur]]
- [[principio-motion-blur-selettivo]]
- [[directional-blur]]
- [[cut-sync-at-motion-peak]]

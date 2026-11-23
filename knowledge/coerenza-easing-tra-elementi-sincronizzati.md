---
id: knowledge-coerenza-easing-tra-elementi-sincronizzati
slug: coerenza-easing-tra-elementi-sincronizzati
name: "Coerenza dell'easing tra elementi che si muovono insieme"
category: knowledge
type: knowledge
keywords: [coerenza, consistenza, stesso easing, elementi sincronizzati, copiare easing, ease copy, proprietà collegate, rifinire molti keyframe]
fonte: teoria-motion
updated: 2026-11-23
---
# Coerenza dell'easing tra elementi che si muovono insieme

## Ricerca · stessa curva per elementi che si muovono insieme, rifinire tanti keyframe in una volta, copiare l'easing da una proprietà a un'altra, animazioni sincronizzate ma curve diverse

## Regola
Elementi che appartengono allo stesso gesto (per esempio la scala di una scena e il testo che entra insieme) devono condividere la stessa curva, altrimenti si sfasano e il movimento perde unità. Jake Bartlett raggruppa i keyframe con movimento simile, li modifica insieme nel graph editor e poi corregge a parte gli outlier (proprietà con tempi molto diversi che ricevono easing estremo). Gli overshoot e i rimbalzi si trattano a parte dagli ingressi normali. Un'animazione piatta con l'Easy Ease di default si trasforma in poco tempo con un unico ritocco coerente.

## Valori pratici
- Jake Bartlett: ingressi più scattanti tirando fuori una sola maniglia in arrivo su tutti i keyframe selezionati (19:56–20:41); per gli elementi che appaiono serve poco ease in uscita e forte ease in arrivo.
- Jake Bartlett (Ease Copy): copia e incolla l'easing da un gruppo di keyframe a un altro, anche di proprietà diverse, per far coincidere posizione e scala (21:36–23:11 del video sugli strumenti).
- Escape Studios: nella demo posizione e scala nell'urto usano la stessa curva e vengono spostate insieme.

## Errori comuni
- Tirare le maniglie su tutto senza controllare: proprietà con tempi lunghi ricevono un ease estremo.
- Rifare l'easing a mano su ogni proprietà invece di copiarlo.
- Elementi sincronizzati con curve diverse.

## Fonti
- [The LAST graph editor tutorial (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=1120s) (18:40–23:32)
- [Top Easing Tools for After Effects in 2023 (Jake Bartlett)](https://www.youtube.com/watch?v=IIBqi3K32c4&t=1296s) (21:36–23:11)
- [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=2640s) (44:00–45:38)

## Collegamenti
- [[linked-property-expressions]]
- [[easing-curves]]
- [[influenza-easing-valori-di-riferimento]]
- [[stagger-keyframe-offset]]

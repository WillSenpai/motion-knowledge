---
id: knowledge-graph-editor-value-graph-o-speed-graph
slug: graph-editor-value-graph-o-speed-graph
name: "Graph Editor: value graph o speed graph"
category: knowledge
type: knowledge
keywords: [graph editor, value graph, speed graph, grafico del valore, grafico della velocità, separate dimensions, rove across time, motion path, ease a più livelli]
fonte: teoria-motion
updated: 2026-11-26
---
# Graph Editor: value graph o speed graph

## Ricerca · quale grafico usare nel graph editor, value graph contro speed graph, rimbalzo con le dimensioni separate, perché il grafico di posizione non si muove, percorso di movimento e velocità, keyframe roving rove across time, velocità costante lungo un percorso, hang time sollevando i keyframe nello speed graph, time remap su una precomp, maniglia spezzata col convert vertex

## Regola
Il value graph mostra il valore della proprietà nel tempo; lo speed graph la velocità di variazione. Servono entrambi (Jake Bartlett). Speed graph: coerente su qualsiasi proprietà, lavora con il tracciato di movimento (si disegna il percorso e si regola la velocità a parte) e permette keyframe «rove across time» il cui tempo si aggiusta da solo. Value graph: più intuitivo per rimbalzi, overshoot e curve a forma libera; sulla posizione richiede le dimensioni separate. Alcune proprietà (come il percorso di una forma) hanno solo lo speed graph. Per una modifica massiva e uniforme usare lo speed graph; per un rimbalzo il value graph.

## Valori pratici
- Jake Bartlett: Shift mentre si trascina una maniglia la mantiene orizzontale, utile per partire e arrivare da fermi.
- Nel suo esempio una palla che non si ferma mai ha i keyframe sollevati dalla linea dello zero dello speed graph (velocità sempre positiva tra un punto e l'altro, 16:23–16:46).
- Con il magnete attivo le maniglie si agganciano alla linea dello zero (10:32–12:21).
- L'autore lavora così «il 99% delle volte» con due soli keyframe e le maniglie; la complicazione con slider ed espressioni serve solo se la curva non si ottiene altrimenti (8:25–8:48, video sulle curve).
- MotionXP (8:52-9:56): si disegna il percorso con la penna, si copia il keyframe del Path e si incolla sulla Position: ogni punto diventa un keyframe e quelli centrali diventano roving (rotondi), con velocità costante lungo il percorso. Trascinare l'ultimo keyframe cambia la velocità; Rove Across Time li attiva e li disattiva.
- MotionXP (10:12-11:22): nello speed graph, alzare un keyframe con un ease forte da entrambi i lati dà un «hang time» (rallenta vicino al punto e poi riparte); un keyframe basso porta quasi a fermarsi. Se le due maniglie si separano, attivare la casella che le unisce (doppio clic sul keyframe).
- MotionXP (11:27-12:14): in alternativa si precompone il livello, si attiva il Time Remap e si aggiungono keyframe dove si vuole rallentare, liberi dai punti del percorso; poi si alzano e si addolciscono come sopra.
- MotionXP (3:43): nel value graph il convert vertex tool spezza le maniglie di un keyframe: serve a togliere la frenata prima di un impatto ([[caduta-gravita-impatto]]).
- Motori della libreria: la velocità costante lungo un percorso (riparametrizzazione per lunghezza d'arco) non è implementata. Le curve degli adapter interpolano per segmento con t uniforme; per l'effetto «hang time» si usano più keyframe di posizione con easing per segmento.

## Errori comuni
- Chiedersi perché il grafico di posizione è bloccato: vanno separate le dimensioni o si passa allo speed graph (Jake Bartlett, 6:17–7:03).
- Ricombinare le dimensioni dopo aver fatto un rimbalzo con il value graph: l'easing si perde.
- Cercare di ottenere un rimbalzo con lo speed graph: curva poco leggibile.
- Curva con pieghe o «buchi»: il movimento non è liscio.

## Fonti
- [The LAST graph editor tutorial you'll ever need (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=383s) (6:23–18:40)
- [Beautiful easing curves in After Effects (Jake Bartlett)](https://www.youtube.com/watch?v=6zrEKEuJGKs&t=505s) (8:25–9:12)
- [After Effects Easing...like a pro (MotionXP)](https://www.youtube.com/watch?v=HpVtzOtaHlg&t=104s) (1:44-3:57 e 8:52-12:14)

## Collegamenti
- [[easy-ease-graph-editor-speed-curve]]
- [[influenza-easing-valori-di-riferimento]]
- [[timing-e-spacing-distanza-tra-frame]]
- [[mid-easing-curve]]
- [[easing-curves]]
- [[curved-motion-path]]

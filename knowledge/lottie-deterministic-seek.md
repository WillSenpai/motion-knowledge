---
id: knowledge-lottie-deterministic-seek
slug: lottie-deterministic-seek
name: "Lottie locale: seek deterministico e controllo dei frame"
category: runtime-integration
type: knowledge
version: 1.0.0
source_type: local-implementation
status_remotion: prototyped
status_hyperframes: prototyped
related: ["telegram-emoji-lottie-pipeline", "render-quality-settings"]
keywords: ["Lottie", "seek", "deterministico", "autoplay", "loop", "disattivati", "goToAndStop", "staticFile", "frame discreti", "local files", "subframe"]
tags: [lottie, deterministic-seek, remotion, hyperframes]
updated: 2026-11-21
---
# Lottie locale: seek deterministico e controllo dei frame

## Ricerca · seek Lottie deterministico autoplay loop disattivati goToAndStop staticFile local files discrete frames subframe

## Regola riutilizzabile

La posa visiva dipende dal tempo della composizione, non dal clock interno del player. Usare JSON e librerie locali, contenitore CSS con dimensioni fisse, autoplay e loop disattivati. Non chiamare `play()`.

### Remotion

Leggere manifest e JSON con `staticFile()` dentro `calculateMetadata`, verificare che fps e durata corrispondano al Lottie, restituire i dati come props. Usare `<Lottie animationData={...} loop={false} />` di `@remotion/lottie`. `durationInFrames = op - ip`, intero, e `fps = fr`. I frame validi sono `0..durationInFrames-1`, relativi a `ip`.

Sorgente verificato: [examples/remotion/index.tsx](../../telegram-emoji-dl/examples/remotion/index.tsx).

### HyperFrames

Caricare lottie-web da `vendor/`, con `autoplay:false`, `loop:false`; incorporare il JSON locale durante il build. Dopo `DOMLoaded`, registrare l'istanza in `window.__hfLottie`, la timeline pausata in `window.__timelines` e la promessa di setup in `window.__hf.buildReady`.

Il seek manuale usa `goToAndStop(frame, true)` con frame limitato all'intervallo valido. L'adapter HyperFrames usa anche `goToAndStop(timeMs, false)`; non introdurre un clock autonomo con timer o `requestAnimationFrame` nel codice della scena.

Sorgente verificato: [examples/hyperframes/main.ts](../../telegram-emoji-dl/examples/hyperframes/main.ts). Il modello HTML deve avere un'estensione come `.html.template`: un `template.html` accanto a `index.html` viene scoperto come seconda composizione e fa fallire il lint.

## Come verificare

- Caricamento: attendere SVG e promessa di setup; catturare errori e timeout.
- Visibilità: rasterizzare lo SVG e contare i pixel alfa, non limitarsi a controllare la presenza del tag SVG.
- Determinismo: seek inizio/metà/fine, poi metà/inizio/metà; confrontare hash dei pixel.
- Runtime reale: `hyperframes check --snapshots`, poi `npm run hyperframes:native-test`.
- Allineamento: gli snapshot osservati corrispondono a frame discreti `floor(t * fps)`. Confrontare questi frame con il player diretto, non una posa frazionaria. Annotare tempo e indice nel report.

La diagnosi sul campione `😀` ha trovato corrispondenza esatta ai frame 9, 49, 89, 129 e 169. Il confronto frazionario produceva differenze medie fino a circa 2,90 livelli RGB; correggendo il frame, le cinque differenze sono zero, senza aumentare la soglia 2. [Diagnosi](../../telegram-emoji-dl/output/native-diagnosis.json), [risultato](../../telegram-emoji-dl/output/hyperframes-native-report.json).

Questa osservazione riguarda la versione HyperFrames 0.9.72 provata. Dopo aggiornamenti verificare nuovamente la politica di campionamento; non compensare differenze sconosciute aumentando la tolleranza.

## Limiti e approvazione

Pixel visibili non provano equivalenza con rlottie. Campioni e seek ripetibile non equivalgono a visione integrale del video. Per esportare un MP4 serve approvazione dello storyboard corrente; l'identità della revisione deve includere asset, snapshot e parametri di esportazione, non soltanto il JavaScript. Gli esempi sono standalone, non adapter MotionSpec.

## Collegamenti

### RELATED_TO
- [[telegram-emoji-lottie-pipeline]]
- [[render-quality-settings]]

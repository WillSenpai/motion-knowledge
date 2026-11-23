---
id: knowledge-audio-compressione-expander-voce
slug: audio-compressione-expander-voce
name: "Compressione ed expander per il parlato"
category: knowledge
type: knowledge
keywords: [audio, compressore, compressione, ratio, attack, release, makeup, expander, espansore, gate, dinamica, parallela, voce]
related: [audio-catena-ordine-elaborazione, audio-de-esser-sibilanti]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Compressione ed expander per il parlato

## Ricerca · come comprimere la voce: ratio attacco rilascio makeup ed expander

## Regola
- Punto di partenza sulla voce: **ratio 4:1** (±1), attacco **0,1 ms**, rilascio **150 ms**, soglia abbassata fino a **5–8 dB di riduzione**; **makeup = riduzione** (2:21:54, 2:24:39). Più naturale: 3:1 (2:35:52).
- Scala dei ratio: 1,5–2:1 morbido, 4:1 voce, 8:1 quasi limiter (2:25:35).
- **Expander verso il basso** dopo il compressore: ratio **1,5**, soglia da -60 fino a circa **-35/-30 dB**, abbassa i silenzi e il rumore tra le frasi senza tagliarli (2:26:27, 2:35:52).
- Sul master: compressore RMS **molto delicato** (ratio 1,1–1,6, attacco 50 ms, rilascio 100 ms) per incollare il mix (2:55:00).
- Compressione parallela con dry mix al 50% per un effetto più naturale (3:10:38).
- Ascoltare il **delta** (solo ciò che il processore toglie) per sentire se lavora troppo o a scatti (3:11:39, 3:31:00).

## Nel sistema
`voice_chain`: compressore leggero (ratio 2,5) attivo di default; `{"expander": true, "expanderThresholdDb": -35}` → `agate` ratio 1,5 (aggiunto il 23/11/2026, testato).

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-catena-ordine-elaborazione]]
- [[audio-de-esser-sibilanti]]

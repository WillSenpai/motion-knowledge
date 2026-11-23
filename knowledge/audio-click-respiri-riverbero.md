---
id: knowledge-audio-click-respiri-riverbero
slug: audio-click-respiri-riverbero
name: "Click di bocca, respiri e riverbero della stanza"
category: knowledge
type: knowledge
keywords: [audio, click, bocca, respiri, de-click, de-reverb, riverbero, stanza, eco, adeclick, artefatti]
related: [audio-denoise-conservativo, audio-compressione-expander-voce]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Click di bocca, respiri e riverbero della stanza

## Ricerca · come togliere click di bocca, respiri e riverbero dalla voce

## Regola
- **Click di bocca**: rimozione automatica sui pezzi divisi, poi ritocco manuale; gli strumenti automatici trovano anche falsi click (11 trovati, 2 reali) (3:49:29, 3:54:52).
- **Respiri**: non eliminarli tutti; dissolvenza in ingresso a inizio clip o expander dolce (sidechain 200–500 Hz, rilascio ~100 ms) (3:32:36, 4:01:29).
- **De-reverb**: compromesso fra coda residua e artefatti; il corso sceglie **45%** (60% troppo, 40% default) (3:40:58, 3:45:52).
- Nelle riparazioni sul file non cambiare il guadagno (3:53:05).

## Nel sistema
FFmpeg offre `adeclick`, `adeclip`: non ancora in `voice_chain`. Il de-reverb non è disponibile localmente.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-denoise-conservativo]]
- [[audio-compressione-expander-voce]]

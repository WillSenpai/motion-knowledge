---
id: knowledge-audio-catena-ordine-elaborazione
slug: audio-catena-ordine-elaborazione
name: "Ordine della catena audio: clip, traccia, master"
category: knowledge
type: knowledge
keywords: [audio, catena, ordine, effetti, gain, clip, traccia, master, submix, bus, flusso]
related: [audio-loudness-master-misura, audio-compressione-expander-voce]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Ordine della catena audio: clip, traccia, master

## Ricerca · in che ordine applicare gain effetti traccia e master nella catena audio

## Regola
- Ordine del segnale: **gain del clip → volume del clip (keyframe) → effetti del clip → effetti/volume della traccia → submix → master → normalizzazione in export** (0:47:32, 0:54:12).
- Gli effetti si applicano dall'alto in basso: l'ordine cambia il risultato (0:51:11).
- Dialogo su una traccia dedicata, con gli effetti a livello di traccia: una sola catena per tutte le clip (0:55:04, 2:00:39).
- Catena voce tipica: pulizia (denoise, click) → EQ correttivo → compressione → de-esser; sul master: compressione lenta e leggera → EQ di sagomatura → limiter true peak → meter (1:58:55, 2:36:19).
- Le riparazioni pesanti si fanno sul file (editor spettrale), il resto in timeline (1:33:53).
- Submix per gruppi (dialoghi, musica, effetti) per trattarli insieme (4:51:07, 5:09:45).

## Nel sistema
`mix.build_graph`: voce → `voice_chain` → bus; musica → bus con ducking; effetti → bus; amix → limiter di sicurezza → loudness sul master.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-loudness-master-misura]]
- [[audio-compressione-expander-voce]]

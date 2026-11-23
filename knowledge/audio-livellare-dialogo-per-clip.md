---
id: knowledge-audio-livellare-dialogo-per-clip
slug: audio-livellare-dialogo-per-clip
name: "Livellare il dialogo clip per clip prima degli effetti"
category: knowledge
type: knowledge
keywords: [audio, livellare, dialogo, match loudness, auto match, normalizzare, clip, microfono, gain, picco]
related: [audio-denoise-conservativo, audio-compressione-expander-voce]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Livellare il dialogo clip per clip prima degli effetti

## Ricerca · come livellare voci e clip con volumi diversi prima della compressione

## Regola
- Portare ogni clip di dialogo a un **livello nominale comune** prima di comprimere: la catena lavora meglio su un ingresso costante (1:04:09).
- Usare il **match di loudness**, non la normalizzazione sul picco: un picco isolato falsa tutto (1:05:49, 1:08:34).
- **Dividere** le clip con livelli irregolari prima del match: sul clip intero il guadagno trovato era +2 dB, sui pezzi deboli +19,7 e +26,6 dB (1:12:05).
- Un livello per ogni microfono/voce: si normalizzano separatamente (1:16:45).
- Con molte pause il target va abbassato (es. -25/-26 invece di -23) o la misura va fatta sul solo parlato; evitare di far intervenire il limiter del match (tetto -1 dB) (1:19:17, 1:20:44).
- Attenzione: alzare il gain alza anche il rumore di fondo, che poi va trattato (1:13:21).
- Le singole parole deboli si correggono con keyframe di volume (+2/+3 dB), non con più compressione (0:07:24, 4:08:45).

## Nel sistema
Analisi per asset in `registry` (LUFS, rumore di fondo, SNR). Il livellamento per clip non è ancora automatico: va fatto sui segmenti della trascrizione.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-denoise-conservativo]]
- [[audio-compressione-expander-voce]]

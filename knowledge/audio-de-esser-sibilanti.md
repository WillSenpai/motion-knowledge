---
id: knowledge-audio-de-esser-sibilanti
slug: audio-de-esser-sibilanti
name: "De-esser: domare le sibilanti"
category: knowledge
type: knowledge
keywords: [audio, de-esser, sibilanti, esse, eq dinamico, deesser, voce, aspro]
related: [audio-eq-voce-correttivo, audio-compressione-expander-voce]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# De-esser: domare le sibilanti

## Ricerca · come togliere le esse aspre della voce con il de-esser

## Regola
- Le sibilanti stanno tra **5 e 9,5 kHz** (a volte sopra 10–11 kHz): si trattano con un **de-esser**, non con un EQ statico che spegnerebbe tutta la voce (2:29:36, 2:30:04, 3:29:14).
- Riduzione di **4–6 dB** sulle esse; soglia intorno a -27/-30 dB (2:31:08).
- Alternativa: banda di **EQ dinamico** in compressione verso il basso, ratio 2–3:1, look-ahead 0,5 ms, rilascio ~20 ms, attacco rapidissimo (3:26:07).
- Trovare la sibilante con un loop breve, poi controllare con il delta (2:31:55, 3:31:00).
- Su una voce già trattata basta poco (5:06:20).

## Nel sistema
`voice_chain(process={"deesser": true})` → `deesser` di FFmpeg. Spento di default.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-eq-voce-correttivo]]
- [[audio-compressione-expander-voce]]

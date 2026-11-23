---
id: knowledge-audio-musica-sotto-voce-eq-ducking
slug: audio-musica-sotto-voce-eq-ducking
name: "Musica sotto la voce: livello, ducking, incavo EQ"
category: knowledge
type: knowledge
keywords: [audio, musica, voce, ducking, sidechain, eq sottrattivo, intelligibilità, livello musica, trackspacer, keyframe]
related: [audio-ducking-voce-prima, audio-montaggio-musica-battute]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Musica sotto la voce: livello, ducking, incavo EQ

## Ricerca · a che livello mettere la musica sotto la voce e come farle spazio con l'EQ

## Regola
- Sotto il parlato la musica scende di circa **10 dB**: il default di 18 dB del ducking automatico è troppo; dissolvenze di circa **1 s** (4:12:51, 4:15:57).
- **Incavo EQ** sulla musica nella zona dell'intelligibilità, **1,5–7 kHz**, circa **-5 dB** (7 solo per dimostrare) (4:18:59, 5:03:11). Più raffinato: EQ dinamico in sidechain (Trackspacer) (5:02:57).
- Le sezioni più dense della musica vanno compensate di qualche dB (fino a ~6 al cambio di sezione) (4:16:39).
- A fine parlato la musica risale, poi si chiude con una dissolvenza; abbassarla prima di un impatto (4:17:41, 4:47:23, 4:49:36).
- Alternative: keyframe manuali o compressione sidechain esterna (4:15:57, 5:00:16).

## Nel sistema
Ducking a inviluppo (10 dB di default) in `mix.duck_expression`; **`music[].carveDb`** → `equalizer` centrato a 3,24 kHz, 2,2 ottave (aggiunto il 23/11/2026, testato: -5 dB misurati sullo stem).

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-ducking-voce-prima]]
- [[audio-montaggio-musica-battute]]

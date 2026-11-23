---
id: knowledge-audio-loudness-master-misura
slug: audio-loudness-master-misura
name: "Loudness del master: normalizzare e misurare il file esportato"
category: knowledge
type: knowledge
keywords: [audio, loudness, LUFS, true peak, dBTP, master, normalizzazione, limiter, ebur128, loudnorm, youtube, shorts, clipping]
related: [audio-ducking-voce-prima]
updated: 2026-11-23
---
# Loudness del master: normalizzare e misurare il file esportato

## Ricerca · loudness lufs true peak master normalizzazione limiter youtube shorts clipping · master loudness measurement

## Regola
- Un solo motore di mix (FFmpeg) e **una sola** normalizzazione, sul master. Remotion riproduce il master senza normalizzarlo di nuovo.
- Profilo di partenza: -16 LUFS integrati, true peak ≤ -1 dBTP (`config/profili-loudness.json`). Non è universale: i profili per piattaforma restano da testare.
- Normalizzazione: guadagno lineare + limiter a 192 kHz con margine, ripetuta finché la misura rientra. `loudnorm` a due passaggi cade in modalità **dinamica** quando il true peak non lo permette (successo nella prova: input -25 LUFS con TP -6,9): la modalità dinamica ricomprime il mix intero, quindi è evitata.
- La misura si fa **sul file esportato** con `ebur128=peak=true` e un controllo incrociato pyloudnorm (scarto ≤ 0,5 LU). I numeri da soli non approvano il mix: serve l'ascolto.

## Evidenza
Prova del 23/11/2026: -16,1 LUFS (ebur128) / -16,16 (pyloudnorm), true peak -2,0 dBTP, 0 campioni in clipping. Il limiter ha ridotto i picchi di circa 4 dB: va verificato all'ascolto (attacchi della voce).

## Collegamenti
### RELATED_TO
- [[audio-ducking-voce-prima]]
- [[audio-loudness-target-piattaforme]]
- [[audio-limiter-true-peak-master]]

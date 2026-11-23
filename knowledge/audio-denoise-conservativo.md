---
id: knowledge-audio-denoise-conservativo
slug: audio-denoise-conservativo
name: "Riduzione del rumore conservativa"
category: knowledge
type: knowledge
keywords: [audio, rumore, denoise, noise reduction, noise print, fruscio, artefatti, afftdn, pulizia]
related: [audio-livellare-dialogo-per-clip, audio-click-respiri-riverbero]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Riduzione del rumore conservativa

## Ricerca · quanto ridurre il rumore di fondo della voce senza artefatti

## Regola
- Rumore costante a banda larga: riduzione con **impronta del rumore** (noise print), **una per microfono** (1:25:26, 1:29:41).
- Poca riduzione: il corso sceglie **8 dB** (provati 6–8), contro i 12 dB di default; **mai al 100%** (1:25:26).
- In Premiere: quantità **5–10%** sulle clip pulite per uniformare il fondo, 60–70% solo sulle clip molto rumorose o alzate di molto (2:02:45, 2:05:02, 2:06:15).
- Segni di eccesso: voce metallica, gorgoglii, code «acquose» (1:31:22). Confrontare sempre in bypass (2:03:15).
- Rumori che si sovrappongono al parlato (cigolii, colpi) si tolgono solo in parte con l'editor spettrale (1:41:04, 1:46:37).

## Nel sistema
`voice_chain(process={"denoiseDb": 6..8})` → `afftdn` (limite a 12 dB). DeepFilterNet resta un passaggio A/B separato (`audio-pipeline/voice_ab.py`). Spento di default.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-livellare-dialogo-per-clip]]
- [[audio-click-respiri-riverbero]]

---
id: knowledge-audio-loudness-target-piattaforme
slug: audio-loudness-target-piattaforme
name: "Loudness per piattaforma: target LUFS e true peak"
category: knowledge
type: knowledge
keywords: [audio, loudness, lufs, lkfs, youtube, podcast, tv, ebu r128, true peak, target, normalizzazione, mobile]
related: [audio-loudness-master-misura, audio-limiter-true-peak-master]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Loudness per piattaforma: target LUFS e true peak

## Ricerca · quanti LUFS per YouTube podcast e TV, target di loudness per piattaforma

## Regola
- Si misura la **loudness percepita** in LUFS (= LKFS, BS.1770), non il picco: l'orecchio sente più forte a 3 kHz che a 50 Hz a parità di dB (0:08:29).
- Target citati: **YouTube -14 LUFS**; **Apple Podcasts -16 LUFS, true peak ≤ -1 dBTP**; TV Europa -23; TV Nord America -24 (0:09:56, 2:36:19).
- Non affidarsi alla normalizzazione della piattaforma: chi è sotto target suona debole accanto agli altri, specie su telefono (0:13:15, 0:14:25).
- Avvicinarsi senza ossessione: per YouTube tra -15 e -14,5 LUFS è accettabile (2:38:24, 3:00:32).
- Misurare sul **solo parlato** quando ci sono molte pause: sul file intero la misura scende di circa 3 LU (1:23:39).
- Resettare il meter prima di misurare: la lettura integrata è cumulativa (2:45:35).

## Nel sistema
Profili in `produzione/sistema-audio/config/profili-loudness.json` (-14 social/YouTube approvato da William il 23/11/2026, -16 standard). Misura su file esportato in `audit_mix`.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-loudness-master-misura]]
- [[audio-limiter-true-peak-master]]

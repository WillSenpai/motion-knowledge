---
id: knowledge-audio-limiter-true-peak-master
slug: audio-limiter-true-peak-master
name: "Limiter true peak sul master"
category: knowledge
type: knowledge
keywords: [audio, limiter, true peak, dbtp, picchi, clipping, master, lookahead, loudness]
related: [audio-loudness-target-piattaforme, audio-loudness-master-misura]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Limiter true peak sul master

## Ricerca · come impostare il limiter sul master per true peak e loudness

## Regola
- Ultimo processore del master: limiter **true peak** con tetto **-1 dBTP** (2:39:44, 4:53:27).
- Valori del corso: look-ahead **12 ms**, release **200 ms** (2:39:44).
- Per salire di loudness si alza l'ingresso del limiter di pochi dB (+3 dB portò da -18 a circa -15 LUFS); oltre, meglio un compressore lento prima (2:41:53, 2:58:28).
- Come semplice protezione: nessun boost in ingresso (4:53:27).
- Il digitale satura a 0 dBFS: 24 bit danno 144 dB di dinamica, 16 bit 96 dB (0:10:48).

## Nel sistema
Master: guadagno lineare + limiter sovracampionato, ripetuto fino a ±0,2 LU dal target; verifica true peak sul file esportato (anche dopo AAC).

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-loudness-target-piattaforme]]
- [[audio-loudness-master-misura]]

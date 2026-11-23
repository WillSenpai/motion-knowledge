---
id: knowledge-audio-sincronia-deriva-latenza
slug: audio-sincronia-deriva-latenza
name: "Sincronia audio-video: battito, latenza, deriva"
category: knowledge
type: knowledge
keywords: [audio, sincronia, sync, deriva, drift, latenza, battito di mani, claqueur, ritardo acustico, stretch, doppio sistema]
related: [audio-sync-transiente-frame]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# Sincronia audio-video: battito, latenza, deriva

## Ricerca · come sincronizzare audio separato e correggere la deriva nel tempo

## Regola
- Sincronizzare per forma d'onda con l'audio di camera (funziona 9 volte su 10), poi verificare ascoltando i due audio insieme; il **battito di mani** è la sicurezza (0:57:21, 0:58:23, 0:59:05).
- Il suono viaggia a circa **1 ms ogni 30 cm**: a 3 m di distanza ~13 ms di ritardo sull'audio di camera (1:00:01). I radiomicrofoni digitali aggiungono ~3 ms (1:50:36).
- **Deriva** tra dispositivi: si allineano inizio e fine e si stira la clip (es. 1 fotogramma su un'ora ≈ 0,01%) mantenendo l'intonazione; con telefoni/Zoom/Riverside servono 5–10 tagli (1:53:41, 1:56:38, 1:57:44).

## Nel sistema
I tempi del planner sono esatti in campioni (`timeline.frame_to_sample`). Correzione di deriva e latenza non implementata.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-sync-transiente-frame]]

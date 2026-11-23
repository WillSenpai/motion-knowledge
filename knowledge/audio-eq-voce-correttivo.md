---
id: knowledge-audio-eq-voce-correttivo
slug: audio-eq-voce-correttivo
name: "EQ correttivo della voce: passa-alto, sweep, aria"
category: knowledge
type: knowledge
keywords: [audio, eq, equalizzatore, voce, passa-alto, high pass, sweep, fango, nasale, aria, shelf, q]
related: [audio-catena-ordine-elaborazione, audio-de-esser-sibilanti]
source: "Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo)"
updated: 2026-11-23
---
# EQ correttivo della voce: passa-alto, sweep, aria

## Ricerca · come equalizzare la voce: passa-alto, frequenze fastidiose e aria

## Regola
- **Passa-alto** sulla voce a **70–75 Hz**, 24 dB/ottava (48 nei casi difficili); meglio ancora adattarlo allo spettro: se l'energia utile parte da ~150 Hz si taglia sotto ~100 Hz (2:10:09, 3:25:19).
- **Sweep**: una campana stretta (Q 2–2,5) alzata di 5–6 dB (max 10) si fa scorrere per trovare le zone fastidiose, poi si **taglia di 3–5 dB**: tipiche ~250 Hz (ovattato/nasale) e ~520 Hz (aggressivo) (2:13:10, 2:15:17).
- **Aria**: shelf alto a 8,5–10 kHz, **+2 dB**, con prudenza (2:16:18).
- Correttivo prima, creativo dopo (2:08:35). Nel confronto A/B compensare il guadagno, altrimenti vince il più forte (2:17:52).
- Sul master solo ritocchi di ±1–2 dB (max 3) e un passa-alto a 20 Hz (2:43:39).
- Voce già processata: intervenire il minimo (es. +lieve a 13 kHz, −lieve a 280 Hz) (5:04:34).

## Nel sistema
`voice_chain(process={"highpassHz": 75})`. Lo sweep richiede ascolto: non automatizzato.

## Fonte
Corso Envato «How to Edit Audio in Premiere Pro» (https://www.youtube.com/watch?v=Fg3EvolPrDo), tempi indicati tra parentesi. Sintesi in parole nostre; i valori sono quelli detti o mostrati nel corso (Premiere Pro/Audition), tradotti dove possibile in filtri FFmpeg.

## Collegamenti
### RELATED_TO
- [[audio-catena-ordine-elaborazione]]
- [[audio-de-esser-sibilanti]]

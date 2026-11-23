---
id: knowledge-audio-ducking-voce-prima
slug: audio-ducking-voce-prima
name: "Ducking voce-prima: abbassare la musica sotto il parlato"
category: knowledge
type: knowledge
keywords: [audio, ducking, musica, voce, narrazione, sidechain, inviluppo, attack, release, hold, mix, missaggio, intelligibilità]
related: [audio-loudness-master-misura, audio-densita-sfx-silenzio]
updated: 2026-11-23
---
# Ducking voce-prima: abbassare la musica sotto il parlato

## Ricerca · ducking abbassare la musica sotto la voce sidechain inviluppo mix narrazione · voice-first ducking music under speech

## Regola
Gerarchia: voce comprensibile > musica di sostegno > effetti. La musica si abbassa nelle finestre di parlato e risale con gradualità.

- **Inviluppo deterministico** (default): finestre di parlato dal VAD della voce, rampe lineari attack 0,12 s, hold 0,15 s, release 0,45 s, riduzione 8–12 dB. Finestre vicine si fondono per evitare il pompaggio fra le parole.
- **Sidechain** (`sidechaincompress` di FFmpeg): alternativa quando la voce non è segmentabile; meno prevedibile.
- Non correggere un mix sbagliato alzando il master: si regola il rapporto fra i bus.

## Misura (non a orecchio)
La riduzione si misura sullo **stem musica** confrontato con la sua copia senza ducking nelle stesse finestre di parlato. Sul master è inaffidabile. Prova del 23/11/2026 su fixture: riduzione misurata 10,0 dB (richiesti 10), voce sopra la musica di 13,2 dB nel parlato.

## Codice
`produzione/sistema-audio/audiosys/mix.py` (`duck_expression`, `audit_mix`).

## Collegamenti
### RELATED_TO
- [[audio-loudness-master-misura]]
- [[audio-densita-sfx-silenzio]]
- [[audio-musica-sotto-voce-eq-ducking]]

---
id: knowledge-audio-sync-transiente-frame
slug: audio-sync-transiente-frame
name: "Sincronizzare il transiente di un effetto sonoro al frame visivo"
category: knowledge
type: knowledge
keywords: [audio, sfx, effetto sonoro, sincronizzazione, sync, transiente, frame, offset, campioni, fps, 29.97, sound design, whoosh, impact]
related: [cut-sync-at-motion-peak, audio-densita-sfx-silenzio]
updated: 2026-11-23
---
# Sincronizzare il transiente di un effetto sonoro al frame visivo

## Ricerca · sincronizzare effetto sonoro sfx al frame transiente offset whoosh impact sul movimento · audio sync transient to frame

## Regola
Il punto che l'orecchio percepisce come «colpo» non è l'inizio del file: è il **transiente** (o il picco, per whoosh e passaggi). Si misura una volta all'import (`timing.transientSeconds`, `timing.peakSeconds` nella scheda dell'asset) e si anticipa il file di quell'offset, così il colpo cade esattamente sul frame visivo.

- Attacchi, comparse, click, pop, impatti → sync sul **transiente**.
- Whoosh, whip pan, transizioni di camera → sync sul **picco** (il punto di massima velocità, come per il taglio sul picco del movimento).
- Fps come frazione esatta (29,97 = 30000/1001); posizione in **campioni interi** calcolata dal frame, mai sommando durate: nessun errore cumulativo.

## Verifica
Il test `TestSyncRender` del sistema audio piazza un SFX con 50 ms di silenzio iniziale al frame di un evento a 29,97 fps, mixa con FFmpeg e misura il transiente nel file prodotto: errore < 1 ms (23/11/2026).

## Dove si usa
- Codice: `produzione/sistema-audio/audiosys/timeline.py` (`frame_to_sample`, `plan`).
- Catalogo asset (separato dal vault): `produzione/sistema-audio/archivio/`.

## Collegamenti
### RELATED_TO
- [[cut-sync-at-motion-peak]]
- [[audio-densita-sfx-silenzio]]

---
id: knowledge-audio-densita-sfx-silenzio
slug: audio-densita-sfx-silenzio
name: "Densità degli effetti sonori: quando non mettere un suono"
category: knowledge
type: knowledge
keywords: [audio, sfx, effetti sonori, densità, silenzio, whoosh, ripetizione, voce, sound design, evento visivo, kinetic typography, quando evitare]
related: [audio-sync-transiente-frame, audio-ducking-voce-prima]
updated: 2026-11-23
---
# Densità degli effetti sonori: quando non mettere un suono

## Ricerca · quanti effetti sonori mettere densità sfx silenzio evitare whoosh a ogni movimento ripetizioni · sfx density when to stay silent

## Regola (euristica iniziale, da confermare con l'ascolto)
Il silenzio è una scelta di regia. Un suono per ogni movimento rende il video stereotipato e copre la voce.

| Situazione | Scelta di default |
|---|---|
| Ingresso di testo rapido | whoosh breve e morbido (-18 dB circa) |
| Fade lento, uscita di testo, taglio netto | nessun effetto |
| Fine di un contatore | un solo pop leggero alla fine, mai un tick per numero |
| Cambio di sezione importante | impact (eventualmente con riser), solo se non cade sopra una frase |
| Due eventi a meno di 0,6 s | si sonorizza solo il primo (salvo priorità alta) |
| Più di 5 effetti in 10 s | i successivi tacciono |
| Stesso asset entro 8 s | si sceglie un'alternativa |
| Effetto sopra il parlato | -6 dB extra; gli effetti non voice-safe (impact pesanti) si eliminano |

Le regole sono in `produzione/sistema-audio/config/regole-sfx.json` (mappa tecnica visiva → evento audio → effetto). Il planner registra per ogni evento silenziato il **motivo**.

## Evidenza
Prova tecnica su fixture del 23/11/2026: 11 eventi visivi → 7 effetti (4 asset diversi) e 4 silenzi motivati (densità, fade lento, impact non voice-safe sul parlato). Ascolto umano pendente: è una prova del meccanismo, non del gusto.

## Collegamenti
### RELATED_TO
- [[audio-sync-transiente-frame]]
- [[audio-ducking-voce-prima]]

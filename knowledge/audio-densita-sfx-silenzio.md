---
id: knowledge-audio-densita-sfx-silenzio
slug: audio-densita-sfx-silenzio
name: "Densità degli effetti sonori: quando non mettere un suono"
category: knowledge
type: knowledge
keywords: [audio, sfx, effetti sonori, densità, silenzio, gancio, hook, primi secondi, intro, whoosh, ripetizione, voce, sound design, evento visivo, kinetic typography, quando evitare]
related: [audio-sync-transiente-frame, audio-ducking-voce-prima]
updated: 2026-12-08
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

## Eccezione: il gancio dei primi secondi (William, 08/12/2026)
Nei primi secondi la densità si inverte: chi scorre decide se restare, quindi l'intro deve essere piena e presente. La zona gancio (primi 4 s, o fino al primo colpo forte) ha:
- un suono al fotogramma 0 (colpo basso, tipo sub drop: si sente ma non copre le parole);
- un effetto su ogni momento visivo e un accento sulle parole chiave della voce;
- un riser che sale verso il colpo forte;
- 0,12 s minimi tra due effetti, fino a 14 in 10 s, +3 dB;
- i suoni del gancio non contano per la densità dei secondi dopo.

`regole-sfx.json` → `gancioPredefinito`; la scheda lo allunga con `"gancio": {"fino_ms": …}`. Se un piano lascia meno di 6 effetti nei primi 4 s, o niente al fotogramma 0, scatta l'alt `gancio-debole`.

Evidenza: reel Amazon Ergo, 08/12/2026. William: «All'inizio ci sono pochi effetti… i primi 4 secondi devono essere fondamentali». Con la zona gancio (7 effetti nei primi 4 s invece di 5, altri 6 fino a «regala» a 5,1 s) all'ascolto: «Così è perfetto». Misura: effetti 3 dB sotto la voce nel primo secondo, poi 6-15 dB sotto.

## Evidenza
Prova tecnica su fixture del 23/11/2026: 11 eventi visivi → 7 effetti (4 asset diversi) e 4 silenzi motivati (densità, fade lento, impact non voice-safe sul parlato). Ascolto umano pendente: è una prova del meccanismo, non del gusto.

## Collegamenti
### RELATED_TO
- [[audio-sync-transiente-frame]]
- [[audio-ducking-voce-prima]]

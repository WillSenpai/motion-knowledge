---
id: motion-152
slug: chat-bubble-tail
name: Fumetto con coda
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «chat-bubble-tail»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["fumetto","con","coda","chat","bubble","tail"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Fumetto con coda

## Ricerca · fumetto con coda chat bubble tail

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-152`, categoria ui. Fumetto di chat: rettangolo arrotondato più un triangolo per la coda, stesso colore del pulsante. Il testo sta nel corpo; il fumetto entra con scala e dissolvenza.

## 2. Obiettivo visivo
Un rettangolo arrotondato convertito in Bezier con un punto o un triangolo aggiunto per la coda, nello stesso colore del pulsante.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fumetto piccolo e invisibile.
- Fine: Fumetto a scala 1 con la coda in basso a sinistra e il testo al centro.

## 5. Riferimenti e provenienza
- That Text Bubble Animation will Save You Hours  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=IsViVfqfEkc&t=48s (0:48–1:13)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=268s (4:28–5:29)

In After Effects (dalla fonte):
- Round Rectangle tool, stroke e fill attivi, colore scelto
- Tasto destro sul percorso, Convert to Bezier Path
- G per lo strumento Pan, crea un punto e allungalo
- Rounded rectangle per il corpo del fumetto, colore dal pulsante
- Penna per il triangolo della coda, stesso colore
- Alt + trascinamento con lo strumento penna per arrotondare gli angoli

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fumetto` (group, dentro `frame`)
- `corpo` (shape, dentro `fumetto`)
- `coda` (svg, dentro `fumetto`)
- `codaForma` (path, dentro `coda`)
- `testo` (text, dentro `fumetto`)

## 7. Principio di animazione
Un rettangolo arrotondato convertito in Bezier con un punto o un triangolo aggiunto per la coda, nello stesso colore del pulsante.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `fumetto.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `fumetto.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power3.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: back.out(1.5) (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "Ciao!" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `colore` | color | "#3b2bd0" | Colore del fumetto e della coda |
| `colorTesto` | color | "#ffffff" | Colore del testo |
| `larghezza` | number | 640 | Larghezza del corpo (px) |
| `altezza` | number | 340 | Altezza del corpo (px) |
| `raggio` | number | 70 | Raggio degli angoli (px) |
| `scalaIniziale` | number | 0.6 | Scala di partenza |
| `easing` | easing | "back.out(1.5)" | Easing dell'entrata |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione del testo (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La coda è un triangolo separato (viewBox 120×100) posato sul bordo inferiore sinistro del corpo con una trasformazione statica; è dello stesso colore del corpo, così le due forme si fondono.
- Il video unisce coda e corpo in un solo percorso Bezier con la penna: qui sono due elementi sovrapposti dello stesso colore (nessun contorno, quindi nessuna cucitura visibile).
- Il rimbalzo del pulsante è approssimato con back.out(1.5). Scala di partenza, durata e dimensioni sono stime: il video non cita valori.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `chat-bubble-tail`, `chat-bubble-tail--angoli-netti`, `chat-bubble-tail--messaggio-lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/chat-bubble-tail/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/chat-bubble-tail/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto angoli-netti](../library/techniques/chat-bubble-tail/previews/angoli-netti/confronto.json)
- [confronto default](../library/techniques/chat-bubble-tail/previews/default/confronto.json)
- [confronto messaggio-lungo](../library/techniques/chat-bubble-tail/previews/messaggio-lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [angoli-netti](../library/techniques/chat-bubble-tail/previews/angoli-netti/foglio.jpg) · [default](../library/techniques/chat-bubble-tail/previews/default/foglio.jpg) · [messaggio-lungo](../library/techniques/chat-bubble-tail/previews/messaggio-lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

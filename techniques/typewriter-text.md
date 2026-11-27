---
id: motion-040
slug: typewriter-text
name: Testo a macchina da scrivere
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «typewriter-text»)"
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
keywords: ["testo","macchina","scrivere","typewriter","text"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo a macchina da scrivere

## Ricerca · testo macchina scrivere typewriter text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-040`, categoria testo. Il testo compare carattere per carattere (effetto Typewriter, o range selector 0-100% con morbidezza 0). Si parte da poche lettere già visibili (3 nel tutorial, oppure dal 50-60% per non attendere) e l'easing F9 (inOut) rende la scrittura lenta agli estremi e veloce al centro.

## 2. Obiettivo visivo
Il testo appare carattere per carattere con l'effetto Typewriter (o un range selector 0-100% con morbidezza 0). I keyframe di inizio/fine regolano velocità e quanti caratteri restano; F9 rende la scrittura lenta agli estremi e veloce al centro; si può partire dal 50-60% per non attendere.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo le prime lettere del testo (3 per default).
- Fine: Testo completo.

## 5. Riferimenti e provenienza
- How to Animate IPhone Calendar (bart-vfx) — https://www.youtube.com/watch?v=BVfJAGPIvG0&t=60s (1:00–1:30)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=279s (4:39–5:00)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=216s (3:36–3:56)
- The Only Movement You Need To Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I3nEgsPc0mQ&t=605s (10:05–10:25)
- Grab Attention with Text Animations (bart-vfx) — https://www.youtube.com/watch?v=OCmevvDMdtg&t=99s (1:39–2:02)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=557s (9:17–10:05)

In After Effects (dalla fonte):
- Applica l'effetto Typewriter al layer di testo
- Crea un keyframe nel punto in cui si vedono solo le prime tre lettere
- Elimina il primo keyframe e sposta il tempo
- Digitare il testo nel livello di ricerca o usare il testo del preset
- Applicare l'effetto Typewriter
- Aprire i keyframe e regolarne i tempi per la comparsa
- Applica Typewriter al testo
- Seleziona i keyframe e applica F9
- Applicare l'effetto Typewriter sul testo del commento
- Eliminare la fine dell'animazione e partire al 50-60% invece dello 0%

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Il testo appare carattere per carattere con l'effetto Typewriter (o un range selector 0-100% con morbidezza 0). I keyframe di inizio/fine regolano velocità e quanti caratteri restano; F9 rende la scrittura lenta agli estremi e veloce al centro; si può partire dal 50-60% per non attendere.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `testo.chars`: t=`0` → `lettereIniziali`; t=`1` → `lettereTotali` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: linear, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "3 novembre 1987" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `lettereIniziali` | integer | 3 | Lettere già visibili all'inizio |
| `lettereTotali` | integer | 15 | Lettere alla fine (almeno la lunghezza del testo) |
| `easing` | easing | "power2.inOut" | Easing (F9 = lento agli estremi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il numero di lettere visibili è il valore del keyframe: lettereTotali va impostato almeno uguale alla lunghezza del testo (se è maggiore il testo risulta completo prima della fine). Default 15 = «3 novembre 1987».
- Durata di 45 fotogrammi (1,5 s) stimata: nel tutorial i keyframe si regolano a occhio.
- Il cursore e il ritardo di 1 fotogramma dell'emoji non sono modellati.
- Il testo è centrato sulla parte visibile: scrivendo, il box si allarga e le lettere già scritte si spostano a sinistra. Per un punto di partenza fisso usare un testo allineato a sinistra nella produzione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `typewriter-text`, `typewriter-text--dal-50-percento`, `typewriter-text--lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/typewriter-text/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/typewriter-text/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-50-percento](../library/techniques/typewriter-text/previews/dal-50-percento/confronto.json)
- [confronto default](../library/techniques/typewriter-text/previews/default/confronto.json)
- [confronto lenta](../library/techniques/typewriter-text/previews/lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-50-percento](../library/techniques/typewriter-text/previews/dal-50-percento/foglio.jpg) · [default](../library/techniques/typewriter-text/previews/default/foglio.jpg) · [lenta](../library/techniques/typewriter-text/previews/lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

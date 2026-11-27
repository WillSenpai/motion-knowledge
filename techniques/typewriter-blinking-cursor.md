---
id: motion-181
slug: typewriter-blinking-cursor
name: Typewriter con cursore lampeggiante
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «typewriter-blinking-cursor»)"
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
keywords: ["typewriter","con","cursore","lampeggiante","blinking","cursor"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Typewriter con cursore lampeggiante

## Ricerca · typewriter con cursore lampeggiante blinking cursor

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-181`, categoria testo. Il testo si scrive da sinistra a destra, lettera per lettera, con un cursore che lampeggia di continuo e segue la fine del testo (Blinking Cursor / Typewriter Console). Testo allineato a sinistra: se fosse centrato si rivelerebbe dal centro. Il cursore è affiancato al testo in una riga flessibile, quindi avanza da solo con la larghezza visibile.

## 2. Obiettivo visivo
Il testo si scrive da sinistra a destra con un cursore lampeggiante automatico, il cui lampeggio viene rallentato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna lettera, cursore acceso a sinistra.
- Fine: Testo completo con il cursore che continua a lampeggiare dopo l'ultima lettera.

## 5. Riferimenti e provenienza
- 5 Text Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=oveMo0zgiqI&t=46s (0:46–1:30)

In After Effects (dalla fonte):
- Scrivere il testo con paragrafo allineato a sinistra (una centrale lo rivelerebbe dal centro).
- Applicare Blinking Cursor (Typewriter Console) al livello.
- Impostare la velocità del lampeggio a 2.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riga` (group, dentro `frame`)
- `testo` (text, dentro `riga`)
- `cursore` (shape, dentro `riga`)

## 7. Principio di animazione
Il testo si scrive da sinistra a destra con un cursore lampeggiante automatico, il cui lampeggio viene rallentato.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `testo.chars`: t=`0` → `0`; t=`fineScrittura` → `lettereTotali` (`easingScrittura`); t=`1` → `lettereTotali`
- `cursore.opacity`: t=`0` → `1`; t=`0.082333` → `1`; t=`0.083333` → `0`; t=`0.165667` → `0`; t=`0.166667` → `1`; t=`0.249` → `1`; t=`0.25` → `0`; t=`0.332333` → `0`; t=`0.333333` → `1`; t=`0.415667` → `1`; t=`0.416667` → `0`; t=`0.499` → `0`; t=`0.5` → `1`; t=`0.582333` → `1`; t=`0.583333` → `0`; t=`0.665667` → `0`; t=`0.666667` → `1`; t=`0.749` → `1`; t=`0.75` → `0`; t=`0.832333` → `0`; t=`0.833333` → `1`; t=`0.915667` → `1`; t=`0.916667` → `0`; t=`0.999` → `0`; t=`1` → `0`

## 10. Curve di easing
- `easingScrittura`: linear (alternative: power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "Buongiorno mondo" | Testo (una sola riga) |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `lettereTotali` | integer | 16 | Lettere alla fine (almeno la lunghezza del testo) |
| `fineScrittura` | number | 0.6 | Quando finisce la scrittura (0-1 della durata; poi resta il solo cursore) |
| `easingScrittura` | easing | "linear" | Easing della scrittura |
| `margineSinistro` | number | 110 | Margine sinistro del testo (px) |
| `larghezzaCursore` | number | 14 | Larghezza del cursore (px) |
| `altezzaCursore` | number | 100 | Altezza del cursore (px) |
| `coloreCursore` | color | "#f4efe6" | Colore del cursore |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 80 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Velocità di lampeggio 2 del tutorial: 6 lampeggi sulla durata (default 90 fotogrammi = 2 al secondo). I fotogrammi chiave sono a posizioni fisse (1/12 della durata): se si cambia la durata cambia anche la frequenza di lampeggio.
- lettereTotali va impostato almeno uguale alla lunghezza del testo (default 16 = «Buongiorno mondo»).
- Il cursore lampeggia anche durante la scrittura (come l'effetto automatico). Fine della scrittura al 60% della durata, linear, margine sinistro, dimensioni e colore del cursore sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `typewriter-blinking-cursor`, `typewriter-blinking-cursor--cursore-largo`, `typewriter-blinking-cursor--lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/typewriter-blinking-cursor/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/typewriter-blinking-cursor/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cursore-largo](../library/techniques/typewriter-blinking-cursor/previews/cursore-largo/confronto.json)
- [confronto default](../library/techniques/typewriter-blinking-cursor/previews/default/confronto.json)
- [confronto lenta](../library/techniques/typewriter-blinking-cursor/previews/lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cursore-largo](../library/techniques/typewriter-blinking-cursor/previews/cursore-largo/foglio.jpg) · [default](../library/techniques/typewriter-blinking-cursor/previews/default/foglio.jpg) · [lenta](../library/techniques/typewriter-blinking-cursor/previews/lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

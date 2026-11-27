---
id: motion-117
slug: text-bounce-expression
name: Testo con rimbalzo da espressione
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «text-bounce-expression»)"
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
keywords: ["testo","con","rimbalzo","espressione","text","bounce","expression"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo con rimbalzo da espressione

## Ricerca · testo con rimbalzo espressione text bounce expression

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-117`, categoria testo. Le parole entrano con un movimento di posizione rigido e rimbalzano dopo l'arrivo; ogni parola è sfasata di 1-2 fotogrammi dalla precedente, così il rimbalzo si propaga lungo la frase. Una breve sfocatura iniziale simula il motion blur dei primi fotogrammi. Approssima l'espressione di rimbalzo applicata a Position in After Effects.

## 2. Obiettivo visivo
Un'espressione di rimbalzo sulla posizione fa rimbalzare la parola dopo l'ingresso; un keyframe con easing o lo sfasamento di 1-2 frame tra le parole propaga il rimbalzo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parole fuori posto di `distanza` verso `direzione`, invisibili e sfocate.
- Fine: Parole in posizione, nitide, dopo l'oscillazione smorzata.

## 5. Riferimenti e provenienza
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=20s (0:20–2:19)
- How to actually make Trending UI Animations in After Effects! (bart-vfx) — https://www.youtube.com/watch?v=YXOSnWXWo_I&t=1097s (18:17–20:29)
- 5 Text Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=oveMo0zgiqI&t=323s (5:23–7:19)

In After Effects (dalla fonte):
- Type tool per la parola "smooth", poi centrare il livello
- Incollare l'espressione di rimbalzo dai commenti del video (il testo non è nel parlato): P per position, Alt+clic sullo stopwatch, incolla
- Primo keyframe dopo tre o quattro frame e posizione Y spostata verso l'alto
- Selezionare i due keyframe, F9 per easy ease, poi nel graph editor trascinare l'handle del secondo keyframe a sinistra e poi in alto per ripristinare il rimbalzo
- Accorciare il movimento di un frame per avere il motion blur già dall'inizio
- Strumento Type: testo in colore della barra, compresso per non sovrapporsi alla barra
- Collegare il testo al controller con pick whip nel punto in cui il movimento si ferma
- Keyframe di posizione con l'espressione di rimbalzo
- Duplicare il testo, spostare i keyframe in basso e sfasare di circa due frame
- Scrivere la parola, premere P e applicare l'espressione di rimbalzo dai commenti (Alt+clic sullo stopwatch).

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `titolo` (text-split, dentro `frame`)

## 7. Principio di animazione
Un'espressione di rimbalzo sulla posizione fa rimbalzare la parola dopo l'ingresso; un keyframe con easing o lo sfasamento di 1-2 frame tra le parole propaga il rimbalzo.

## 8. Scomposizione temporale
Default: 32 fotogrammi a 30 fps (0-31).

## 9. Keyframe e trasformazioni
- `titolo.translate` (stagger): t=`0` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `titolo.opacity` (stagger): t=`0` → `0`; t=`0.12` → `1` (`power2.out`); t=`1` → `1`
- `titolo.blur` (stagger): t=`0` → `sfocatura`; t=`0.25` → `0` (`power2.out`); t=`1` → `0`

## 10. Curve di easing
- `easing`: spring(0.5) (alternative: spring(0.4), spring(0.6), back.out(1.5), back.out(1.7)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "smooth bounce" | Testo (le parole rimbalzano una dopo l'altra) |
| `durationInFrames` | integer | 32 | Durata (fotogrammi) |
| `direzione` | enum | "up" | Direzione di partenza |
| `distanza` | number | 260 | Distanza di partenza (px) |
| `staggerFrames` | integer | 2 | Sfasamento tra le parole (fotogrammi) |
| `sfocatura` | number | 14 | Sfocatura iniziale (px, motion blur) |
| `easing` | easing | "spring(0.5)" | Rimbalzo (approssima l'espressione) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- L'espressione di rimbalzo (nei commenti del video, non nel parlato) non è nota: la resa usa spring(0.4-0.6) o back.out(1.4-1.7). Approssimazione dichiarata, non l'oscillazione esatta.
- Valori di Bart: keyframe a 3-4 fotogrammi di distanza, sfasamento di 2 fotogrammi tra i livelli, movimento di 4 fotogrammi. Distanza, sfocatura, font e testo sono stimati.
- Il keyframe con easing e il «ripristino del rimbalzo» nel graph editor sono assorbiti dall'easing finale: non c'è un picco separato.
- Lo sfasamento è per parola (split words); per lo sfasamento per lettera usare bounce-posizione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-bounce-expression`, `text-bounce-expression--dal-basso-back`, `text-bounce-expression--senza-blur-lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-bounce-expression/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-bounce-expression/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-basso-back](../library/techniques/text-bounce-expression/previews/dal-basso-back/confronto.json)
- [confronto default](../library/techniques/text-bounce-expression/previews/default/confronto.json)
- [confronto senza-blur-lento](../library/techniques/text-bounce-expression/previews/senza-blur-lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-basso-back](../library/techniques/text-bounce-expression/previews/dal-basso-back/foglio.jpg) · [default](../library/techniques/text-bounce-expression/previews/default/foglio.jpg) · [senza-blur-lento](../library/techniques/text-bounce-expression/previews/senza-blur-lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

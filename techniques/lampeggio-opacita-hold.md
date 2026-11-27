---
id: motion-109
slug: lampeggio-opacita-hold
name: Lampeggio di opacità a scatti
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «lampeggio-opacita-hold»)"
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
keywords: ["lampeggio","opacità","scatti","opacita","hold"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Lampeggio di opacità a scatti

## Ricerca · lampeggio opacità scatti opacita hold

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-109`, categoria effetto. L'opacità alterna 100% e 0% ogni due fotogrammi con Toggle Hold (nessun grigio intermedio): un cursore che lampeggia e un livello chiaro in modalità Overlay che sfarfalla sfasato di un fotogramma, per una texture che pulsa netta.

## 2. Obiettivo visivo
L'opacità alterna 0% e 100% ogni uno o due frame con Toggle Hold, oppure in ping-pong con loopOut('pingpong'), per un cursore o una texture che lampeggia netta senza grigi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cursore acceso; livello chiaro spento.
- Fine: Cursore spento (ultimo mezzo ciclo), livello chiaro spento.

## 5. Riferimenti e provenienza
- Grab Attention with Text Animations (bart-vfx) — https://www.youtube.com/watch?v=OCmevvDMdtg&t=144s (2:24–2:46)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=194s (3:14–3:34)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=805s (13:25–14:05)

In After Effects (dalla fonte):
- keyframe di opacita con 0% a +2 frame, poi 100% a +2 frame
- copiare gli ultimi due keyframe e incollarli a +1 frame
- selezionare tutti i keyframe, clic destro > Toggle Hold Keyframe
- Texture Labs 'Glass 120' sul timeline come sfondo
- Nuovo solid quasi bianco chiamato WhiteBG, ritagliato con il Rectangle tool sulla posizione del soggetto
- Modalità del layer WhiteBG: Overlay
- Opacity: keyframe con T, poi un fotogramma dopo valore 0%; copia e incolla dei due keyframe per ripetere il flicker
- Paper 361 sopra il testo, posizionata a sinistra, modalità Overlay, track matte collegato al WhiteBG e poi al null 'all one'
- Keyframe di Opacity del cursore, portato a 0%
- Alt+click sullo stopwatch, espressione loopOut('pingpong')

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scenaFondo` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `cursore` (shape, dentro `scena`)
- `flicker` (shape, dentro `frame`)

## 7. Principio di animazione
L'opacità alterna 0% e 100% ogni uno o due frame con Toggle Hold, oppure in ping-pong con loopOut('pingpong'), per un cursore o una texture che lampeggia netta senza grigi.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `cursore.opacity`: t=`0` → `opacitaOn`; t=`0.090909` → `opacitaOn`; t=`0.181818` → `opacitaOff`; t=`0.272727` → `opacitaOff`; t=`0.363636` → `opacitaOn`; t=`0.454545` → `opacitaOn`; t=`0.545455` → `opacitaOff`; t=`0.636364` → `opacitaOff`; t=`0.727273` → `opacitaOn`; t=`0.818182` → `opacitaOn`; t=`0.909091` → `opacitaOff`; t=`1` → `opacitaOff`
- `flicker.opacity`: t=`0` → `opacitaOff`; t=`0.090909` → `opacitaOn`; t=`0.181818` → `opacitaOn`; t=`0.272727` → `opacitaOff`; t=`0.363636` → `opacitaOff`; t=`0.454545` → `opacitaOn`; t=`0.545455` → `opacitaOn`; t=`0.636364` → `opacitaOff`; t=`0.727273` → `opacitaOff`; t=`0.818182` → `opacitaOn`; t=`0.909091` → `opacitaOn`; t=`1` → `opacitaOff`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BLINK" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 12 | Durata (fotogrammi: fissa, 6 mezzi cicli di 2 fotogrammi) |
| `opacitaOn` | number | 100 | Opacità «acceso» (%) |
| `opacitaOff` | number | 0 | Opacità «spento» (%) |
| `coloreCursore` | color | "#ffb27a" | Colore del cursore |
| `coloreFlicker` | color | "#f6f3ee" | Colore del livello chiaro (quasi bianco) |
| `coloreScena` | color | "#26324d" | Scena: colore |

## 13. Limitazioni tecniche
- Toggle Hold: ogni cambio avviene in un solo fotogramma e tra un cambio e l'altro il valore resta fermo (coppie di keyframe adiacenti, t = fotogramma/11): mai valori intermedi tranne l'istante del salto, interpolato su un fotogramma intero.
- Il loopOut('pingpong') dell'espressione è «srotolato»: la sequenza on/off è scritta fino al 12° fotogramma; non c'è un ciclo infinito. La durata è fissa a 12 fotogrammi.
- Valori del tutorial: opacità 100/0, intervallo 2 fotogrammi, sfasamento 1 fotogramma tra le due tracce, modalità Overlay. Le texture Texture Labs/Paper 361 e il track matte sul WhiteBG non sono modellati: il flicker è un velo chiaro a tutto quadro. Posizione e colori sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lampeggio-opacita-hold`, `lampeggio-opacita-hold--rosso`, `lampeggio-opacita-hold--tenue`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lampeggio-opacita-hold/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lampeggio-opacita-hold/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lampeggio-opacita-hold/previews/default/confronto.json)
- [confronto rosso](../library/techniques/lampeggio-opacita-hold/previews/rosso/confronto.json)
- [confronto tenue](../library/techniques/lampeggio-opacita-hold/previews/tenue/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9990 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lampeggio-opacita-hold/previews/default/foglio.jpg) · [rosso](../library/techniques/lampeggio-opacita-hold/previews/rosso/foglio.jpg) · [tenue](../library/techniques/lampeggio-opacita-hold/previews/tenue/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

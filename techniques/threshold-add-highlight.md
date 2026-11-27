---
id: motion-212
slug: threshold-add-highlight
name: CC Threshold con Add
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «threshold-add-highlight»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["threshold","con","add","highlight"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# CC Threshold con Add

## Ricerca · threshold con add highlight

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-212`, categoria effetto. CC Threshold (60-70) su un livello di regolazione isola le zone luminose in bianco e nero; con la modalità Add il nero non aggiunge nulla e resta solo il bianco, che evidenzia il soggetto luminoso. Qui una copia della scena passa per il filtro soglia ed è sommata (plus-lighter) alla scena originale.

## 2. Obiettivo visivo
CC Threshold (60-70) isola il soggetto luminoso e la modalità Add rimuove i neri, lasciando solo il soggetto evidenziato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena originale, nessuna evidenza (opacità 0 del livello Add).
- Fine: Le zone sopra la soglia sono sommate in bianco puro sulla scena: il soggetto luminoso risalta, il resto resta com'è.

## 5. Riferimenti e provenienza
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=225s (3:45–4:07)

In After Effects (dalla fonte):
- Adjustment layer con CC Threshold, tra 60 e 70 per l'intensità
- Modalità del layer su Add

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxSoglia` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (image, dentro `scena`)
- `testo` (text, dentro `scena`)
- `evidenza` (group, dentro `frame`)
- `sfondoCopia` (image, dentro `evidenza`)
- `testoCopia` (text, dentro `evidenza`)

## 7. Principio di animazione
CC Threshold (60-70) isola il soggetto luminoso e la modalità Add rimuove i neri, lasciando solo il soggetto evidenziato.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `evidenza.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SOGGETTO" | Testo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `soglia` | number | 65 | Soglia di luminanza (CC Threshold: 60-70) |
| `intensita` | number | 1 | Intensità dell'evidenza (opacità finale) |
| `easing` | easing | "power2.inOut" | Easing |
| `immagine` | string | "" | Immagine o video del soggetto: file o URL (vuoto = gradiente con disco luminoso) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 140 | Dimensione (px) |
| `background` | color | "#05060a" | Sfondo |

## 13. Limitazioni tecniche
- Il livello di regolazione di AE agisce su tutto ciò che sta sotto: qui la scena è duplicata (stessi elementi nello stesso ordine) e la copia passa per il filtro SVG threshold. Per un contenuto diverso dal testo, duplicare gli elementi anche in «evidenza».
- Soglia 60-70 del tutorial letta come percentuale di luminanza (default 65, stimato): il filtro lavora in luminanza Rec.709 e il risultato può discostarsi dal CC Threshold; ritoccare il parametro a occhio.
- Add = mix-blend-mode plus-lighter: il nero aggiunge 0 e sparisce, come la modalità Add di AE. L'ingresso è un'opacità animata 0 → 1 (stimata, il tutorial non dà un tempo).
- Il filtro threshold è statico: la soglia non si anima, solo l'opacità dell'evidenza.
- Senza immagine il «soggetto» è il testo più un disco luminoso nel gradiente di ripiego; con un file reale in «immagine» si evidenzia il vero soggetto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `threshold-add-highlight`, `threshold-add-highlight--soglia-alta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/threshold-add-highlight/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/threshold-add-highlight/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/threshold-add-highlight/previews/default/confronto.json)
- [confronto soglia-alta](../library/techniques/threshold-add-highlight/previews/soglia-alta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9944 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/threshold-add-highlight/previews/default/foglio.jpg) · [soglia-alta](../library/techniques/threshold-add-highlight/previews/soglia-alta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

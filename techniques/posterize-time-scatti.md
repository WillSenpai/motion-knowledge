---
id: motion-014
slug: posterize-time-scatti
name: Posterize Time Scatti
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 20 video (voce di catalogo «posterize-time-scatti»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["posterize","time","movimento","scatti"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Posterize Time Scatti

## Ricerca · posterize time movimento scatti

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-014`, categoria effetto. Movimento a scatti stile cartone o stop-motion: il moto avanza a 12-19 fotogrammi al secondo (tipico 16) dentro una composizione a 30, come un adjustment layer con Posterize Time. Più basso è il valore, più marcato è lo scatto.

## 2. Obiettivo visivo
Un adjustment layer con Posterize Time a 12-19 fps (tipico 16) o una comp a 15 fps riduce i fotogrammi distinti: movimento a scatti stile cartone, documentario o stop-motion; con motion blur e shutter alto resta leggibile. Valore più basso, scatto più marcato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo a sinistra, ruotato in negativo.
- Fine: Testo fermo a destra, ruotato in positivo (il movimento finisce prima della fine per cadere su un fotogramma campionato).

## 5. Riferimenti e provenienza
- BartVFX Secret to 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=49Mta68ZNH0&t=513s (8:33–8:53)
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=75s (1:15–1:36)
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=612s (10:12–10:34)
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=565s (9:25–9:49)
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=664s (11:04–11:47)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=9LRSmiTwqwY&t=476s (7:56–8:17)

In After Effects (dalla fonte):
- Nuovo adjustment layer con effetto Posterize Time
- Abbassa il valore a 16
- Nuova composizione 1920x1080, frame rate 15, durata 7 secondi
- Adjustment layer 'my favorite effect' con Posterize Time a 16
- Creare un livello di regolazione chiamato posterize time con effetto Posterize Time
- Impostare Frame Rate a 16
- Creare un livello di regolazione chiamato color con effetto Lumetri Color
- Nelle ruote colore aggiungere un po' di blu alle ombre e scurire l'immagine
- Aggiungere Posterize Time e impostarlo a 18 (o il valore desiderato)
- Nel pannello Progetto portare la profondita' colore a 32 bpc per ridurre il color banding

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un adjustment layer con Posterize Time a 12-19 fps (tipico 16) o una comp a 15 fps riduce i fotogrammi distinti: movimento a scatti stile cartone, documentario o stop-motion; con motion blur e shutter alto resta leggibile. Valore più basso, scatto più marcato.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `testo.translate`: t=`0` → [`spostamento`, `0`]; t=`quotaMovimento` → [`spostamento`, `0`] (`easing`); t=`1` → [`spostamento`, `0`]
- `testo.rotate`: t=`0` → `rotazione`; t=`quotaMovimento` → `rotazione` (`easing`); t=`1` → `rotazione`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "STEP" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `posterizeFps` | number | 16 | Posterize Time (fps del movimento; 0 = continuo, 12-19 tipico) |
| `spostamento` | number | 360 | Spostamento orizzontale da -x a +x (px) |
| `rotazione` | number | 12 | Rotazione da -r a +r (°) |
| `quotaMovimento` | number | 0.8 | Quota della durata occupata dal movimento (poi resta fermo) |
| `easing` | easing | "power2.inOut" | Easing del movimento |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- posterizeFps campiona il tempo a fps/posterize fotogrammi: il moto resta fermo tra due campioni. In HyperFrames usa il campionatore.
- Il moto deve finire prima dell'ultimo fotogramma (quotaMovimento < 1), altrimenti l'ultimo campione cade prima del valore finale.
- Il motion blur con shutter alto citato nei tutorial non è modellato.
- Valori di Bart: Posterize Time 16 fps (range 12-19; 14 e 12 per scatto più marcato). Spostamento, rotazione e testo dimostrativo sono valori stimati: Posterize Time agisce su qualsiasi movimento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `posterize-time-scatti`, `posterize-time-scatti--12fps`, `posterize-time-scatti--continuo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/posterize-time-scatti/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/posterize-time-scatti/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto 12fps](../library/techniques/posterize-time-scatti/previews/12fps/confronto.json)
- [confronto continuo](../library/techniques/posterize-time-scatti/previews/continuo/confronto.json)
- [confronto default](../library/techniques/posterize-time-scatti/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 1 (20/11/2026): fogli guardati dopo la correzione dell'ordine dei livelli; light-sweep-bordo ha un bordo luminoso poco contrastato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [12fps](../library/techniques/posterize-time-scatti/previews/12fps/foglio.jpg) · [continuo](../library/techniques/posterize-time-scatti/previews/continuo/foglio.jpg) · [default](../library/techniques/posterize-time-scatti/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

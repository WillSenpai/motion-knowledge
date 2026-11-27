---
id: motion-037
slug: low-frame-rate-stepped-motion
name: Low Frame Rate Stepped Motion
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «low-frame-rate-stepped-motion»)"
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
keywords: ["movimento","frame","rate","ridotto","low","stepped","motion"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Low Frame Rate Stepped Motion

## Ricerca · movimento frame rate ridotto low stepped motion

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-037`, categoria effetto. Movimento campionato a 8-17 fotogrammi al secondo (Posterize Time o frame rate di composizione ridotto) per uno stile da documentario d'epoca o passo uno, applicato a tutta la scena: forme che ruotano e scorrono avanzano a scatti. Più basso il valore, più marcato lo scatto.

## 2. Obiettivo visivo
Campionare il tempo a 8-17 fps (Posterize Time o frame rate di composizione a 15, 12 o 8) dà un movimento a scatti da documentario d'epoca o passo uno; per mantenere lo stile togliere il motion blur. Posterize Time a 17 anche solo sui movimenti veloci.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadrato non ruotato e barra a sinistra.
- Fine: Quadrato dopo i giri completi, barra a destra: fermi.

## 5. Riferimenti e provenienza
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=1150s (19:10–19:36)
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=506s (8:26–8:46)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=67s (1:07–1:29)
- The only Editing Style you need to Learn | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=d1FsMwbLVi4&t=47s (0:47–1:08)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=20s (0:20–0:43)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=647s (10:47–11:07)

In After Effects (dalla fonte):
- Adjustment layer con effetto Posterize Time
- Posterize Time = 17
- Motion blur attivo per le parti veloci
- Livello di regolazione con effetto Posterize Time
- Valore impostato a 17
- Motion blur attivato sui livelli
- Creare la composizione a 1920x1080 con frame rate 15 e durata di 10 secondi.
- Lasciare disattivata la Motion Blur sui livelli.
- Confrontare con la motion blur attiva per capire quanto perde l'effetto.
- Composition Settings: frame rate 15

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `quadrato` (shape, dentro `scena`)
- `barra` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
Campionare il tempo a 8-17 fps (Posterize Time o frame rate di composizione a 15, 12 o 8) dà un movimento a scatti da documentario d'epoca o passo uno; per mantenere lo stile togliere il motion blur. Posterize Time a 17 anche solo sui movimenti veloci.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `quadrato.rotate`: t=`0` → `0`; t=`quotaMovimento` → `giri` (`easing`); t=`1` → `giri`
- `barra.translate`: t=`0` → [`spostamento`, `0`]; t=`quotaMovimento` → [`spostamento`, `0`] (`easing`); t=`1` → [`spostamento`, `0`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "15 FPS" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `posterizeFps` | number | 15 | Frame rate del movimento (8-17 tipico; 30 = continuo) |
| `quotaMovimento` | number | 0.8 | Quota della durata occupata dal movimento (poi resta fermo) |
| `easing` | easing | "power2.inOut" | Easing del movimento |
| `spostamento` | number | 320 | Spostamento orizzontale della barra da -x a +x (px) |
| `giri` | number | 1 | Giri completi del quadrato |
| `coloreForma` | color | "#d97757" | Colore delle forme |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Variante di posterize-time-scatti (stessa tecnica, Posterize Time): qui i valori tipici sono quelli del frame rate ridotto di composizione (15, 12, 8) e la dimostrazione è una scena intera con più elementi, non un solo testo.
- posterizeFps campiona il tempo: tra due campioni il moto resta fermo. In HyperFrames usa il campionatore.
- Il moto finisce prima dell'ultimo fotogramma (quotaMovimento < 1) per cadere su un fotogramma campionato.
- Valori di Bart: Posterize Time 17 sui movimenti veloci, frame rate di composizione 15, 12 o 8; 15 indicato come punto giusto. Forme, giri e spostamento sono stimati.
- Il motion blur resta spento come nel tutorial per mantenere lo stile; la versione con motion blur attivo sulle parti veloci non è modellata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `low-frame-rate-stepped-motion`, `low-frame-rate-stepped-motion--dodici-fps-lineare`, `low-frame-rate-stepped-motion--otto-fps`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/low-frame-rate-stepped-motion/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/low-frame-rate-stepped-motion/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/low-frame-rate-stepped-motion/previews/default/confronto.json)
- [confronto dodici-fps-lineare](../library/techniques/low-frame-rate-stepped-motion/previews/dodici-fps-lineare/confronto.json)
- [confronto otto-fps](../library/techniques/low-frame-rate-stepped-motion/previews/otto-fps/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 4 (20/11/2026): fogli dei 6 default e dell'uscita guardati, identici nei due motori; l'uscita finisce vuota per costruzione) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/low-frame-rate-stepped-motion/previews/default/foglio.jpg) · [dodici-fps-lineare](../library/techniques/low-frame-rate-stepped-motion/previews/dodici-fps-lineare/foglio.jpg) · [otto-fps](../library/techniques/low-frame-rate-stepped-motion/previews/otto-fps/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

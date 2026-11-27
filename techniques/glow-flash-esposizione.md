---
id: motion-034
slug: glow-flash-esposizione
name: Glow Flash Esposizione
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «glow-flash-esposizione»)"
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
keywords: ["flash","glow","con","esposizione","keyframata"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Glow Flash Esposizione

## Ricerca · flash glow con esposizione keyframata

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-034`, categoria effetto. Flash di glow nell'istante del click, della rottura o dello zoom: l'esposizione (qui l'intensità del bagliore) parte alta e scende a zero in pochi fotogrammi, oppure sale da 0 al picco e cala lentamente. Si anima l'esposizione e non l'opacità, per evitare trasparenze sporche.

## 2. Obiettivo visivo
Un glow ampio (radius 2000) si accende nell'istante del click, della rottura o dello zoom: l'esposizione parte alta e scende a zero in pochi frame, oppure sale da 0 a 1 e cala lentamente. Animare Amount o Exposure invece dell'opacità evita trasparenze sporche; un tint rosso accentua l'impatto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Con i default il bagliore è già al massimo (flash al click); con intensitaIniziale 0 il testo parte senza bagliore.
- Fine: Bagliore spento: testo pulito.

## 5. Riferimenti e provenienza
- Steal that one Animation and Save Hours of Editing | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=-YOQbrIcdKU&t=561s (9:21–10:05)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=1040s (17:20–18:50)
- Use This Effect to Break Anything! (bart-vfx) — https://www.youtube.com/watch?v=FGSinmiAC4c&t=330s (5:30–6:33)
- Create 3D Negative Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=MfyRctzGEy4&t=356s (5:56–6:39)
- Emphasize Assets with that Glow Technique (bart-vfx) — https://www.youtube.com/watch?v=Ql5giJKHQIc&t=137s (2:17–2:17)
- Use that 3D Camera Movement to Draw Attention (bart-vfx) — https://www.youtube.com/watch?v=jik00NtT4zc&t=573s (9:33–9:56)

In After Effects (dalla fonte):
- Applicare Glow (oppure Deep Glow)
- Exposure a 0.3
- Aumentare il radius di poco
- Keyframe di exposure allineato al keyframe dello sweep, poi valore 0
- Sfasare di poco i keyframe di edge thickness ed exposure verso destra
- Adjustment layer glow (Regular Glow come alternativa al Deep Glow)
- Adjustment layer deep glow con Radius = 2000 ed Exposure = 2
- Keyframe di Exposure: 2 al click, poi 0 pochi frame dopo
- Keyframe di rotazione Z sul null per un effetto dinamico
- F9 e picco a sinistra nel Graph Editor

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un glow ampio (radius 2000) si accende nell'istante del click, della rottura o dello zoom: l'esposizione parte alta e scende a zero in pochi frame, oppure sale da 0 a 1 e cala lentamente. Animare Amount o Exposure invece dell'opacità evita trasparenze sporche; un tint rosso accentua l'impatto.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `testo.shadow`: t=`0` → [`0`, `0`, `raggio`, `intensitaIniziale`]; t=`quotaPicco` → [`0`, `0`, `raggio`, `intensitaPicco`] (`easingSalita`); t=`1` → [`0`, `0`, `raggio`, `0`] (`easingCaduta`)

## 10. Curve di easing
- `easingSalita`: expo.out (alternative: power4.out, power2.out)
- `easingCaduta`: power3.out (alternative: power2.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CLICK" | Testo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `raggio` | number | 140 | Raggio del bagliore (px) |
| `intensitaIniziale` | number | 1 | Intensità al primo fotogramma (1 = parte alta; 0 = sale dal buio) |
| `intensitaPicco` | number | 1 | Intensità del picco |
| `quotaPicco` | number | 0.1 | Posizione del picco (frazione della durata) |
| `easingSalita` | easing | "expo.out" | Easing della salita |
| `easingCaduta` | easing | "power3.out" | Easing della caduta (coda lunga) |
| `coloreGlow` | color | "#ffffff" | Colore del bagliore (rosso per accentuare l'impatto) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- drop-shadow con offset 0 = bagliore, intensità 0..1 (il bagliore non può superare il 100% di opacità: l'esposizione 2 di Deep Glow è un'approssimazione). Raggio 2000 ed esposizione 2 di Bart non sono trasferibili: qui 140 px su un testo da 190 px (stima).
- Si anima l'intensità, non l'opacità del testo: come l'esposizione di After Effects.
- Valori di Bart: esposizione 2 al click e 0 pochi fotogrammi dopo; oppure 0, 1, picco 2 e ritorno a 0. Durata, posizione del picco e raggio sono stimati.
- La caduta usa power3.out (coda lunga): una curva in uscita power3.in terrebbe il bagliore acceso per poi spegnerlo di colpo.
- Non modellati: il wiggle(25,0.1) sul glow, la rotazione Z del null e il tint come effetto separato (il colore del bagliore è un parametro).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `glow-flash-esposizione`, `glow-flash-esposizione--raggio-ampio`, `glow-flash-esposizione--sale-e-cala-rosso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/glow-flash-esposizione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/glow-flash-esposizione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/glow-flash-esposizione/previews/default/confronto.json)
- [confronto raggio-ampio](../library/techniques/glow-flash-esposizione/previews/raggio-ampio/confronto.json)
- [confronto sale-e-cala-rosso](../library/techniques/glow-flash-esposizione/previews/sale-e-cala-rosso/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9967 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 4 (20/11/2026): fogli dei 6 default e dell'uscita guardati, identici nei due motori; l'uscita finisce vuota per costruzione) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/glow-flash-esposizione/previews/default/foglio.jpg) · [raggio-ampio](../library/techniques/glow-flash-esposizione/previews/raggio-ampio/foglio.jpg) · [sale-e-cala-rosso](../library/techniques/glow-flash-esposizione/previews/sale-e-cala-rosso/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

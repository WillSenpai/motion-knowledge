---
id: motion-018
slug: chromatic-aberration
name: Chromatic Aberration
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «aberrazione-cromatica»)"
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
keywords: ["aberrazione","blu","canali","cromatica","frange","futuristico","glitch","rgb","rosso","separazione","split","chromatic","aberration"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Chromatic Aberration

## Ricerca · aberrazione blu canali cromatica frange futuristico glitch rgb rosso separazione split chromatic aberration

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-018`, categoria effetto. I canali rosso e blu del testo si separano orizzontalmente e tornano insieme: un'aberrazione cromatica pulsata, per un aspetto futuristico o glitch (VR Chromatic Aberrations o Quick Chroma in After Effects). Il verde resta fermo.

## 2. Obiettivo visivo
VR Chromatic Aberrations o Quick Chroma separano i canali rosso e blu ai bordi (aberration red 2, blue 0, FOV 60) per un aspetto futuristico o glitch; uno zoom o Transform nasconde i bordi scoperti e Add rende la frangia luce colorata.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Canali allineati (nessuna separazione).
- Fine: Separazione residua; con residuo 0 i canali tornano insieme.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=1142s (19:02–19:23)
- How to actually make eye-catching 3D Scenes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I5_TTAhPrxI&t=757s (12:37–13:17)
- Glitch Effect Made Easy (bart-vfx) — https://www.youtube.com/watch?v=W_bqdpP8TEM&t=226s (3:46–4:06)
- Use These 3 Text Effects for Your Videos (bart-vfx) — https://www.youtube.com/watch?v=ZUD77on2az0&t=119s (1:59–2:33)
- 10 Stupidly Easy Editing Tricks You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=dHj6WflTmdE&t=407s (6:47–7:55)
- I recreated Vox Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hkuX84lHDa8&t=1317s (21:57–22:17)

In After Effects (dalla fonte):
- Adjustment layer 'Chroma plus Transform' con VR Chromatic Aberrations e Transform
- Vertical Field of View 60
- Aberration Red 2, tutti gli altri a 0
- Transform per zoomare se i bordi si deformano
- Applicare Quick Chromatic Aberrations 3 (plugin gratuito) o VR Chromatic Aberrations
- Muovere la posizione e portare il valore RGB a 3, poi a 5
- Adjustment layer sopra il glitch con Unichromatic Aberration (plugin Red Giant Universe)
- Alternativa: VR Chromatic Aberrations; per il testo, pre-composizione per isolarlo
- Attiva Chromatic Aberration
- Regola l'amount, scala il layer

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
VR Chromatic Aberrations o Quick Chroma separano i canali rosso e blu ai bordi (aberration red 2, blue 0, FOV 60) per un aspetto futuristico o glitch; uno zoom o Transform nasconde i bordi scoperti e Add rende la frangia luce colorata.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `fx.shift`: t=`0` → `0`; t=`0.15` → `ampiezza` (`power2.out`); t=`1` → `residuo` (`easing`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GLITCH" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `ampiezza` | number | 14 | Separazione massima dei canali (px) |
| `residuo` | number | 3 | Separazione a riposo (px; 0 = i canali tornano insieme) |
| `easing` | easing | "power3.out" | Easing del ritorno |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Filtro SVG (feColorMatrix + feOffset + feBlend screen), identico nei due motori. In HyperFrames usa il campionatore.
- Separazione solo orizzontale: i valori di Bart (aberration red 2, blue 0, FOV 60) sono stimati in px a 1080 di larghezza.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `chromatic-aberration`, `chromatic-aberration--intensa`, `chromatic-aberration--piena`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/chromatic-aberration/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/chromatic-aberration/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/chromatic-aberration/previews/default/confronto.json)
- [confronto intensa](../library/techniques/chromatic-aberration/previews/intensa/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9983 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio intensa: frange rossa e blu ai bordi, identiche nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/chromatic-aberration/previews/default/foglio.jpg) · [intensa](../library/techniques/chromatic-aberration/previews/intensa/foglio.jpg)

## 19. Problemi noti
- Solo separazione orizzontale; valori di Bart stimati in px.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

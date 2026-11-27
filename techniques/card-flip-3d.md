---
id: motion-006
slug: card-flip-3d
name: Card Flip 3D
category: ui-animation
difficulty: intermediate
version: 1.0.0
source_type: original
source_reference: "Originale: gesto 3D di base delle animazioni UI in stile Apple, tema ricorrente del canale Bart_VFX (da collegare ai video nel catalogo)."
source_license: tecnica ricostruita; nessun materiale della fonte incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - shape-pop
composable_with:
  - masked-text-reveal
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["carta","card","3d","rotazione","prospettiva","flip","ui","apple","ombra","shadow","profondità"]
tags: [motion-design, after-effects-inspired, ui-animation]
generated_by: genera-note
updated: 2026-11-27
---
# Card Flip 3D

## Ricerca · carta card 3d rotazione prospettiva flip ui apple ombra shadow profondità

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-006`, categoria ui-animation. Una carta UI entra ruotando in prospettiva attorno all'asse verticale, avvicinandosi in Z, mentre la sua ombra si allunga sotto: il gesto 3D di base delle animazioni UI in stile Apple. In After Effects: livello 3D con Y Rotation e Position Z, camera con prospettiva, Drop Shadow.

## 2. Obiettivo visivo
Una carta entra ruotando attorno all'asse verticale e avanzando in Z dentro una prospettiva fissa; l'ombra si allunga mentre la carta si avvicina, e questo dà peso e profondità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fase in: carta ruotata e lontana, invisibile, ombra corta e trasparente.
- Fine: Fase in: carta di fronte, in Z = 0, ombra lunga al 50%.

## 5. Riferimenti e provenienza
Originale: gesto 3D di base delle animazioni UI in stile Apple, tema ricorrente del canale Bart_VFX (da collegare ai video nel catalogo).

In After Effects (dalla fonte):
- Livello 3D (cubo 3D)
- Y Rotation e Position Z con keyframe
- Camera con focale fissa (prospettiva)
- Drop Shadow animato (distanza e morbidezza)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `carta` (shape, dentro `frame`)

## 7. Principio di animazione
Una carta entra ruotando attorno all'asse verticale e avanzando in Z dentro una prospettiva fissa; l'ombra si allunga mentre la carta si avvicina, e questo dà peso e profondità.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `carta.rotateY`: t=`0` → `rotazioneIniziale`; t=`1` → `0` (`easing`)
- `carta.translateZ`: t=`0` → `profondita`; t=`1` → `0` (`easing`)
- `carta.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power2.out`)
- `carta.shadow`: t=`0` → [`0`, `10`, `20`, `0`]; t=`1` → [`0`, `40`, `70`, `0.5`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, spring(0.8), cubic-bezier(0.16, 1, 0.3, 1))
- `exitEasing`: power3.in (alternative: power4.in, expo.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `rotazioneIniziale` | number | -70 | Rotazione Y iniziale (°) |
| `profondita` | number | -400 | Z iniziale (px, negativo = lontano) |
| `prospettiva` | number | 1400 | Prospettiva (distanza della camera, px) |
| `easing` | easing | "expo.out" | Easing di entrata |
| `phase` | enum | "in" | Fase: entrata o uscita |
| `exitEasing` | easing | "power3.in" | Easing di uscita (fase out) |
| `width` | number | 640 | Larghezza carta (px) |
| `height` | number | 400 | Altezza carta (px) |
| `raggio` | number | 40 | Raggio degli angoli (px) |
| `color` | color | "#f4efe6" | Colore della carta |
| `shadowColor` | color | "#000000" | Colore dell'ombra |
| `background` | color | "#2a2420" | Sfondo |

## 13. Limitazioni tecniche
- La prospettiva sta sul contenitore (frame): CSS perspective, equivalente alla camera di After Effects con una focale fissa.
- Ordine delle trasformazioni identico nei due motori: translate, translateZ, rotateZ, rotateY, rotateX, scale (ordine di GSAP).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `card-flip-3d`, `card-flip-3d--destra-molla`, `card-flip-3d--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/card-flip-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/card-flip-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[shape-pop]]
### COMPOSABLE_WITH
- [[masked-text-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/card-flip-3d/previews/default/confronto.json)
- [confronto destra-molla](../library/techniques/card-flip-3d/previews/destra-molla/confronto.json)
- [confronto uscita](../library/techniques/card-flip-3d/previews/uscita/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9987 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio default: rotazione in prospettiva e ombra coerenti nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/card-flip-3d/previews/default/foglio.jpg) · [destra-molla](../library/techniques/card-flip-3d/previews/destra-molla/foglio.jpg) · [uscita](../library/techniques/card-flip-3d/previews/uscita/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

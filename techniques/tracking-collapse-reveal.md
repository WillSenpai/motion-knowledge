---
id: motion-228
slug: tracking-collapse-reveal
name: Rivelazione dal tracking compresso
category: testo
difficulty: media
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 5 video (voce di catalogo «tracking-collapse-reveal»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - text-tracking-expansion
  - character-stagger
  - text-slide-eased-peak
composable_with: []
alternative_to:
  - text-tracking-expansion
derived_from:
  - character-stagger
replaced_by: []
keywords: ["tracking","spaziatura","lettere","sovrapposte","centro","compresso","aprono","salgono","snappy","scattante","rivelazione","testo","titolo","letter spacing","collapse","reveal","ordine casuale","randomize order","range selector"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Rivelazione dal tracking compresso

## Ricerca · tracking spaziatura lettere sovrapposte centro compresso aprono salgono snappy scattante rivelazione testo titolo letter spacing collapse reveal ordine casuale randomize order range selector

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-228`, categoria testo. Le lettere partono sovrapposte al centro della parola (Tracking -100 di After Effects), più in basso e trasparenti; il range selector Start le libera una dopo l'altra e ognuna scatta al suo posto con una curva a picco centrale (maniglie del Speed Graph verso l'interno): la parola si apre dal centro e sale. Tracking = traslazione per lettera con step centrato sul keyframe iniziale.

## 2. Obiettivo visivo
Ogni lettera parte spostata verso il centro della parola di (i - centro) × compressione e più in basso; uno stagger (anche in ordine casuale o dal centro) le libera e ognuna scatta al suo posto con una curva a picco centrale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere ammassate al centro della parola (ognuna spostata verso il centro di (i - centro) × compressione px), abbassate di `salita` px, opacità 0.
- Fine: Parola con spaziatura naturale, a riposo, opacità 1.

## 5. Riferimenti e provenienza
- Smooth Text Animation in After Effects | Text Reveal Animation | Title Animation (smertimba-testi) — https://www.youtube.com/watch?v=zJIgPIOk6nI&t=0s (0:00–1:20)
- 5 Title Animations in After Effects | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=50jjngdM1Eo&t=65s (1:05–2:20)
- Snappy Text Animation in After Effects | After Effects Text Animation (smertimba-testi) — https://www.youtube.com/watch?v=JngZAn0gcQk&t=0s (0:00–1:22)
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=260s (4:20–5:05)
- Snappy Text Animation Tutorial in After Effects | Typography Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=y8LWMIcfZbQ&t=0s (0:00–3:10)

In After Effects (dalla fonte):
- Paragraph center
- Animate > Tracking -100, Add > Opacity 0
- Range Start 0 → 100% in 1 s
- F9, speed graph: maniglie verso l'interno
- Motion blur
- Position Y 150, Tracking -110, Opacity 0
- Start 0 → 100% in 1 s, F9, maniglie all'interno
- Tracking -110, opacity 0
- Animate > Position Y 100, Add Opacity, Add Tracking -100
- Opacity 0

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Ogni lettera parte spostata verso il centro della parola di (i - centro) × compressione e più in basso; uno stagger (anche in ordine casuale o dal centro) le libera e ognuna scatta al suo posto con una curva a picco centrale.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `chars.translate` (stagger): t=`0` → [`0`, `salita`]; t=`1` → [`0`, `0`] (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`0.45` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: power4.inOut (alternative: expo.inOut, power3.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SNAPPY" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `staggerOrder` | enum | "normal" | Ordine delle lettere |
| `compressione` | number | 95 | Compressione del tracking (px per lettera) |
| `salita` | number | 100 | Spostamento iniziale in Y (px) |
| `easing` | easing | "power4.inOut" | Curva (picco centrale = snappy) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Il tracking è una traslazione per lettera: step del keyframe iniziale = -compressione × (i - (n-1)/2). Con lettere di larghezza molto diversa la sovrapposizione iniziale non è perfetta (in After Effects il tracking segue le larghezze reali).
- compressione ≈ larghezza media della lettera per sovrapporle del tutto (Arial Black 150 px ≈ 95 px); valori stimati, non citati nei tutorial.
- Easing power4.inOut è la resa stimata delle maniglie del Speed Graph tirate verso l'interno (picco al centro); expo.out per la variante con picco a sinistra.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tracking-collapse-reveal`, `tracking-collapse-reveal--dal-centro`, `tracking-collapse-reveal--ordine-casuale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tracking-collapse-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tracking-collapse-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[text-tracking-expansion]]
- [[character-stagger]]
- [[text-slide-eased-peak]]
### ALTERNATIVE_TO
- [[text-tracking-expansion]]
### DERIVED_FROM
- [[character-stagger]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-centro](../library/techniques/tracking-collapse-reveal/previews/dal-centro/confronto.json)
- [confronto default](../library/techniques/tracking-collapse-reveal/previews/default/confronto.json)
- [confronto ordine-casuale](../library/techniques/tracking-collapse-reveal/previews/ordine-casuale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: fogli default, ordine-casuale e dal-centro guardati; lettere ammassate al centro che si aprono e salgono, ordine casuale visibile (I e A per prime); SSIM ≥ 0,99999 tra i motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-centro](../library/techniques/tracking-collapse-reveal/previews/dal-centro/foglio.jpg) · [default](../library/techniques/tracking-collapse-reveal/previews/default/foglio.jpg) · [ordine-casuale](../library/techniques/tracking-collapse-reveal/previews/ordine-casuale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

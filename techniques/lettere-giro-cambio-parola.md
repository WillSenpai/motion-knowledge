---
id: motion-254
slug: lettere-giro-cambio-parola
name: Lettere che girano in 3D e cambiano parola
category: testo
difficulty: media
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Amin Ameri: Smooth 3D Text Morph Animation in After Effects (No Plugins)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - char-flip-3d-reveal
  - card-flip-3d
  - text-swap-crossfade
  - forma-svg-estrusa-3d
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["morph","cambio parola","lettere girano","flip 3d","giro","source text","di taglio","anticipazione","sovraccarico","parola che diventa un'altra","text morph","lettere","cambio","parola"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere che girano in 3D e cambiano parola

## Ricerca · morph cambio parola lettere girano flip 3d giro source text di taglio anticipazione sovraccarico parola che diventa un'altra text morph lettere cambio parola

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-254`, categoria testo. Ogni lettera fa un giro su X: prima si inclina all'indietro (anticipazione di 9°), poi accelera e nell'istante in cui è di taglio (90°) cambia carattere; la lettera nuova completa il giro, va oltre di 9° (sovraccarico) e si assesta. Durante il giro la parola avanza in Z verso la camera e torna. Le lettere partono sfalsate di un paio di fotogrammi. Ricostruzione del morph «VIBES → GOOD» di Amin Ameri (Source Text cambiato quando la lettera si vede solo di taglio), con uno spessore finto dato da ombre impilate.

## 2. Obiettivo visivo
La lettera cambia carattere nell'istante in cui, girando, si vede solo di taglio: il cambio è invisibile. Anticipazione all'indietro, giro accelerato, sovraccarico e spinta verso la camera rendono il giro vivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parola di partenza dritta.
- Fine: Parola d'arrivo dritta, tornata alla distanza iniziale.

## 5. Riferimenti e provenienza
- Smooth 3D Text Morph Animation in After Effects (Amin Ameri) — https://www.youtube.com/watch?v=SXInx1rlxJI&t=160s (2:40–11:30)

In After Effects (dalla fonte):
- Una lettera per livello, estrusa (Advanced 3D, Extrusion 120), anchor al centro della profondità
- Rotazione X: un giro intero (1x); curva 20/85 e 90/40, keyframe centrale continuo con velocità 35: alla massima velocità si vede solo il bordo
- Anticipazione: −9° prima del giro (curva 40/60); sovraccarico +9° dopo, 10 frame (40/60)
- Position Z separata: +250 px durante il giro (20/80), poi ritorno con Time Reverse Keyframes; ritorno di 30 px
- Source Text keyframato nel fotogramma di taglio (VIBES → GOOD)
- Spaziatura X che si apre quando arriva la parola nuova
- Lettere sfalsate di 1 frame

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `insieme` (group, dentro `frame`)
- `vecchiaG` (group, dentro `insieme`)
- `vecchia` (text-split, dentro `vecchiaG`)
- `nuovaG` (group, dentro `insieme`)
- `nuova` (text-split, dentro `nuovaG`)

## 7. Principio di animazione
La lettera cambia carattere nell'istante in cui, girando, si vede solo di taglio: il cambio è invisibile. Anticipazione all'indietro, giro accelerato, sovraccarico e spinta verso la camera rendono il giro vivo.

## 8. Scomposizione temporale
Default: 54 fotogrammi a 30 fps (0-53).

## 9. Keyframe e trasformazioni
- `vecchia.rotateX` (stagger): t=`0` → `0`; t=`0.2` → `anticipazione` (`power2.out`); t=`0.5` → `90` (`power3.in`); t=`1` → `90`
- `vecchia.opacity` (stagger): t=`0` → `1`; t=`0.5` → `1`; t=`0.5` → `0`; t=`1` → `0`
- `nuova.rotateX` (stagger): t=`0` → `-90`; t=`0.5` → `-90`; t=`0.82` → `anticipazione` (`power3.out`); t=`1` → `0` (`power2.inOut`)
- `nuova.opacity` (stagger): t=`0` → `0`; t=`0.5` → `0`; t=`0.5` → `1`; t=`1` → `1`
- `insieme.translateZ`: t=`0` → `0`; t=`0.5` → `spinta` (`power2.out`); t=`1` → `0` (`power2.inOut`)

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `parola1` | string | "VIBES" | Parola di partenza |
| `parola2` | string | "GOOD" | Parola d'arrivo |
| `durationInFrames` | integer | 54 | Durata (fotogrammi) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `anticipazione` | number | 9 | Anticipazione e sovraccarico (gradi) |
| `spinta` | number | 250 | Spinta in Z durante il giro |
| `prospettiva` | number | 900 | Prospettiva (bassa = grandangolo) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione |
| `color` | color | "#f4efe6" | Colore delle lettere |
| `coloreSpessore` | color | "#9c4a22" | Colore dello spessore |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Il cambio avviene a 90° esatti, quando la lettera non ha superficie visibile: per questo non si vede (nel tutorial: Source Text keyframato nel fotogramma in cui la lettera si vede solo di taglio).
- Lo spessore è finto (text-shadow impilati verso il basso): vedi forma-svg-estrusa-3d per uno spessore vero. Le due parole sono centrate ognuna per conto suo: con lunghezze diverse le lettere non coincidono, come nel tutorial (VIBES → GOOD).
- Anticipazione 9°, spinta 250 px e stagger di 1 fotogramma dal tutorial (Amin Ameri); durata, stagger 2 e curve stimate.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lettere-giro-cambio-parola`, `lettere-giro-cambio-parola--lento-ampio`, `lettere-giro-cambio-parola--motion-3d`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lettere-giro-cambio-parola/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lettere-giro-cambio-parola/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[char-flip-3d-reveal]]
- [[card-flip-3d]]
- [[text-swap-crossfade]]
- [[forma-svg-estrusa-3d]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lettere-giro-cambio-parola/previews/default/confronto.json)
- [confronto lento-ampio](../library/techniques/lettere-giro-cambio-parola/previews/lento-ampio/confronto.json)
- [confronto motion-3d](../library/techniques/lettere-giro-cambio-parola/previews/motion-3d/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9985 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fogli guardati: VIBES gira lettera per lettera e diventa GOOD, la parola avanza in Z e torna; motori identici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lettere-giro-cambio-parola/previews/default/foglio.jpg) · [lento-ampio](../library/techniques/lettere-giro-cambio-parola/previews/lento-ampio/foglio.jpg) · [motion-3d](../library/techniques/lettere-giro-cambio-parola/previews/motion-3d/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

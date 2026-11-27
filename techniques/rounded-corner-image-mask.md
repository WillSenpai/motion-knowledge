---
id: motion-154
slug: rounded-corner-image-mask
name: Angoli arrotondati su immagini
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «rounded-corner-image-mask»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["angoli","arrotondati","immagini","rounded","corner","image","mask"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Angoli arrotondati su immagini

## Ricerca · angoli arrotondati immagini rounded corner image mask

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-154`, categoria ui. Screenshot e asset diventano card: gli angoli spigolosi sono eliminati da un ritaglio arrotondato (rounded rectangle usato come Track Matte) e un secondo strato con solo il bordo ricalca la forma (la copia «cover» in stroke di After Effects). Due asset entrano con una piccola scala e una dissolvenza.

## 2. Obiettivo visivo
Una forma o maschera arrotondata ritaglia screenshot e asset precomposti eliminando gli angoli spigolosi, per leggerli come card.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Asset trasparenti e leggermente ridotti.
- Fine: Due card con angoli arrotondati e bordo sottile, una sopra l'altra.

## 5. Riferimenti e provenienza
- Turn Anything Into Eye-Catching Asset (bart-vfx) — https://www.youtube.com/watch?v=OpCXGcGm9Ww&t=21s (0:21–1:11)
- Master Clean Asset Reveal (bart-vfx) — https://www.youtube.com/watch?v=pLSaS2GTUtA&t=20s (0:20–0:41)

In After Effects (dalla fonte):
- tenere premuto il Rectangle Tool e scegliere Rounded Rectangle
- impostare Fill senza Stroke e adattare alla forma dello screenshot
- Modes: Track Matte dello screenshot = shape layer 1
- duplicare lo shape layer, rinominare il primo 'cover' (fill) e il duplicato come bordo (stroke)
- Pre-compose di ogni asset, spostare tutti gli attributi nel nuovo comp, rinominare 1 e 2
- Scalare il comp, selezionare il layer e usare lo strumento Rounded Rectangle

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `colonna` (group, dentro `frame`)
- `asset1` (group, dentro `colonna`)
- `immagine1` (image, dentro `asset1`)
- `bordo1` (shape, dentro `asset1`)
- `asset2` (group, dentro `colonna`)
- `immagine2` (image, dentro `asset2`)
- `bordo2` (shape, dentro `asset2`)

## 7. Principio di animazione
Una forma o maschera arrotondata ritaglia screenshot e asset precomposti eliminando gli angoli spigolosi, per leggerli come card.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `asset1.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `asset1.opacity`: t=`0` → `0`; t=`sfasamento` → `1` (`power2.out`)
- `asset2.scale`: t=`0` → `scalaIniziale`; t=`sfasamento` → `scalaIniziale`; t=`1` → `1` (`easing`)
- `asset2.opacity`: t=`0` → `0`; t=`sfasamento` → `0`; t=`sfasamento` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `larghezza` | number | 720 | Larghezza degli asset (px) |
| `altezza` | number | 520 | Altezza degli asset (px) |
| `raggio` | number | 56 | Raggio degli angoli (px) |
| `spessore` | number | 6 | Spessore del bordo (px, 0 = nessuno) |
| `coloreBordo` | color | "rgba(255,255,255,0.85)" | Colore del bordo |
| `gap` | number | 60 | Spazio tra gli asset (px) |
| `immagine1` | string | "" | Immagine 1 (URL o file; vuoto = gradiente) |
| `immagine2` | string | "" | Immagine 2 (URL o file; vuoto = gradiente) |
| `scalaIniziale` | number | 0.92 | Scala di partenza |
| `sfasamento` | number | 0.15 | Sfasamento del secondo asset (frazione della durata) |
| `easing` | easing | "expo.out" | Easing dell'entrata |
| `background` | color | "#101319" | Sfondo |

## 13. Limitazioni tecniche
- Il matte è un borderRadius con overflow hidden sull'immagine, non un Track Matte: vale per sagome rettangolari arrotondate, non per forme libere.
- Senza immagine mostra un gradiente segnaposto: passare immagine1 e immagine2 per gli screenshot reali.
- Raggio, spessore del bordo, scala e sfasamento sono stime: il tutorial non dà valori.
- Il bordo è un elemento separato sopra l'immagine (zIndex 1), come il duplicato «bordo» del tutorial.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rounded-corner-image-mask`, `rounded-corner-image-mask--angoli-piccoli-bordo-forte`, `rounded-corner-image-mask--card-tonde`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rounded-corner-image-mask/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rounded-corner-image-mask/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto angoli-piccoli-bordo-forte](../library/techniques/rounded-corner-image-mask/previews/angoli-piccoli-bordo-forte/confronto.json)
- [confronto card-tonde](../library/techniques/rounded-corner-image-mask/previews/card-tonde/confronto.json)
- [confronto default](../library/techniques/rounded-corner-image-mask/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9959 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [angoli-piccoli-bordo-forte](../library/techniques/rounded-corner-image-mask/previews/angoli-piccoli-bordo-forte/foglio.jpg) · [card-tonde](../library/techniques/rounded-corner-image-mask/previews/card-tonde/foglio.jpg) · [default](../library/techniques/rounded-corner-image-mask/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

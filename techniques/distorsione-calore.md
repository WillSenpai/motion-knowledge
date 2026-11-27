---
id: motion-140
slug: distorsione-calore
name: Distorsione da calore (heat wave)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «distorsione-calore»)"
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
keywords: ["distorsione","calore","heat","wave"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Distorsione da calore (heat wave)

## Ricerca · distorsione calore heat wave

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-140`, categoria effetto. Un adjustment layer con Heat Wave (Universe, intensità circa 12) deforma la scena sotto con ondulazioni come aria sopra il fuoco; un blur la ammorbidisce. Resa con un filtro SVG di displacement (rumore frattale) il cui seme avanza nel tempo, più una sfocatura leggera sul gruppo.

## 2. Obiettivo visivo
Un adjustment layer con Heat Wave (intensità circa 12, plugin Universe) deforma il livello sotto con ondulazioni che salgono, come aria sopra il fuoco; un blur la ammorbidisce.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo e fiamme già deformati dal rumore (seme 1), con sfocatura leggera.
- Fine: Stesse forme con un seme diverso: le ondulazioni sono cambiate.

## 5. Riferimenti e provenienza
- Hook Your Viewers with These Effects (bart-vfx) — https://www.youtube.com/watch?v=GTKuV-OK8rc&t=150s (2:30–3:12)
- BartVFX 3D Viral Reel Recreated (bart-vfx) — https://www.youtube.com/watch?v=Od7ERuG9mX4&t=288s (4:48–5:13)

In After Effects (dalla fonte):
- Nuovo adjustment layer sopra tutto, Effect > Universe Distort > Heat Wave
- Heat Intensity: circa 12 (detto 'stick with 12 maybe'); valori alti troppo intensi
- Flow Speed portato a 25 (il valore di partenza era troppo veloce)
- Blur Amount aumentato a 50
- Heat Size e Detail regolabili; Detail incide sulle prestazioni del PC
- Adjustment Layer 'vignette' con effetto Vignette
- Adjustment Layer 'heatwave' sotto, con effetto Universe (Red Giant, plugin di terze parti)
- Motion blur attivo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `ammorbidita` (group, dentro `frame`)
- `calore` (group, dentro `ammorbidita`)
- `sfondoFuoco` (shape, dentro `calore`)
- `testo` (text, dentro `calore`)

## 7. Principio di animazione
Un adjustment layer con Heat Wave (intensità circa 12, plugin Universe) deforma il livello sotto con ondulazioni che salgono, come aria sopra il fuoco; un blur la ammorbidisce.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `intensita`; t=`1` → `intensita`
- `fx.baseFrequency`: t=`0` → `dimensione`; t=`1` → `dimensione`
- `fx.seed`: t=`0` → `1`; t=`1` → `velocita`
- `ammorbidita.blur`: t=`0` → `sfocatura`; t=`1` → `sfocatura`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "HEAT" | Testo |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `intensita` | number | 12 | Heat Intensity |
| `velocita` | number | 25 | Flow Speed (seme raggiunto a fine durata) |
| `dimensione` | number | 1.2 | Heat Size (più alto = onde più strette) |
| `sfocatura` | number | 2 | Blur Amount (px; Bart 50 → 2 px) |
| `color` | color | "#fff1d6" | Colore del testo |
| `coloreFuoco` | color | "#ff5a1f" | Colore base del fuoco |
| `coloreCaldo` | color | "#ffb02e" | Colore alto del fuoco |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#120805" | Sfondo |

## 13. Limitazioni tecniche
- Valori di Bart: Heat Intensity circa 12, Flow Speed 25, Blur Amount 50. L'intensità è moltiplicata ×2 per lo spostamento in px (stimato); il Blur Amount 50 diventa 2 px (stimato, scala 1:25).
- Universe Heat Wave è un plugin di terze parti: resa con feDisplacementMap e feTurbulence. L'ascesa delle onde NON è modellata: il seme cambia a scatti, quindi le onde «ribollono» sul posto invece di salire.
- Heat Size: solo la frequenza del rumore. Detail, motion blur e vignette non sono modellati.
- Il seme è intero: Flow Speed 25 è usato come seme finale, da regolare per durate diverse.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `distorsione-calore`, `distorsione-calore--intensa-veloce`, `distorsione-calore--lieve-larga`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/distorsione-calore/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/distorsione-calore/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/distorsione-calore/previews/default/confronto.json)
- [confronto intensa-veloce](../library/techniques/distorsione-calore/previews/intensa-veloce/confronto.json)
- [confronto lieve-larga](../library/techniques/distorsione-calore/previews/lieve-larga/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9978 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/distorsione-calore/previews/default/foglio.jpg) · [intensa-veloce](../library/techniques/distorsione-calore/previews/intensa-veloce/foglio.jpg) · [lieve-larga](../library/techniques/distorsione-calore/previews/lieve-larga/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

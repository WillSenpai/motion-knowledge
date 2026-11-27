---
id: motion-250
slug: contorni-lettere-tratto-flare
name: Contorni delle lettere disegnati a tratto, con flare
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «contorno-luminoso-bagliori»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires: []
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["disegnano","flare","contorno","outline","tratto","disegna le lettere","stroke","lens flare","light stroke","create masks from text","contorni","lettere"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Contorni delle lettere disegnati a tratto, con flare

## Ricerca · disegnano flare contorno outline tratto disegna le lettere stroke lens flare light stroke create masks from text contorni lettere

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-250`, categoria testo. I contorni di tutte le lettere si disegnano insieme come un tratto sottile (Create Masks from Text + Stroke «On Transparent» con End 0 → 100%, non sequenziale), con un alone; due flare (lens flare in Screen) attraversano la parola mentre si disegna, compaiono in 10 fotogrammi e si spengono negli ultimi 10.

## 2. Obiettivo visivo
Create Masks from Text: l'effetto Stroke (brush 4, hardness 100, tutte le maschere insieme) disegna i contorni di tutte le lettere con End 0 → 100% in 2 s; un lens flare in Screen per ogni contorno segue la punta del tratto, entra ed esce in 10 frame.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessun tratto visibile, bagliori spenti.
- Fine: Contorni di tutte le lettere completi; bagliori spenti.

## 5. Riferimenti e provenienza
- Light Stroke Text Tutorial in After Effects | Text Reveal | Text Animation (smertimba-testi) — https://www.youtube.com/watch?v=hfCAdQQJrqw&t=0s (0:00–4:00)

In After Effects (dalla fonte):
- Create > Create Masks from Text, eliminare testo
- Stroke: On Transparent, Hardness 100, Brush Size 4, All Masks, Stroke Sequentially off
- End 0 → 100% in 2 s
- Solido con Lens Flare (brightness 20) in Screen, uno per maschera
- Mask Path copiato in Flare Center
- Opacità flare 0→100 in 10 f e 100→0 negli ultimi 10 f
- Hue/Saturation per colore

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `tela` (svg, dentro `frame`)
- `contorni` (svg-text, dentro `tela`)
- `flare1` (shape, dentro `frame`)
- `flare2` (shape, dentro `frame`)

## 7. Principio di animazione
Create Masks from Text: l'effetto Stroke (brush 4, hardness 100, tutte le maschere insieme) disegna i contorni di tutte le lettere con End 0 → 100% in 2 s; un lens flare in Screen per ogni contorno segue la punta del tratto, entra ed esce in 10 frame.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `contorni.dash`: t=`0` → `0`; t=`1` → `lunghezzaTratto` (`easing`)
- `flare1.translate`: t=`0` → [`90`, `0`]; t=`1` → [`690`, `-60`] (`easing`)
- `flare1.opacity`: t=`0` → `0`; t=`0.17` → `1` (`power1.out`); t=`0.83` → `1`; t=`1` → `0` (`power1.in`)
- `flare2.translate`: t=`0` → [`760`, `40`]; t=`1` → [`160`, `-10`] (`easing`)
- `flare2.opacity`: t=`0` → `0`; t=`0.17` → `0.85` (`power1.out`); t=`0.83` → `0.85`; t=`1` → `0` (`power1.in`)

## 10. Curve di easing
- `easing`: power1.inOut (alternative: linear, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LIGHT" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `lunghezzaTratto` | number | 1600 | Contorno disegnato a fine animazione (px, ≥ contorno più lungo) |
| `spessore` | number | 4 | Spessore del tratto |
| `easing` | easing | "power1.inOut" | Curva del disegno |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `color` | color | "#fff4e0" | Colore del tratto |
| `coloreFlare` | color | "#ffb27a" | Colore dei flare |
| `background` | color | "#07080c" | Sfondo |

## 13. Limitazioni tecniche
- Il tratto è un tratteggio (stroke-dasharray) sul testo SVG: ogni contorno di ogni lettera si disegna dal suo punto d'inizio, tutti insieme (Stroke Sequentially spento). Il motore non conosce la lunghezza dei contorni: lunghezzaTratto deve superare il contorno più lungo, e i contorni corti finiscono prima dei lunghi (in After Effects End è in % di ogni maschera).
- I lens flare di After Effects seguono la punta di ogni maschera: qui sono approssimati da due bagliori radiali in Screen che attraversano la parola in versi opposti, con entrata e uscita di 10 fotogrammi come nel tutorial.
- Brush 4 px, durata 2 s e flare 10 fotogrammi dal tutorial; colori, bagliore del tratto e percorsi dei flare stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `contorni-lettere-tratto-flare`, `contorni-lettere-tratto-flare--blu`, `contorni-lettere-tratto-flare--lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/contorni-lettere-tratto-flare/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/contorni-lettere-tratto-flare/motion-spec.json).

## 16. Relazioni

### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu](../library/techniques/contorni-lettere-tratto-flare/previews/blu/confronto.json)
- [confronto default](../library/techniques/contorni-lettere-tratto-flare/previews/default/confronto.json)
- [confronto lento](../library/techniques/contorni-lettere-tratto-flare/previews/lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9970 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: foglio guardato; i contorni di tutte le lettere si disegnano insieme, contorno per contorno, con alone; due flare attraversano la parola ed entrano/escono in 10 fotogrammi) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu](../library/techniques/contorni-lettere-tratto-flare/previews/blu/foglio.jpg) · [default](../library/techniques/contorni-lettere-tratto-flare/previews/default/foglio.jpg) · [lento](../library/techniques/contorni-lettere-tratto-flare/previews/lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

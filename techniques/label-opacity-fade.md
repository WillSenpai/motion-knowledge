---
id: motion-156
slug: label-opacity-fade
name: Etichetta che appare o svanisce
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «label-opacity-fade»)"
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
keywords: ["etichetta","che","appare","svanisce","label","opacity","fade"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Etichetta che appare o svanisce

## Ricerca · etichetta che appare svanisce label opacity fade

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-156`, categoria ui. Un numero o un'etichetta, figlio della bolla a cui appartiene, compare in dissolvenza da 0 a 100% al momento giusto oppure svanisce da 100% a 0%. Con modo «svanisce» l'animazione equivale ai keyframe copiati e invertiti nel tempo (time reverse) di After Effects.

## 2. Obiettivo visivo
Etichette o numeri compaiono in dissolvenza da 0 a 100% nel momento giusto o svaniscono da 100% a 0%, parentati all'elemento a cui appartengono.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Bolla visibile; etichetta invisibile (modo appare) o visibile (modo svanisce).
- Fine: Etichetta visibile (modo appare) o invisibile (modo svanisce).

## 5. Riferimenti e provenienza
- That Text Bubble Animation will Save You Hours  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=IsViVfqfEkc&t=254s (4:14–4:57)
- How to actually make UI Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=gD-ypLsKls4&t=490s (8:10–11:40)

In After Effects (dalla fonte):
- Testo «1» centrato, parentato alla bolla con pick whip
- Keyframe di Opacity, avanzare, 0%
- Alt+Shift+T per il keyframe di Opacity, portare a 0%
- Copiare i keyframe e incollarli al centro, poi time reverse per la discesa
- Parent del testo al livello dell'oggetto

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bolla` (shape, dentro `frame`)
- `etichetta` (text, dentro `bolla`)

## 7. Principio di animazione
Etichette o numeri compaiono in dissolvenza da 0 a 100% nel momento giusto o svaniscono da 100% a 0%, parentati all'elemento a cui appartengono.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `etichetta.opacity`: t=`0` → `modo` (per opzione); t=`inizio` → `modo` (per opzione); t=`fine` → `modo` (per opzione) (`easing`); t=`1` → `modo` (per opzione)

## 10. Curve di easing
- `easing`: power2.out (alternative: sine.inOut, power3.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "1" | Testo dell'etichetta |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `modo` | enum | "appare" | Modo (appare 0→100%, svanisce 100→0%) |
| `inizio` | number | 0.2 | Inizio della dissolvenza (frazione della durata) |
| `fine` | number | 0.5 | Fine della dissolvenza (frazione della durata) |
| `easing` | easing | "power2.out" | Easing della dissolvenza |
| `diametro` | number | 380 | Diametro della bolla (px) |
| `coloreBolla` | color | "#4cc9f0" | Colore della bolla |
| `color` | color | "#0e1118" | Colore dell'etichetta |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0e1118" | Sfondo |

## 13. Limitazioni tecniche
- L'etichetta è figlia della bolla (parent): se la bolla si muove o scala, l'etichetta la segue. Qui la bolla è ferma.
- Inizio, fine ed easing sono stime: il tutorial indica solo 0% → 100% «nel momento giusto».
- La fine della dissolvenza deve essere maggiore dell'inizio.
- Il modo «svanisce» usa le stesse curve con i valori invertiti, non una fase out con reverseEasing.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `label-opacity-fade`, `label-opacity-fade--numero-lento`, `label-opacity-fade--svanisce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/label-opacity-fade/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/label-opacity-fade/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/label-opacity-fade/previews/default/confronto.json)
- [confronto numero-lento](../library/techniques/label-opacity-fade/previews/numero-lento/confronto.json)
- [confronto svanisce](../library/techniques/label-opacity-fade/previews/svanisce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/label-opacity-fade/previews/default/foglio.jpg) · [numero-lento](../library/techniques/label-opacity-fade/previews/numero-lento/foglio.jpg) · [svanisce](../library/techniques/label-opacity-fade/previews/svanisce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

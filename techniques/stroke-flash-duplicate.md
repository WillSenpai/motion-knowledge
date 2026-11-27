---
id: motion-196
slug: stroke-flash-duplicate
name: Contorno giallo che lampeggia
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «stroke-flash-duplicate»)"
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
keywords: ["contorno","giallo","che","lampeggia","stroke","flash","duplicate"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Contorno giallo che lampeggia

## Ricerca · contorno giallo che lampeggia stroke flash duplicate

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-196`, categoria forma. Un duplicato del frame senza fill e con stroke giallo (larghezza 3) compare solo durante l'espansione: l'opacità sale da 0 e torna a 0, un lampeggio breve sul bordo del riquadro che si allarga.

## 2. Obiettivo visivo
Un duplicato del frame senza fill e con stroke giallo compare solo durante l'espansione, lampeggiando per un istante.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Riquadro piccolo, contorno giallo invisibile.
- Fine: Riquadro espanso, contorno di nuovo invisibile: il giallo compare solo durante l'espansione.

## 5. Riferimenti e provenienza
- How to actually make Viral UI Animations | After Effects (bart-vfx) — https://www.youtube.com/watch?v=ogPJfbh9W5c&t=1595s (26:35–27:18)

In After Effects (dalla fonte):
- Duplicare il frame, rinominarlo stroke e portarlo in cima.
- Disattivare il fill e attivare lo stroke giallo con larghezza 3.
- Creare un keyframe di Opacity a 0% e copiare il primo keyframe alla fine.
- Applicare easy ease e smussare nel Graph Editor.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riquadro` (shape, dentro `frame`)
- `stroke` (shape, dentro `frame`)

## 7. Principio di animazione
Un duplicato del frame senza fill e con stroke giallo compare solo durante l'espansione, lampeggiando per un istante.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `riquadro.width`: t=`0` → `larghezzaIniziale`; t=`1` → `larghezzaFinale` (`easing`)
- `riquadro.height`: t=`0` → `altezzaIniziale`; t=`1` → `altezzaFinale` (`easing`)
- `stroke.width`: t=`0` → `larghezzaIniziale`; t=`1` → `larghezzaFinale` (`easing`)
- `stroke.height`: t=`0` → `altezzaIniziale`; t=`1` → `altezzaFinale` (`easing`)
- `stroke.opacity`: t=`0` → `0`; t=`0.35` → `picco` (`power2.out`); t=`1` → `0` (`power3.in`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'espansione |
| `larghezzaIniziale` | number | 300 | Larghezza iniziale (px) |
| `altezzaIniziale` | number | 300 | Altezza iniziale (px) |
| `larghezzaFinale` | number | 840 | Larghezza finale (px) |
| `altezzaFinale` | number | 560 | Altezza finale (px) |
| `raggio` | number | 48 | Angoli arrotondati (px) |
| `strokeLarghezza` | number | 3 | Larghezza del contorno (px) |
| `coloreStroke` | color | "#ffd23f" | Colore del contorno |
| `coloreFrame` | color | "#26324d" | Colore del frame |
| `picco` | number | 1 | Opacità massima del contorno |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Larghezza del contorno 3 da Bart; dimensioni del riquadro, raggio, colore del frame e momento del picco (t 0,35) stimati.
- Il duplicato «stroke» ha le stesse tracce di larghezza e altezza del riquadro, così il bordo lo segue.
- Easy ease + smussatura nel Graph Editor sono resi con power2.out (salita) e power3.in (uscita).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stroke-flash-duplicate`, `stroke-flash-duplicate--lungo`, `stroke-flash-duplicate--rosso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/stroke-flash-duplicate/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stroke-flash-duplicate/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/stroke-flash-duplicate/previews/default/confronto.json)
- [confronto lungo](../library/techniques/stroke-flash-duplicate/previews/lungo/confronto.json)
- [confronto rosso](../library/techniques/stroke-flash-duplicate/previews/rosso/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9974 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/stroke-flash-duplicate/previews/default/foglio.jpg) · [lungo](../library/techniques/stroke-flash-duplicate/previews/lungo/foglio.jpg) · [rosso](../library/techniques/stroke-flash-duplicate/previews/rosso/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

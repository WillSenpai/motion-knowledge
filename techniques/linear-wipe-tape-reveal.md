---
id: motion-186
slug: linear-wipe-tape-reveal
name: Nastro rivelato con Linear Wipe
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «linear-wipe-tape-reveal»)"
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
keywords: ["nastro","rivelato","con","linear","wipe","tape","reveal"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Nastro rivelato con Linear Wipe

## Ricerca · nastro rivelato con linear wipe tape reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-186`, categoria effetto. Un nastro arancione (tratto di forma con riempimento pieno) si rivela da un lato con Linear Wipe: Transition Completion da 100% a 0% e bordo di rivelazione sfumato con Feather. Resa con un gradiente da 300% di larghezza il cui offset scorre: la fascia sfumata attraversa il nastro, quindi il bordo è morbido a differenza di un clip rettangolare.

## 2. Obiettivo visivo
Un tratto arancione si rivela da un lato con Linear Wipe (completamento da 100% a 0%) e bordo sfumato con Feather.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nastro completamente nascosto (Transition Completion 100%).
- Fine: Nastro arancione intero, bordo del wipe fuori dal riquadro (Completion 0%).

## 5. Riferimenti e provenienza
- BartVFX 3D Viral Reel Recreated (bart-vfx) — https://www.youtube.com/watch?v=Od7ERuG9mX4&t=60s (1:00–2:10)

In After Effects (dalla fonte):
- Strumento penna sulla bocca del soggetto; nessuna selezione attiva per creare una nuova forma
- Stroke none; Fill solid arancione
- Effetto Linear Wipe; Degrees -90
- Transition Completion: keyframe a 100% all'inizio, poi a 0%; spostare e allungare
- Feather aumentato per sfumare il bordo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `soggetto` (shape, dentro `frame`)
- `nastro` (shape, dentro `frame`)

## 7. Principio di animazione
Un tratto arancione si rivela da un lato con Linear Wipe (completamento da 100% a 0%) e bordo sfumato con Feather.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `nastro.bgPos`: t=`0` → `direzione` (per opzione); t=`1` → `direzione` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del Transition Completion |
| `direzione` | enum | "sinistra" | Lato da cui entra il nastro |
| `bordo` | enum | "medio" | Feather del bordo di rivelazione |
| `coloreNastro` | color | "#ff7a00" | Colore del nastro (arancione) |
| `larghezzaNastro` | number | 440 | Larghezza del nastro (px) |
| `altezzaNastro` | number | 72 | Altezza del nastro (px) |
| `raggioNastro` | number | 36 | Raggio del nastro (px) |
| `coloreSoggetto` | color | "#c98f6b" | Colore del soggetto sotto il nastro |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il bordo sfumato è un gradiente lineare (3 livelli: netto, medio, ampio) la cui posizione scorre con bgPos; clip e clipCircle non hanno feather e le maschere sono ellittiche.
- Linear Wipe a -90° del lotto: il lato di partenza non è verificabile dal solo testo, quindi `direzione` ha due scelte e il default (sinistra) è una stima.
- Il nastro è un rettangolo arrotondato centrato sul soggetto dimostrativo (ovale colore pelle), non una forma tracciata con la penna sulla bocca: forma libera non disponibile.
- Valori stimati: durata 30 fotogrammi, feather «medio», dimensioni del nastro.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `linear-wipe-tape-reveal`, `linear-wipe-tape-reveal--da-destra`, `linear-wipe-tape-reveal--netto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/linear-wipe-tape-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/linear-wipe-tape-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto da-destra](../library/techniques/linear-wipe-tape-reveal/previews/da-destra/confronto.json)
- [confronto default](../library/techniques/linear-wipe-tape-reveal/previews/default/confronto.json)
- [confronto netto](../library/techniques/linear-wipe-tape-reveal/previews/netto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [da-destra](../library/techniques/linear-wipe-tape-reveal/previews/da-destra/foglio.jpg) · [default](../library/techniques/linear-wipe-tape-reveal/previews/default/foglio.jpg) · [netto](../library/techniques/linear-wipe-tape-reveal/previews/netto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-102
slug: inner-glow-gradiente-logo
name: Gradiente di sfondo con inner glow
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «inner-glow-gradiente-logo»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["gradiente","sfondo","con","inner","glow","logo"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Gradiente di sfondo con inner glow

## Ricerca · gradiente sfondo con inner glow logo

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-102`, categoria grafico. Sfondo con gradiente dal colore del brand a una tonalità più scura (Gradient Ramp) e un Inner Glow chiaro lungo il bordo (colore preso dal logo o dalla penna) che dà profondità interna. L'opacità del bagliore (50% al picco) sale e scende col movimento: parte da 0, arriva al massimo a metà e torna a 0.

## 2. Obiettivo visivo
Gradient Ramp dal colore del brand a una tonalità più scura sullo sfondo e un Inner Glow chiaro (colore preso dal logo o dalla penna) lungo il bordo danno profondità interna; l'opacità del bagliore sale e scende col movimento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il gradiente, senza bagliore interno.
- Fine: Gradiente senza bagliore (l'opacità è tornata a 0); a metà durata il bagliore interno è al massimo.

## 5. Riferimenti e provenienza
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=544s (9:04–9:46)
- I made After Effects AD and showed you how (Full Tutorial) (bart-vfx) — https://www.youtube.com/watch?v=hG32mk5VVp4&t=278s (4:38–5:18)
- Create this animation once and use it forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=yhouCS4nWUs&t=181s (3:01–4:52)

In After Effects (dalla fonte):
- Gradient Ramp: colore iniziale preso dal colore del brand con picker, colore finale verde più scuro
- Layer Styles > Inner Glow con colore verde più chiaro e size aumentato
- Testo del logo con colore cambiato in un blu più chiaro, messo sotto tutti i livelli
- Gradient Ramp sul livello sfondo: colore iniziale azzurro, colore finale blu piu scuro
- Layer Styles > Inner Glow, dimensione aumentata, colore azzurro
- Layer Styles > Inner Glow sul frame; color picker con il colore della penna
- Size aumentato; opacita al 50%
- Keyframe di opacita dell'inner glow allineati ai keyframe della penna, poi inner glow a 0 e mid graph
- Ritocco dei tempi spostando i keyframe all'indietro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sfondo` (shape, dentro `frame`)
- `bagliore` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Gradient Ramp dal colore del brand a una tonalità più scura sullo sfondo e un Inner Glow chiaro (colore preso dal logo o dalla penna) lungo il bordo danno profondità interna; l'opacità del bagliore sale e scende col movimento.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `bagliore.opacity`: t=`0` → `0`; t=`0.5` → `opacita` (`easing`); t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo del logo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `coloreBrand` | color | "#4aa8ff" | Gradiente: colore iniziale (brand) |
| `coloreScuro` | color | "#0a3a8c" | Gradiente: colore finale (più scuro) |
| `angolo` | number | 160 | Angolo del gradiente (gradi) |
| `coloreGlow` | color | "#9fd6ff" | Colore dell'inner glow |
| `size` | number | 220 | Size dell'inner glow (px) |
| `spread` | number | 20 | Choke / espansione (px) |
| `opacita` | number | 50 | Opacità massima dell'inner glow (%) |
| `color` | color | "#cfe9ff" | Colore del testo (blu più chiaro) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0a3a8c" | Sfondo |

## 13. Limitazioni tecniche
- Inner Glow = box-shadow inset su un livello trasparente sopra il gradiente e sotto il testo (come un layer style sullo sfondo). La size di After Effects e la sfocatura CSS in px non coincidono: valori stimati (size 220, choke 20).
- Valore citato: opacità del bagliore 50%. I colori (azzurro, blu più scuro, bagliore chiaro) sono quelli descritti a parole nella fonte: gli esadecimali sono stimati.
- Il bagliore sale e scende allineato ai keyframe della penna nel video originale (tempi ritoccati a mano): qui picco centrale con easing power2.inOut, stimato. La penna non è modellata.
- Gradient Ramp lineare a due colori; sfondo e bagliore hanno zIndex -1 per restare dietro al testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `inner-glow-gradiente-logo`, `inner-glow-gradiente-logo--glow-forte`, `inner-glow-gradiente-logo--verde`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/inner-glow-gradiente-logo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/inner-glow-gradiente-logo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/inner-glow-gradiente-logo/previews/default/confronto.json)
- [confronto glow-forte](../library/techniques/inner-glow-gradiente-logo/previews/glow-forte/confronto.json)
- [confronto verde](../library/techniques/inner-glow-gradiente-logo/previews/verde/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9893 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/inner-glow-gradiente-logo/previews/default/foglio.jpg) · [glow-forte](../library/techniques/inner-glow-gradiente-logo/previews/glow-forte/foglio.jpg) · [verde](../library/techniques/inner-glow-gradiente-logo/previews/verde/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

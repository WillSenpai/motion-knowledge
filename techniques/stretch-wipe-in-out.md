---
id: motion-246
slug: stretch-wipe-in-out
name: Testo che entra ed esce stirato (Scale Wipe)
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «stretch-wipe-in-out»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo","che","entra","esce","stirato","scale","wipe","stretch","out","allungato","verticale","scale wipe","entra e esce","deformato","in"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo che entra ed esce stirato (Scale Wipe)

## Ricerca · testo che entra esce stirato scale wipe stretch out allungato verticale scale wipe entra e esce deformato in

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-246`, categoria testo. Il testo entra stirato in verticale dall'alto e si compatta, poi si stira verso il basso e se ne va: due CC Scale Wipe in verso opposto, con curva veloce, lenta al centro, di nuovo veloce.

## 2. Obiettivo visivo
Due CC Scale Wipe (stretch 20) in verso opposto: il testo entra stirato in verticale dall'alto in 1,5 s e poi si stira e se ne va verso il basso; curva veloce-lento-veloce.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo invisibile, stirato verso l'alto.
- Fine: Testo uscito: stirato verso il basso e trasparente.

## 5. Riferimenti e provenienza
- Stretch Text Tutorial in After Effects | No Plugins | Stretch Effect (smertimba-testi) — https://www.youtube.com/watch?v=_ljbkDL23iU&t=0s (0:00–3:10)

In After Effects (dalla fonte):
- Precompose testo
- CC Scale Wipe x2, Stretch 20
- Wipe 1: Direction 0, Center Y da fuori a pulito in 1,5 s
- Wipe 2: Direction 180, Center Y da pulito a fuori (1 s → 2,5 s)
- F9, maniglie: veloce all'inizio e alla fine, lento al centro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `entrata` (shape, dentro `frame`)
- `testo` (text, dentro `entrata`)

## 7. Principio di animazione
Due CC Scale Wipe (stretch 20) in verso opposto: il testo entra stirato in verticale dall'alto in 1,5 s e poi si stira e se ne va verso il basso; curva veloce-lento-veloce.

## 8. Scomposizione temporale
Default: 75 fotogrammi a 30 fps (0-74).

## 9. Keyframe e trasformazioni
- `entrata.scaleY`: t=`0` → `stiramento`; t=`0.608` → `1` (`easingEntrata`)
- `entrata.opacity`: t=`0` → `0`; t=`0.15` → `1` (`power2.out`)
- `testo.scaleY`: t=`0.405` → `1`; t=`1` → `stiramento` (`easingUscita`)
- `testo.opacity`: t=`0.82` → `1`; t=`1` → `0` (`power3.in`)

## 10. Curve di easing
- `easingEntrata`: expo.out (alternative: power4.out, power3.out)
- `easingUscita`: power3.in (alternative: expo.in, power4.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "STRETCH" | Testo |
| `durationInFrames` | integer | 75 | Durata (fotogrammi) |
| `stiramento` | number | 20 | Stiramento (scala Y massima) |
| `easingEntrata` | easing | "expo.out" | Easing di entrata |
| `easingUscita` | easing | "power3.in" | Easing di uscita |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#16131f" | Sfondo |

## 13. Limitazioni tecniche
- CC Scale Wipe trascina le righe di pixel oltre il centro: qui è approssimato con scaleY uniforme dal bordo basso (entrata) e dal bordo alto (uscita).
- Stretch 20 tradotto in scala Y 20 (stima); dissolvenze agli estremi aggiunte per ottenere ingresso e uscita puliti.
- Entrata nei primi 45 fotogrammi (1,5 s), uscita da 30 a 74 (circa 1 s - 2,5 s).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stretch-wipe-in-out`, `stretch-wipe-in-out--leggero`, `stretch-wipe-in-out--rapido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/stretch-wipe-in-out/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stretch-wipe-in-out/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/stretch-wipe-in-out/previews/default/confronto.json)
- [confronto leggero](../library/techniques/stretch-wipe-in-out/previews/leggero/confronto.json)
- [confronto rapido](../library/techniques/stretch-wipe-in-out/previews/rapido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9969 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio guardato; il testo entra stirato in verticale, si assesta, poi riparte stirato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/stretch-wipe-in-out/previews/default/foglio.jpg) · [leggero](../library/techniques/stretch-wipe-in-out/previews/leggero/foglio.jpg) · [rapido](../library/techniques/stretch-wipe-in-out/previews/rapido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

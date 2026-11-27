---
id: motion-175
slug: sfondo-duplicato-cresce-sfocato
name: Duplicato di sfondo che cresce e svanisce
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «sfondo-duplicato-cresce-sfocato»)"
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
keywords: ["duplicato","sfondo","che","cresce","svanisce","sfocato"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Duplicato di sfondo che cresce e svanisce

## Ricerca · duplicato sfondo che cresce svanisce sfocato

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-175`, categoria forma. Un duplicato dell'oggetto (il cuore «heart BG») sta dietro l'originale, sfocato e al 40% di opacità: scala molto più in fretta e più in grande dell'originale e svanisce a 0%, lasciando una scia morbida attorno al cuore che pulsa.

## 2. Obiettivo visivo
Un duplicato dell'oggetto sullo sfondo, sfocato e al 40% di opacità, scala più in fretta dell'originale e svanisce lasciando una scia.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cuore piccolo con dietro un duplicato sfocato al 40% della stessa dimensione.
- Fine: Cuore a dimensione piena; il duplicato è cresciuto, sfocato e svanito a 0%.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=938s (15:38–16:45)

In After Effects (dalla fonte):
- Duplicato del cuore rinominato 'heart BG', scala aumentata con keyframe e picco a sinistra ripido
- Opacity a 40%
- Gaussian Blur aumentato
- Keyframe di opacity a 0% in corrispondenza della crescita
- Layer tagliato al momento della crescita

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cuoreSfondo` (svg, dentro `frame`)
- `tracciatoSfondo` (path, dentro `cuoreSfondo`)
- `cuore` (svg, dentro `frame`)
- `tracciato` (path, dentro `cuore`)

## 7. Principio di animazione
Un duplicato dell'oggetto sullo sfondo, sfocato e al 40% di opacità, scala più in fretta dell'originale e svanisce lasciando una scia.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `cuore.scale`: t=`0` → `scalaOriginaleIniziale`; t=`1` → `1` (`easing`)
- `cuoreSfondo.scale`: t=`0` → `scalaOriginaleIniziale`; t=`1` → `scalaSfondo` (`easing`)
- `cuoreSfondo.opacity`: t=`0` → `opacitaSfondo`; t=`1` → `0` (`power2.inOut`)
- `cuoreSfondo.blur`: t=`0` → `sfocatura`; t=`1` → `sfocatura` (`power2.inOut`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing della crescita |
| `scalaOriginaleIniziale` | number | 0.7 | Scala di partenza dell'originale |
| `scalaSfondo` | number | 2.4 | Scala finale del duplicato di sfondo |
| `opacitaSfondo` | number | 0.4 | Opacità iniziale del duplicato (0,4 = 40%) |
| `sfocatura` | number | 30 | Sfocatura del duplicato (px, Gaussian Blur) |
| `dimensione` | number | 360 | Dimensione del cuore (px) |
| `colore` | color | "#ff4d6d" | Colore del cuore |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il picco ripido a sinistra della curva di scala (keyframe di Bart) è reso con `expo.out`: parte molto veloce e rallenta. È un'approssimazione della curva a mano.
- La sfocatura cresce da 30% a 100% del valore con la crescita (nel video Gaussian Blur «aumentato», valore non citato): sfocatura 30 px e scala finale 2,4 sono stime.
- Il taglio del livello al momento della crescita equivale a opacità 0 a fine durata. Il cuore è un path di 100x100 stimato, non quello di Bart.
- Il colore del cuore è stimato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `sfondo-duplicato-cresce-sfocato`, `sfondo-duplicato-cresce-sfocato--blu-netto`, `sfondo-duplicato-cresce-sfocato--scia-lunga`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/sfondo-duplicato-cresce-sfocato/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/sfondo-duplicato-cresce-sfocato/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu-netto](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/blu-netto/confronto.json)
- [confronto default](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/default/confronto.json)
- [confronto scia-lunga](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/scia-lunga/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9983 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu-netto](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/blu-netto/foglio.jpg) · [default](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/default/foglio.jpg) · [scia-lunga](../library/techniques/sfondo-duplicato-cresce-sfocato/previews/scia-lunga/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

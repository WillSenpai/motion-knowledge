---
id: motion-171
slug: forma-duplicata-flip-3d
name: Forme duplicate con flip 3D
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «forma-duplicata-flip-3d»)"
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
keywords: ["forme","duplicate","con","flip","forma","duplicata","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Forme duplicate con flip 3D

## Ricerca · forme duplicate con flip forma duplicata 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-171`, categoria 3d. Due forme sono duplicate: la copia, in 3D, viene avvicinata alla camera e specchiata orizzontalmente o verticalmente (Transform > Flip) per variare la composizione. Qui il flip è una rotazione di 180° attorno all'asse Y (orizzontale) o X (verticale) del gruppo copia, che parte dalla stessa posizione dell'originale.

## 2. Obiettivo visivo
Due forme precomposte con motion blur sono duplicate; una copia in 3D viene avvicinata alla camera e specchiata orizzontalmente o verticalmente per variare la composizione.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: La copia sta esattamente sopra le forme originali, a Z = 0 e non specchiata.
- Fine: La copia è avvicinata alla camera e specchiata (verticale o orizzontale) rispetto al centro del quadro.

## 5. Riferimenti e provenienza
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=163s (2:43–3:34)

In After Effects (dalla fonte):
- Selezionare le due forme; attivare il motion blur; precomp 'Shapes'; tornare alle posizioni originali con l'asterisco
- Duplicare; 3D solo su una copia; tasto P e avvicinarla alla camera
- Posizionarla sopra 'Shift' per l'ordine
- Transform > Flip Horizontal, poi Flip Vertical (la versione verticale e stata scelta)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `originali` (group, dentro `frame`)
- `cerchioOriginale` (shape, dentro `originali`)
- `pillolaOriginale` (shape, dentro `originali`)
- `copia` (group, dentro `frame`)
- `cerchioCopia` (shape, dentro `copia`)
- `pillolaCopia` (shape, dentro `copia`)

## 7. Principio di animazione
Due forme precomposte con motion blur sono duplicate; una copia in 3D viene avvicinata alla camera e specchiata orizzontalmente o verticalmente per variare la composizione.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `copia.rotateY`: t=`0` → `0`; t=`1` → `flip` (per opzione) (`easing`)
- `copia.rotateX`: t=`0` → `0`; t=`1` → `flip` (per opzione) (`easing`)
- `copia.translateZ`: t=`0` → `0`; t=`1` → `avvicinamento` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `flip` | enum | "verticale" | Direzione dello specchio (Bart sceglie la verticale) |
| `avvicinamento` | number | 220 | Avvicinamento alla camera in Z (px) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `easing` | easing | "power2.inOut" | Easing del flip |
| `coloreOriginale` | color | "#3b3430" | Colore delle forme originali |
| `coloreCopia` | color | "#ff9a52" | Colore delle forme copiate |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- In After Effects il flip è istantaneo (Transform > Flip Horizontal/Vertical); qui è animato con una rotazione di 180° per renderlo leggibile. Per un flip secco: durata breve o easing `power4.out`.
- Il motion blur delle forme precomposte non è modellato.
- Le due forme (cerchio e pillola) e i colori sono stimati: nel video sono forme già presenti nella composizione.
- La copia sta sopra le originali: la copia avvicinata parte dall'ordine «sopra Shift» della timeline.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `forma-duplicata-flip-3d`, `forma-duplicata-flip-3d--orizzontale`, `forma-duplicata-flip-3d--verticale-vicina`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/forma-duplicata-flip-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/forma-duplicata-flip-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/forma-duplicata-flip-3d/previews/default/confronto.json)
- [confronto orizzontale](../library/techniques/forma-duplicata-flip-3d/previews/orizzontale/confronto.json)
- [confronto verticale-vicina](../library/techniques/forma-duplicata-flip-3d/previews/verticale-vicina/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9981 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/forma-duplicata-flip-3d/previews/default/foglio.jpg) · [orizzontale](../library/techniques/forma-duplicata-flip-3d/previews/orizzontale/foglio.jpg) · [verticale-vicina](../library/techniques/forma-duplicata-flip-3d/previews/verticale-vicina/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

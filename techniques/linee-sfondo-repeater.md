---
id: motion-207
slug: linee-sfondo-repeater
name: Linee di sfondo con Repeater
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «linee-sfondo-repeater»)"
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
keywords: ["linee","sfondo","con","repeater"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Linee di sfondo con Repeater

## Ricerca · linee sfondo con repeater

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-207`, categoria grafico. Una linea verticale sottile è ripetuta con il Repeater (17 copie a passo costante in X); l'opacità parte da 0 sulla prima copia e cresce a ogni copia, e le linee si tracciano dall'alto una dopo l'altra (trim path con stagger). Il gruppo è al 50% di opacità: il ritmo di striature riempie lo sfondo gradualmente.

## 2. Obiettivo visivo
Linee ripetute con Repeater (circa 17 copie, spostate in X, opacità da zero) riempiono lo sfondo gradualmente con ritmo di striature.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfondo vuoto: tutte le linee sono ritagliate (non tracciate).
- Fine: 17 linee verticali a passo 60 px, tracciate dall'alto; l'opacità cresce dalla prima (0) all'ultima (1), tutto al 50%.

## 5. Riferimenti e provenienza
- How to Edit that Cinematic Chart  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=mMkDoQKY8VE&t=313s (5:13–6:02)

In After Effects (dalla fonte):
- Penna per due punti tenendo Shift, stroke attivo e fill spento, spessore 3 o 4
- Add Repeater con 17 copie circa, Transform Repeater con posizione X regolata, opacità iniziale a 0
- Portare l'opacità del livello a 50% e cambiare colore

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `livello` (group, dentro `frame`)
- `linee` (repeater, dentro `livello`)

## 7. Principio di animazione
Linee ripetute con Repeater (circa 17 copie, spostate in X, opacità da zero) riempiono lo sfondo gradualmente con ritmo di striature.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `linee.translate`: t=`0` → [`xIniziale`, `0`]; t=`1` → [`xIniziale`, `0`]
- `linee.opacity`: t=`0` → `0`; t=`1` → `0`
- `linee.clip` (stagger): t=`0` → [`100`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi; ogni linea si traccia per durata − ritardo × (copie − 1)) |
| `copie` | integer | 17 | Numero di linee (Repeater Copies) |
| `passoX` | number | 60 | Distanza tra le linee (px; Repeater position X) |
| `xIniziale` | number | -480 | X della prima linea dal centro (px; −(copie − 1) × passoX / 2 per centrare) |
| `spessore` | number | 4 | Spessore della linea (px; 3 o 4 nel tutorial) |
| `passoOpacita` | number | 0.0625 | Opacità guadagnata per copia (la prima copia parte da 0; 1/16 = ultima copia a 1) |
| `opacitaLivello` | number | 0.5 | Opacità del livello (50%) |
| `ritardo` | integer | 2 | Ritardo tra una linea e la successiva (fotogrammi) |
| `easing` | easing | "expo.out" | Easing del tracciamento |
| `colore` | color | "#ffffff" | Colore delle linee |
| `background` | color | "#0b0f1a" | Sfondo |

## 13. Limitazioni tecniche
- Il tracciamento usa un ritaglio dall'alto (clip inset) su una linea piena al posto di Trim Paths: stesso effetto visivo di un tratto che si disegna dall'alto verso il basso.
- Il Repeater del tutorial porta l'opacità iniziale a 0 (la fine resta a 100): qui `passoOpacita` aggiunge 1/16 a ogni copia e la prima copia (opacità 0) non si vede mai. Il livello è al 50% e di colore a scelta, come nel tutorial.
- Linee verticali (le due punte con Shift del tutorial, orientamento non dichiarato), spessore 4 px, passo 60 px e ritardo di tracciamento di 2 fotogrammi sono stimati. Con ritardo 2 e 17 copie ogni linea si traccia in durata − 32 fotogrammi.
- `xIniziale` non si ricalcola da solo se si cambiano `copie` o `passoX` (−(copie − 1) × passoX / 2 per centrare).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `linee-sfondo-repeater`, `linee-sfondo-repeater--fitte-28`, `linee-sfondo-repeater--nove-linee-larghe`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/linee-sfondo-repeater/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/linee-sfondo-repeater/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/linee-sfondo-repeater/previews/default/confronto.json)
- [confronto fitte-28](../library/techniques/linee-sfondo-repeater/previews/fitte-28/confronto.json)
- [confronto nove-linee-larghe](../library/techniques/linee-sfondo-repeater/previews/nove-linee-larghe/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio guardato (23/11): motori coerenti, righe sottili e poco visibili a scala ridotta) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/linee-sfondo-repeater/previews/default/foglio.jpg) · [fitte-28](../library/techniques/linee-sfondo-repeater/previews/fitte-28/foglio.jpg) · [nove-linee-larghe](../library/techniques/linee-sfondo-repeater/previews/nove-linee-larghe/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

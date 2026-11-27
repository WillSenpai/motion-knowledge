---
id: motion-215
slug: text-swap-crossfade
name: Cambio testo con dissolvenza
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «text-swap-crossfade»)"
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
keywords: ["cambio","testo","con","dissolvenza","text","swap","crossfade"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Cambio testo con dissolvenza

## Ricerca · cambio testo con dissolvenza text swap crossfade

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-215`, categoria testo. Una parola esce scendendo e svanendo in un istante, mentre la successiva entra salendo da 0% a 100% di opacità, con un fotogramma di sfasamento tra i due livelli per un cambio più fluido (Ctrl+D sul livello, keyframe spostati).

## 2. Obiettivo visivo
Una parola esce (scende o svanisce in un istante) mentre la successiva entra (sale o sale da 0% a 100%), con un frame di sfasamento tra i due livelli o sull'impatto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: La prima parola è al centro; la seconda è nascosta, sotto di 160 px.
- Fine: La seconda parola è al centro; la prima è uscita verso il basso.

## 5. Riferimenti e provenienza
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=139s (2:19–3:04)
- Smooth Movement + Bounce = Insane Edits | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Zg4QAyt-izY&t=650s (10:50–11:34)

In After Effects (dalla fonte):
- Duplicare il livello di testo con Ctrl+D, poi U per mostrare i keyframe
- Eliminare i tre keyframe a destra e posizionare la seconda parola subito dopo che la prima scende
- Per la sostituzione finale, spostare i keyframe a sinistra o a destra per allineare il tempo
- Sfasare di un frame il secondo livello, per un effetto più fluido
- Keyframe di opacita di entrambi i testi con Alt+Shift+T, spostare avanti e portare a 0%
- Accelerare la sparizione
- Duplicare sale, eliminare i keyframe e tenere l'opacita a 100%; testo '1 plus 1' al centro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppoA` (group, dentro `frame`)
- `testoA` (text, dentro `gruppoA`)
- `gruppoB` (group, dentro `frame`)
- `testoB` (text, dentro `gruppoB`)

## 7. Principio di animazione
Una parola esce (scende o svanisce in un istante) mentre la successiva entra (sale o sale da 0% a 100%), con un frame di sfasamento tra i due livelli o sull'impatto.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `gruppoA.translate`: t=`0` → [`0`, `0`]; t=`tUscita` → [`0`, `0`]; t=`tFine` → [`0`, `distanza`] (`easingUscita`); t=`1` → [`0`, `distanza`]
- `gruppoA.opacity`: t=`0` → `1`; t=`tUscita` → `1`; t=`tFine` → `0` (`easingUscita`); t=`1` → `0`
- `gruppoB.translate`: t=`0` → [`0`, `distanza`]; t=`tEntrata` → [`0`, `distanza`]; t=`tFine` → [`0`, `0`] (`easingEntrata`); t=`1` → [`0`, `0`]
- `gruppoB.opacity`: t=`0` → `0`; t=`tEntrata` → `0`; t=`tFine` → `1` (`easingEntrata`); t=`1` → `1`

## 10. Curve di easing
- `easingEntrata`: expo.out (alternative: power4.out, power3.out)
- `easingUscita`: power3.in (alternative: power2.in, expo.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "UNO" | Parola in uscita |
| `testoB` | string | "DUE" | Parola in entrata |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `distanza` | number | 160 | Spostamento verticale (px) |
| `tUscita` | number | 0.4 | Inizio uscita della prima parola (0-1) |
| `tEntrata` | number | 0.4333 | Inizio entrata della seconda (0-1; +1 fotogramma a 30 fotogrammi) |
| `tFine` | number | 0.8 | Fine del movimento (0-1) |
| `easingEntrata` | easing | "expo.out" | Easing dell'entrata |
| `easingUscita` | easing | "power3.in" | Easing dell'uscita |
| `colorA` | color | "#f4efe6" | Colore della prima parola |
| `colorB` | color | "#ff8a3d" | Colore della seconda parola |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Stimati: distanza di 160 px, uscita al 40% della durata, fine del movimento all'80% (il tutorial non dà valori). Lo sfasamento di 1 fotogramma (valore dichiarato) è tEntrata − tUscita ≈ 0,0333 su 30 fotogrammi; con altre durate va ricalcolato (1 / (durata − 1)).
- Esce scendendo e svanendo, entra salendo: il tutorial dice «scende» per la parola in uscita e «sale» per la successiva. Le altre varianti (svanire sul posto, taglio sull'impatto) si ottengono con distanza 0 o con tFine vicino a tUscita.
- Easing: uscita power3.in, entrata expo.out (curva con coda lunga, come i keyframe «allargati» del tutorial).
- Il parlato non dà numeri sull'opacità oltre «a 0%»: l'uscita arriva a 0, l'entrata a 1.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-swap-crossfade`, `text-swap-crossfade--rapido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-swap-crossfade/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-swap-crossfade/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/text-swap-crossfade/previews/default/confronto.json)
- [confronto rapido](../library/techniques/text-swap-crossfade/previews/rapido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9973 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/text-swap-crossfade/previews/default/foglio.jpg) · [rapido](../library/techniques/text-swap-crossfade/previews/rapido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

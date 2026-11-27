---
id: motion-234
slug: lettere-cadono-rimbalzano
name: Lettere che cadono e rimbalzano
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 3 video (voce di catalogo «lettere-cadono-rimbalzano»)"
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
keywords: ["lettere","che","cadono","rimbalzano","rimbalzo","bounce","overshoot","smorzato","gravità","bouncy text","drop"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere che cadono e rimbalzano

## Ricerca · lettere che cadono rimbalzano rimbalzo bounce overshoot smorzato gravità bouncy text drop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-234`, categoria testo. Le lettere arrivano una a una dall'alto (o dal basso), crescendo in altezza da 0, superano il punto di arrivo e si assestano con un rimbalzo smorzato mentre sfumano in entrata. Resa a keyframe dei tre animatori di posizione sfasati (-100, +50, -10) o dell'overshoot da expression selector di After Effects.

## 2. Obiettivo visivo
Le lettere arrivano una a una (Y -100/-200 dall'alto o +100 dal basso, scala Y 0 → 100) con un rimbalzo smorzato: con un expression selector di overshoot (frequency 1 = lento, 10 = nervoso; decay 5 ideale) oppure senza espressioni con tre animatori di posizione (-100, +50, -10) sfasati di 5 frame più una dissolvenza di 0,5 s.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere invisibili, schiacciate (scala Y 0) e spostate di `partenza` px.
- Fine: Parola a riposo, scala 1, opacità 1.

## 5. Riferimenti e provenienza
- Smooth Bouncy Text Animation Tutorial in After Effects | Overshoot Bounce | No Plugins (smertimba-testi) — https://www.youtube.com/watch?v=9xI9Yn6TE4A&t=0s (0:00–3:05)
- Text Bounce Animation Tutorial in After Effects | Text Bounce Effect (smertimba-testi) — https://www.youtube.com/watch?v=A-yrKA46g4U&t=0s (0:00–1:05)
- Text Bounce Effect Tutorial in After Effects | No Expressions (smertimba-testi) — https://www.youtube.com/watch?v=rDwdXeouQVU&t=0s (0:00–2:35)

In After Effects (dalla fonte):
- Animate > Position, Add Scale, Add Opacity, Add Selector > Expression
- Amount: espressione overshoot dalla descrizione
- Position Y 100, Scale [100, 0], Opacity 0
- Frequency 1-10, Decay ~5
- Save Animation Preset sull'animatore
- Animate > Position, Add > Opacity
- Add > Selector > Expression
- Amount: espressione bounce dal commento
- Position Y -200, opacità 0
- Motion blur

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Le lettere arrivano una a una (Y -100/-200 dall'alto o +100 dal basso, scala Y 0 → 100) con un rimbalzo smorzato: con un expression selector di overshoot (frequency 1 = lento, 10 = nervoso; decay 5 ideale) oppure senza espressioni con tre animatori di posizione (-100, +50, -10) sfasati di 5 frame più una dissolvenza di 0,5 s.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `chars.translate` (stagger): t=`0` → [`0`, `partenza`]; t=`0.34` → [`0`, `rimbalzo1`] (`easing`); t=`0.6` → [`0`, `rimbalzo2`] (`sine.inOut`); t=`0.85` → [`0`, `0`] (`sine.inOut`)
- `chars.scaleY` (stagger): t=`0` → `scalaIniziale`; t=`0.34` → `1` (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`0.5` → `1` (`power1.out`)

## 10. Curve di easing
- `easing`: power2.out (alternative: power3.out, expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BOUNCE" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `staggerFrames` | integer | 3 | Ritardo tra lettere (fotogrammi) |
| `ordine` | enum | "normal" | Ordine delle lettere |
| `partenza` | number | -200 | Posizione Y iniziale (px, negativo = dall'alto) |
| `rimbalzo1` | number | 50 | Primo superamento (px) |
| `rimbalzo2` | number | -10 | Secondo rimbalzo (px) |
| `scalaIniziale` | number | 0 | Scala Y iniziale (0-2) |
| `easing` | easing | "power2.out" | Curva della caduta |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Il rimbalzo è una sequenza di keyframe con ampiezza decrescente: approssima sia l'expression selector di overshoot (frequency 1, decay 5) sia i tre animatori sfasati; frequency e decay non sono parametri.
- Durata, stagger, tempi dei keyframe e dimensione sono stimati; -200, +50, -10, scala Y 0 e dissolvenza di circa 0,5 s vengono dal tutorial.
- La scala Y agisce attorno al centro della lettera (nel motore i figli di un text-split non hanno anchor point sulla linea di base).
- Motion blur non modellato.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lettere-cadono-rimbalzano`, `lettere-cadono-rimbalzano--dal-basso`, `lettere-cadono-rimbalzano--dal-centro`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lettere-cadono-rimbalzano/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lettere-cadono-rimbalzano/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-basso](../library/techniques/lettere-cadono-rimbalzano/previews/dal-basso/confronto.json)
- [confronto dal-centro](../library/techniques/lettere-cadono-rimbalzano/previews/dal-centro/confronto.json)
- [confronto default](../library/techniques/lettere-cadono-rimbalzano/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; lettere che cadono una dopo l'altra con rimbalzo smorzato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-basso](../library/techniques/lettere-cadono-rimbalzano/previews/dal-basso/foglio.jpg) · [dal-centro](../library/techniques/lettere-cadono-rimbalzano/previews/dal-centro/foglio.jpg) · [default](../library/techniques/lettere-cadono-rimbalzano/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

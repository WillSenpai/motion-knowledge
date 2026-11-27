---
id: motion-021
slug: shake-verticale-preset
name: Shake verticale (preset)
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 15 video (voce di catalogo «shake-verticale-preset»)"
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
keywords: ["shake","verticale","preset"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Shake verticale (preset)

## Ricerca · shake verticale preset

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-021`, categoria camera. Raffica di shake verticale che scuote la scena all'inizio e poi si ferma, come i preset shake (Motion Essence, VHD) incollati su un adjustment layer: l'ampiezza decade a zero mentre la scala del fondo, aumentata per coprire i bordi, torna a 1. Il logo ha la sua scala (75).

## 2. Obiettivo visivo
Un preset di shake (pack Motion Essence, Boost, VHD) su adjustment layer o sul logo scuote la scena in una raffica iniziale che poi si ferma; la scala del fondo aumenta per coprire i bordi e lo shake si sfasa di un frame sul rimbalzo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena ingrandita (zoomIniziale), shake verticale alla massima ampiezza.
- Fine: Scena a scala 1 e ferma: ampiezza dello shake a zero.

## 5. Riferimenti e provenienza
- How To Edit Perfect Visual Hooks for Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=AKuqqPuciy0&t=379s (6:19–6:42)
- Use This Effect to Break Anything! (bart-vfx) — https://www.youtube.com/watch?v=FGSinmiAC4c&t=415s (6:55–7:18)
- Get More Views with 3 Easy Hook Tricks (bart-vfx) — https://www.youtube.com/watch?v=KBatNPKypYA&t=247s (4:07–4:30)
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=326s (5:26–5:48)
- Create 3D Negative Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=MfyRctzGEy4&t=462s (7:42–8:27)
- I wanted to share it with you for a while (bart-vfx) — https://www.youtube.com/watch?v=N4Gvpjj850o&t=618s (10:18–11:05)

In After Effects (dalla fonte):
- Copia e incolla di un effetto shake verticale sul layer
- In alternativa, keyframe di scala con zoom out
- Shake verticale (preset di un pacchetto, detto a voce) copiato sopra il logo
- Keyframe stretti per un movimento rapido
- Scala del logo a 75
- Duplica lo shake e portalo sopra il video
- Regola i keyframe del livello per sincronizzarli
- Motion Essence > shake > Full HD vertical
- Copiare e incollare lo shake sul layer
- Transform: scala che si riduce nel tempo per lo zoom-out

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `cornice` (shape, dentro `scena`)
- `logo` (text, dentro `scena`)

## 7. Principio di animazione
Un preset di shake (pack Motion Essence, Boost, VHD) su adjustment layer o sul logo scuote la scena in una raffica iniziale che poi si ferma; la scala del fondo aumenta per coprire i bordi e lo shake si sfasa di un frame sul rimbalzo.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `scena.scale`: t=`0` → `zoomIniziale`; t=`1` → `1` (`easingZoom`)
- `scena.wiggle`: t=`0` → [`ampiezzaX`, `ampiezza`, `frequenza`, `rollio`]; t=`quotaRaffica` → [`0`, `0`, `frequenza`, `0`] (`easingRaffica`); t=`1` → [`0`, `0`, `frequenza`, `0`]
- `logo.scale`: t=`0` → `scalaLogo`; t=`1` → `scalaLogo`

## 10. Curve di easing
- `easingRaffica`: power3.out (alternative: expo.out, power2.out)
- `easingZoom`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo del logo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `ampiezza` | number | 60 | Ampiezza verticale iniziale (px) |
| `ampiezzaX` | number | 0 | Ampiezza orizzontale iniziale (px, 0 = solo verticale) |
| `frequenza` | number | 9 | Frequenza (oscillazioni al secondo) |
| `rollio` | number | 0 | Rollio (°, 0 = nessuno) |
| `quotaRaffica` | number | 0.7 | Quota della durata in cui lo shake si spegne |
| `easingRaffica` | easing | "power3.out" | Easing dello spegnimento dello shake |
| `zoomIniziale` | number | 1.12 | Scala iniziale del fondo (deve coprire l'ampiezza: i bordi non devono scoprirsi) |
| `easingZoom` | easing | "power2.inOut" | Easing dello zoom-out |
| `scalaLogo` | number | 75 | Scala del logo (%) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione del testo (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorScenaAlto` | color | "#24365e" | Colore della scena (alto) |
| `colorScenaBasso` | color | "#0d1428" | Colore della scena (basso) |
| `colorAccento` | color | "#ff8a3d" | Colore della cornice ai bordi |
| `background` | color | "#000000" | Sfondo dietro la scena (visibile solo se i bordi si scoprono) |

## 13. Limitazioni tecniche
- Un preset di shake non è disponibile: è reso come wiggle deterministico (rumore con seme) verticale con ampiezza che decade a zero (raffica che poi si ferma). Preset 'strong shock': ampiezza 60 px, 9 oscillazioni al secondo, quota 0,7 e zoom 1,12 sono valori stimati.
- La scala del fondo copre i bordi: zoomIniziale - 1 deve essere almeno 2 x ampiezza / 1920 (verticale), altrimenti si scopre lo sfondo.
- Scala del logo 75 (valore del tutorial), costante.
- Non modellati: lo sfasamento di un frame sul rimbalzo tra shake del logo e shake del video (un solo wiggle sull'intera scena), il motion blur direzionale dello shake e il keyframe di scala alternativo con zoom-out sul solo logo.
- Il wiggle è un movimento rigido: tutta la scena (sfondo, cornice, logo) si sposta insieme. In HyperFrames usa il campionatore.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (il logo) a prescindere dall'ordine nel documento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `shake-verticale-preset`, `shake-verticale-preset--forte`, `shake-verticale-preset--leggero-rollio`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/shake-verticale-preset/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/shake-verticale-preset/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/shake-verticale-preset/previews/default/confronto.json)
- [confronto forte](../library/techniques/shake-verticale-preset/previews/forte/confronto.json)
- [confronto leggero-rollio](../library/techniques/shake-verticale-preset/previews/leggero-rollio/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9926 · 11 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/shake-verticale-preset/previews/default/foglio.jpg) · [forte](../library/techniques/shake-verticale-preset/previews/forte/foglio.jpg) · [leggero-rollio](../library/techniques/shake-verticale-preset/previews/leggero-rollio/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

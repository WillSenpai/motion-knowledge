---
id: motion-241
slug: parole-impilate-che-si-aprono
name: Parole impilate: la parola si apre e scopre la successiva
category: testo
difficulty: intermediate
version: 1.0.1
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «parole-impilate-che-si-aprono»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related:
  - tracking-collapse-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["parole","impilate","parola","apre","scopre","successiva","che","aprono","split stack","parole impilate","metà","si apre","parola successiva","tagliata a metà","tipografia","split typography","si"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Parole impilate: la parola si apre e scopre la successiva

## Ricerca · parole impilate parola apre scopre successiva che aprono split stack parole impilate metà si apre parola successiva tagliata a metà tipografia split typography si

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-241`, categoria testo. Ogni parola compare di scatto (lettere dal basso con tracking compresso), poi si taglia a metà: la parte alta sale e la bassa scende, e al centro compare la parola successiva, più piccola. Tre parole impilate con skew -8 e zoom finale 100 → 90%.

## 2. Obiettivo visivo
Ogni parola compare con un reveal snappy (Y 60, tracking -150, 15 frame, picco centrale), poi le sue due metà (stessa maschera, una invertita) si separano in alto e in basso in 1 s e al centro compare la parola successiva più piccola; tre parole impilate, skew -8, zoom finale 100 → 90%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadro vuoto: tutte le lettere trasparenti.
- Fine: Pila di cinque fasce: metà alta di parola 1 e 2, parola 3 intera al centro, metà bassa di parola 2 e 1; scala 90%.

## 5. Riferimenti e provenienza
- Split Typography Animation Tutorial in After Effects | Creative Typography | Split-Stack Text (smertimba-testi) — https://www.youtube.com/watch?v=3LYKtywGQz0&t=0s (0:00–5:30)

In After Effects (dalla fonte):
- Animator: Position 60, Tracking -150, Opacity 0, Start 0→100% in 15 f, F9 maniglie all'interno
- Solido BG + testo in precomp
- Maschera metà superiore, copia con maschera invertita
- Position: metà su e giù in 1 s (da 0:15 a 1:15)
- Parola 2 al centro (150 px), stesso procedimento, poi parola 3
- Transform skew -8
- Null: scala 100 → 90 tra 2 s e 3 s

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `zoom` (group, dentro `frame`)
- `skew` (group, dentro `zoom`)
- `spinta2Alto` (group, dentro `skew`)
- `spinta2Basso` (group, dentro `skew`)
- `w1Alto` (group, dentro `spinta2Alto`)
- `c1Alto` (text-split, dentro `w1Alto`)
- `w1Basso` (group, dentro `spinta2Basso`)
- `c1Basso` (text-split, dentro `w1Basso`)
- `w2Alto` (group, dentro `skew`)
- `c2Alto` (text-split, dentro `w2Alto`)
- `w2Basso` (group, dentro `skew`)
- `c2Basso` (text-split, dentro `w2Basso`)
- `w3Intera` (group, dentro `skew`)
- `c3Intera` (text-split, dentro `w3Intera`)

## 7. Principio di animazione
Ogni parola compare con un reveal snappy (Y 60, tracking -150, 15 frame, picco centrale), poi le sue due metà (stessa maschera, una invertita) si separano in alto e in basso in 1 s e al centro compare la parola successiva più piccola; tre parole impilate, skew -8, zoom finale 100 → 90%.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `c1Alto.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.119` → [`0`, `0`] (`easingReveal`)
- `c1Alto.opacity` (stagger): t=`0` → `0`; t=`0.119` → `1` (`power2.out`)
- `w1Alto.translate`: t=`0` → [`0`, `0`]; t=`0.169` → [`0`, `0`]; t=`0.506` → [`0`, `apertura1`] (`easingApertura`)
- `c1Basso.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.119` → [`0`, `0`] (`easingReveal`)
- `c1Basso.opacity` (stagger): t=`0` → `0`; t=`0.119` → `1` (`power2.out`)
- `w1Basso.translate`: t=`0` → [`0`, `0`]; t=`0.169` → [`0`, `0`]; t=`0.506` → [`0`, `apertura1`] (`easingApertura`)
- `c2Alto.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.357` → [`0`, `salita`]; t=`0.476` → [`0`, `0`] (`easingReveal`)
- `c2Alto.opacity` (stagger): t=`0` → `0`; t=`0.357` → `0`; t=`0.476` → `1` (`power2.out`)
- `w2Alto.translate`: t=`0` → [`0`, `0`]; t=`0.506` → [`0`, `0`]; t=`0.843` → [`0`, `apertura2`] (`easingApertura`)
- `c2Basso.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.357` → [`0`, `salita`]; t=`0.476` → [`0`, `0`] (`easingReveal`)
- `c2Basso.opacity` (stagger): t=`0` → `0`; t=`0.357` → `0`; t=`0.476` → `1` (`power2.out`)
- `w2Basso.translate`: t=`0` → [`0`, `0`]; t=`0.506` → [`0`, `0`]; t=`0.843` → [`0`, `apertura2`] (`easingApertura`)
- `c3Intera.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.714` → [`0`, `salita`]; t=`0.833` → [`0`, `0`] (`easingReveal`)
- `c3Intera.opacity` (stagger): t=`0` → `0`; t=`0.714` → `0`; t=`0.833` → `1` (`power2.out`)
- `zoom.scale`: t=`0` → `1`; t=`0.674` → `1`; t=`1` → `scalaFinale` (`power2.inOut`)
- `spinta2Alto.translate`: t=`0` → [`0`, `0`]; t=`0.506` → [`0`, `0`]; t=`0.843` → [`0`, `apertura2`] (`easingApertura`)
- `spinta2Basso.translate`: t=`0` → [`0`, `0`]; t=`0.506` → [`0`, `0`]; t=`0.843` → [`0`, `apertura2`] (`easingApertura`)

## 10. Curve di easing
- `easingReveal`: power4.inOut (alternative: expo.inOut, expo.out)
- `easingApertura`: power4.inOut (alternative: power3.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `parola1` | string | "MOTION" | Prima parola |
| `parola2` | string | "DESIGN" | Seconda parola |
| `parola3` | string | "STUDIO" | Terza parola |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `fontSize1` | number | 190 | Dimensione parola 1 (px) |
| `fontSize2` | number | 130 | Dimensione parola 2 (px) |
| `fontSize3` | number | 95 | Dimensione parola 3 (px) |
| `apertura1` | number | 125 | Apertura delle metà della parola 1 (px per lato) |
| `apertura2` | number | 72 | Apertura delle metà della parola 2 (px per lato) |
| `salita` | number | 60 | Spostamento iniziale in Y (px) |
| `compressione` | number | 28 | Tracking iniziale (px per lettera) |
| `skew` | number | -8 | Inclinazione (gradi) |
| `scalaFinale` | number | 0.9 | Scala finale |
| `easingReveal` | easing | "power4.inOut" | Curva del reveal |
| `easingApertura` | easing | "power4.inOut" | Curva dell'apertura |
| `fontFamily` | string | "Arial Black" | Font |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- La divisione con due maschere (una invertita) è resa con due copie di ogni parola in gruppi con clip-path statico sulla metà alta e bassa del quadro; i gruppi traslano in direzioni opposte portandosi dietro il ritaglio. Il taglio passa circa a metà delle maiuscole (interlinea 0,9).
- Tempi (D = 90, parole di 6 lettere, stagger 1): reveal 1 ai fotogrammi 0-15, apertura 1 a 15-45, reveal 2 a 30-45, apertura 2 a 45-75, reveal 3 a 60-75, zoom 60-89. Con parole di lunghezza diversa gli istanti del reveal si spostano di pochi fotogrammi (t è normalizzato sulla finestra di ogni lettera).
- Stimati: dimensioni, aperture, istanti di partenza delle parole 2 e 3. Tracking -150 di After Effects reso come 28 px per lettera a 190 px. Curve «picco centrale» = power4.inOut.
- apertura1 ≥ apertura2 + metà altezza delle maiuscole della parola 2, altrimenti le fasce si sovrappongono.
- Quando si apre la seconda parola, le metà della prima si allontanano della stessa apertura (gruppi spinta2Alto/spinta2Basso), come nel tutorial dove si riallineano le posizioni della prima parola: così le parole restano impilate senza sovrapporsi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `parole-impilate-che-si-aprono`, `parole-impilate-che-si-aprono--dritto`, `parole-impilate-che-si-aprono--parole`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/parole-impilate-che-si-aprono/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/parole-impilate-che-si-aprono/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### RELATED_TO
- [[tracking-collapse-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/parole-impilate-che-si-aprono/previews/default/confronto.json)
- [confronto dritto](../library/techniques/parole-impilate-che-si-aprono/previews/dritto/confronto.json)
- [confronto parole](../library/techniques/parole-impilate-che-si-aprono/previews/parole/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9960 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: fogli guardati; corretto (le metà della prima parola seguono l'apertura della seconda, apertura2 72): tre parole in split-stack, composizione compatta) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/parole-impilate-che-si-aprono/previews/default/foglio.jpg) · [dritto](../library/techniques/parole-impilate-che-si-aprono/previews/dritto/foglio.jpg) · [parole](../library/techniques/parole-impilate-che-si-aprono/previews/parole/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.1 | 2026-11-27 | Prima versione |

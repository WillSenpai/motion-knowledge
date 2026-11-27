---
id: motion-251
slug: viaggio-camera-scene-impilate
name: Viaggio di camera tra scene impilate in profondità
category: camera
difficulty: media
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Vijay Gupta: Understand 3D Camera in After Effects (Finally!)"
source_license: tecnica ricostruita da tutorial; nessun materiale del video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - overlapping-null-chain
  - null-camera-rig
  - parallasse-profondita-z-dei-livelli
  - separazione-z-con-scala
  - movimento-camera-fluido-senza-arresto
  - finitura-scena-camera-3d
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["viaggio di camera","scene impilate","profondità","camera 3d","null per movimento","catena di null","parallasse","promo","trailer","un nodo","keyframe velocity 75","camera senza keyframe","viaggio","camera","scene","impilate"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Viaggio di camera tra scene impilate in profondità

## Ricerca · viaggio di camera scene impilate profondità camera 3d null per movimento catena di null parallasse promo trailer un nodo keyframe velocity 75 camera senza keyframe viaggio camera scene impilate

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-251`, categoria camera. Tre scene stanno a profondità diverse (la prima più lontana, la seconda a metà, l'ultima a Z 0) e spostate di lato; ogni scena ha tre livelli distanziati in Z, quindi ogni movimento produce parallasse. La camera non ha keyframe: ogni movimento vive su un proprio null (qui un gruppo annidato) con due soli keyframe, e il null nuovo fa da genitore al precedente. Il primo movimento è un allontanamento con picco a sinistra; i passaggi tra scene sono simmetrici (influenza 75/75) e partono prima che il precedente finisca; l'uscita scende in Y e lascia il posto al logo 2D sopra lo sfondo fermo.

## 2. Obiettivo visivo
Le scene di un video stanno a profondità diverse (3000, 1500, 0) e la camera viaggia dall'una all'altra; la camera non ha keyframe: ogni movimento vive su un null nuovo, genitore del precedente, con due soli keyframe e un movimento anticipato rispetto alla fine del precedente.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Camera vicina alla scena 1 (lontana e a sinistra): si vede il primo titolo grande.
- Fine: Scene uscite in alto; logo 2D al centro sopra lo sfondo fermo.

## 5. Riferimenti e provenienza
- Understand 3D Camera in After Effects (Finally!) (Vijay Gupta) — https://www.youtube.com/watch?v=r8ogd5AvBko&t=1470s (24:30–45:54)

In After Effects (dalla fonte):
- Livelli delle scene in 3D (sfondo comune e logo finale restano 2D)
- Scene a Z 3000, 1500 e 0, spostate in X; livelli di una scena a +250 px uno dall'altro
- Camera a un nodo, 50 mm, profondità di campo spenta mentre si anima
- Null 3D, camera figlia del null; keyframe solo sul null
- Primo movimento: allontanamento, influenza 0% in partenza (picco a sinistra)
- Per ogni movimento nuovo: null nuovo 3D, il null precedente diventa suo figlio
- Passaggi tra scene: Keyframe Velocity 75/75, keyframe anticipati
- Uscita: null nuovo che scende in Y; il logo 2D compare
- Alt+trascina per ritemporizzare tutto; motion blur e profondità di campo alla fine

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `n4` (group, dentro `frame`)
- `n3` (group, dentro `n4`)
- `n2` (group, dentro `n3`)
- `n1` (group, dentro `n2`)
- `base` (group, dentro `n1`)
- `scena1` (group, dentro `base`)
- `scena1fondo` (shape, dentro `scena1`)
- `scena1titolo` (text, dentro `scena1`)
- `scena1primo` (shape, dentro `scena1`)
- `scena2` (group, dentro `base`)
- `scena2fondo` (shape, dentro `scena2`)
- `scena2titolo` (text, dentro `scena2`)
- `scena2primo` (shape, dentro `scena2`)
- `scena3` (group, dentro `base`)
- `scena3fondo` (shape, dentro `scena3`)
- `scena3titolo` (text, dentro `scena3`)
- `scena3primo` (shape, dentro `scena3`)
- `logo` (text, dentro `frame`)

## 7. Principio di animazione
Le scene di un video stanno a profondità diverse (3000, 1500, 0) e la camera viaggia dall'una all'altra; la camera non ha keyframe: ogni movimento vive su un null nuovo, genitore del precedente, con due soli keyframe e un movimento anticipato rispetto alla fine del precedente.

## 8. Scomposizione temporale
Default: 240 fotogrammi a 30 fps (0-239).

## 9. Keyframe e trasformazioni
- `base.translate`: t=`0` → [`scarto`, `0`]; t=`1` → [`scarto`, `0`]
- `base.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `n1.translateZ`: t=`0` → `allontanamento`; t=`0.22` → `0` (`easingPrimo`); t=`1` → `0`
- `n2.translate`: t=`0` → [`0`, `0`]; t=`0.18` → [`0`, `0`]; t=`0.46` → [`scarto`, `0`] (`easingPassaggio`); t=`1` → [`scarto`, `0`]
- `n2.translateZ`: t=`0` → `0`; t=`0.18` → `0`; t=`0.46` → `profondita` (`easingPassaggio`); t=`1` → `profondita`
- `n3.translate`: t=`0` → [`0`, `0`]; t=`0.42` → [`0`, `0`]; t=`0.72` → [`scarto`, `0`] (`easingPassaggio`); t=`1` → [`scarto`, `0`]
- `n3.translateZ`: t=`0` → `0`; t=`0.42` → `0`; t=`0.72` → `profondita` (`easingPassaggio`); t=`1` → `profondita`
- `n4.translate`: t=`0` → [`0`, `0`]; t=`0.8` → [`0`, `0`]; t=`0.95` → [`0`, `uscita`] (`easingPassaggio`); t=`1` → [`0`, `uscita`]
- `logo.opacity`: t=`0` → `0`; t=`0.88` → `0`; t=`1` → `1` (`power2.out`)
- `logo.scale`: t=`0` → `0.9`; t=`0.88` → `0.9`; t=`1` → `1` (`expo.out`)
- `scena1.translate`: t=`0` → [`scarto`, `0`]; t=`1` → [`scarto`, `0`]
- `scena1.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `scena1fondo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena1primo.translate`: t=`0` → [`0`, `200`]; t=`1` → [`0`, `200`]
- `scena1primo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena2.translate`: t=`0` → [`scarto`, `0`]; t=`1` → [`scarto`, `0`]
- `scena2.translateZ`: t=`0` → `profondita`; t=`1` → `profondita`
- `scena2fondo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena2primo.translate`: t=`0` → [`0`, `200`]; t=`1` → [`0`, `200`]
- `scena2primo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena3.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `0`]
- `scena3.translateZ`: t=`0` → `0`; t=`1` → `0`
- `scena3fondo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena3primo.translate`: t=`0` → [`0`, `200`]; t=`1` → [`0`, `200`]
- `scena3primo.translateZ`: t=`0` → `distanzaLivelli`; t=`1` → `distanzaLivelli`
- `scena3.opacity`: t=`0` → `0`; t=`0.46` → `0`; t=`0.5` → `1` (`power1.out`); t=`1` → `1`

## 10. Curve di easing
- `easingPrimo`: expo.out (alternative: power4.out)
- `easingPassaggio`: power3.inOut (alternative: power2.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 240 | Durata (fotogrammi) |
| `testo1` | string | "TRE SCENE" | Testo scena 1 |
| `testo2` | string | "UNA CAMERA" | Testo scena 2 |
| `testo3` | string | "ARRIVO" | Testo scena 3 |
| `logo` | string | "FINE" | Logo finale (2D) |
| `prospettiva` | number | 1500 | Prospettiva (equivale alla focale) |
| `profondita` | number | 1800 | Profondità della prima scena (la seconda sta a metà) |
| `scarto` | number | 900 | Spostamento laterale delle scene |
| `distanzaLivelli` | number | 160 | Distanza in Z tra i livelli di una scena |
| `allontanamento` | number | 380 | Primo movimento: quanto la camera si allontana |
| `uscita` | number | 1700 | Uscita verso il basso (Y) |
| `easingPrimo` | easing | "expo.out" | Primo movimento (picco a sinistra) |
| `easingPassaggio` | easing | "power3.inOut" | Passaggi tra scene (75/75) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 110 | Dimensione dei titoli |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreScena1` | color | "#c2410c" | Colore scena 1 |
| `coloreScena2` | color | "#7c3aed" | Colore scena 2 |
| `coloreScena3` | color | "#0e7490" | Colore scena 3 |
| `background` | color | "#0d0f14" | Sfondo (2D, fermo) |

## 13. Limitazioni tecniche
- Camera di After Effects → prospettiva CSS sul quadro; muovere la camera = muovere il mondo in verso opposto. Ogni null della catena è un gruppo annidato con un solo movimento: n4 contiene n3 che contiene n2 che contiene n1, come nel tutorial dove il null nuovo fa da genitore al precedente (Camera → Null 24 → Null 25 → …).
- La scena 3 (Z 0) resta invisibile finché la camera non lascia la scena 1: in After Effects in quel tratto è dietro la camera e non viene disegnata, mentre la prospettiva CSS la disegnerebbe enorme davanti all'osservatore quando ci passa accanto.
- Valori del tutorial (comp 1920x1080, camera a un nodo da 50 mm): scene a Z 3000, 1500 e 0, livelli di una scena a 250 px uno dall'altro, primo movimento con picco a sinistra, passaggi con influenza 75/75 anticipati rispetto alla fine del precedente, uscita in Y. Qui le distanze sono ridotte per la prospettiva CSS (1500) e il formato 9:16: valori stimati.
- Influenza 75/75 ≈ power3.inOut (curva simmetrica, stimata); picco a sinistra ≈ expo.out.
- Sfondo e logo restano 2D (fuori dalla catena): non si muovono con la camera, come nel tutorial.
- Non modellati: profondità di campo, motion blur, particelle di fuoco e finitura (glow, curve, grana): vedi la nota finitura-scena-camera-3d.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `viaggio-camera-scene-impilate`, `viaggio-camera-scene-impilate--rapido`, `viaggio-camera-scene-impilate--senza-parallasse`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/viaggio-camera-scene-impilate/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/viaggio-camera-scene-impilate/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[overlapping-null-chain]]
- [[null-camera-rig]]
- [[parallasse-profondita-z-dei-livelli]]
- [[separazione-z-con-scala]]
- [[movimento-camera-fluido-senza-arresto]]
- [[finitura-scena-camera-3d]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/viaggio-camera-scene-impilate/previews/default/confronto.json)
- [confronto rapido](../library/techniques/viaggio-camera-scene-impilate/previews/rapido/confronto.json)
- [confronto senza-parallasse](../library/techniques/viaggio-camera-scene-impilate/previews/senza-parallasse/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9947 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fogli guardati (tre casi): allontanamento dalla scena 1, viaggio con parallasse alla 2 e alla 3, uscita in alto e logo 2D; corretti scena 3 davanti alla camera (nascosta finché la camera non lascia la scena 1), titoli troppo larghi e discontinuità di expo) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/viaggio-camera-scene-impilate/previews/default/foglio.jpg) · [rapido](../library/techniques/viaggio-camera-scene-impilate/previews/rapido/foglio.jpg) · [senza-parallasse](../library/techniques/viaggio-camera-scene-impilate/previews/senza-parallasse/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

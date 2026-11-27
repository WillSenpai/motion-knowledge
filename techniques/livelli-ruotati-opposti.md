---
id: motion-054
slug: livelli-ruotati-opposti
name: Livelli ruotati in direzioni opposte
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «livelli-ruotati-opposti»)"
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
keywords: ["livelli","ruotati","direzioni","opposte","opposti"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Livelli ruotati in direzioni opposte

## Ricerca · livelli ruotati direzioni opposte opposti

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-054`, categoria 3d. Due banner (o gruppi di livelli) ruotati con segni opposti, ±30° su Y e ±15° su X, e spostati lateralmente si aprono ai lati dal centro: un lato si avvicina alla camera, l'altro si allontana, e la scena acquista profondità come in uno zoom. Livelli 3D con camera 35 mm in After Effects.

## 2. Obiettivo visivo
Due gruppi di livelli ruotati con segni opposti (±15° su X, ±30° su Y o Z) e spostati lateralmente si aprono ai lati: un lato si avvicina alla camera, l'altro si allontana, e la scena acquista profondità come in uno zoom.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Due banner sovrapposti al centro, frontali.
- Fine: Banner aperti ai lati con rotazioni Y e X di segno opposto e profondità opposte.

## 5. Riferimenti e provenienza
- Slow It Down (3D Editing) (bart-vfx) — https://www.youtube.com/watch?v=H5rGPLmVjhs&t=98s (1:38–2:21)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=115s (1:55–2:37)
- How to Actually Create Smooth 3D Camera Movement (bart-vfx) — https://www.youtube.com/watch?v=jd9Js7zWVwM&t=142s (2:22–2:45)
- Full 3D Animation Tutorial (Watch me edit) (bart-vfx) — https://www.youtube.com/watch?v=qsFpXYhL15A&t=30s (0:30–0:51)
- BartVFX Rules for 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=sCyGTSEbpUU&t=28s (0:28–1:17)
- Steal my Viral 3D Editing Tricks (bart-vfx) — https://www.youtube.com/watch?v=yh-qxpzAE7s&t=131s (2:11–3:19)

In After Effects (dalla fonte):
- Ctrl+D due volte sul livello, posizioni speculari
- Z position del null per allontanare, Shift+R per Y rotation e inclinazione
- X position per regolare, tenendo Shift per valori più rapidi
- Selezionare tre layer, premere R e ruotare a -15 (prima si prova -20, troppo)
- Gruppo opposto ruotato a 15
- Trascinare un gruppo a destra e l'altro a sinistra, poi regolare separatamente ogni layer
- Duplicare start e rinominarlo mid
- Aumentare la scala
- Rotazione Y per la profondità, poi piccole rotazioni Z e X
- Ridurre la scala

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bannerA` (shape, dentro `frame`)
- `bannerATesto` (text, dentro `bannerA`)
- `bannerB` (shape, dentro `frame`)
- `bannerBTesto` (text, dentro `bannerB`)

## 7. Principio di animazione
Due gruppi di livelli ruotati con segni opposti (±15° su X, ±30° su Y o Z) e spostati lateralmente si aprono ai lati: un lato si avvicina alla camera, l'altro si allontana, e la scena acquista profondità come in uno zoom.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `bannerA.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanza`, `0`] (`easing`)
- `bannerA.rotateY`: t=`0` → `0`; t=`1` → `angoloY` (`easing`)
- `bannerA.rotateX`: t=`0` → `0`; t=`1` → `angoloX` (`easing`)
- `bannerA.translateZ`: t=`0` → `0`; t=`1` → `profondita` (`easing`)
- `bannerB.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanza`, `0`] (`easing`)
- `bannerB.rotateY`: t=`0` → `0`; t=`1` → `angoloY` (`easing`)
- `bannerB.rotateX`: t=`0` → `0`; t=`1` → `angoloX` (`easing`)
- `bannerB.translateZ`: t=`0` → `1`; t=`1` → `profondita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SIDE A" | Testo del lato A (sinistra) |
| `testoB` | string | "SIDE B" | Testo del lato B (destra) |
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `prospettiva` | number | 1050 | Prospettiva (px; focale 35 mm su 36 mm di larghezza: 35 × 1080 / 36 = 1050) |
| `angoloY` | number | 30 | Rotazione Y (°, opposta tra i due lati) |
| `angoloX` | number | 15 | Rotazione X (°, opposta tra i due lati) |
| `distanza` | number | 220 | Spostamento laterale di ogni lato (px) |
| `profondita` | number | 120 | Differenza in Z (px): un lato si avvicina, l'altro si allontana |
| `easing` | easing | "power2.inOut" | Easing dell'apertura |
| `larghezzaBanner` | number | 420 | Larghezza banner (px) |
| `altezzaBanner` | number | 760 | Altezza banner (px) |
| `raggio` | number | 36 | Raggio degli angoli (px) |
| `coloreA` | color | "#ff8a3d" | Colore banner A |
| `coloreB` | color | "#4b6bff" | Colore banner B |
| `coloreFondo` | color | "#1a1230" | Colore di fondo dei banner (sfumatura) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 70 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Prospettiva CSS sul quadro al posto della camera 35 mm (1050 px su 36 mm di larghezza del sensore, ipotesi).
- Valori del tutorial: rotazione di gruppo ±15°, Y ±30° per i banner, X ±15°. Distanza laterale (220 px), differenza in Z (120 px), dimensioni e colori dei banner sono stimati.
- Un solo banner per lato: il tutorial ruota più livelli per gruppo (tre per lato) e regola ogni livello a mano; si replica duplicando il banner con gli stessi keyframe.
- Non modellati: null di controllo, rotazioni residue su Z, wire_rotation 27,5 (citata per le spade, non riferita a un banner).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `livelli-ruotati-opposti`, `livelli-ruotati-opposti--delicato`, `livelli-ruotati-opposti--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/livelli-ruotati-opposti/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/livelli-ruotati-opposti/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/livelli-ruotati-opposti/previews/default/confronto.json)
- [confronto delicato](../library/techniques/livelli-ruotati-opposti/previews/delicato/confronto.json)
- [confronto forte](../library/techniques/livelli-ruotati-opposti/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/livelli-ruotati-opposti/previews/default/foglio.jpg) · [delicato](../library/techniques/livelli-ruotati-opposti/previews/delicato/foglio.jpg) · [forte](../library/techniques/livelli-ruotati-opposti/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

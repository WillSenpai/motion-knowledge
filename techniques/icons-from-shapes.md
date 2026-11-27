---
id: motion-033
slug: icons-from-shapes
name: Icons From Shapes
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «icons-from-shapes»)"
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
keywords: ["icone","costruite","con","forme","semplici","icons","from","shapes"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Icons From Shapes

## Ricerca · icone costruite con forme semplici icons from shapes

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-033`, categoria ui. Icone UI costruite con forme semplici: play (triangolo con angoli arrotondati), pausa (due rettangoli), frecce (tratti con estremità rotonde, la versione opposta è lo specchio), più e spunta. Entrano con una scala e una rotazione di 90 gradi che si raddrizza.

## 2. Obiettivo visivo
Icone (play, pausa, frecce, più, badge, glifi, penna, bacchetta, spunta con gradiente radiale) nascono da triangoli, rettangoli arrotondati, tratti rotondi e maschere, con duplicati ruotati o specchiati per le versioni opposte e distanze simmetriche.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Icona invisibile, scala 0,4, ruotata di rotazioneIngresso.
- Fine: Icona piena, scala 1, rotazione 0.

## 5. Riferimenti e provenienza
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=20s (0:20–5:14)
- Steal that Interactive UI Animation! (bart-vfx) — https://www.youtube.com/watch?v=PInsfrmov2s&t=43s (0:43–1:47)
- These Minimalistic Animations Take Over Instagram! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=WD1fG3W21Ps&t=169s (2:49–3:52)
- The actual breakdown of Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cXbcQuS2frM&t=987s (16:27–16:48)
- I made After Effects AD and showed you how (Full Tutorial) (bart-vfx) — https://www.youtube.com/watch?v=hG32mk5VVp4&t=421s (7:01–7:48)
- Master UI Animations in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=ybI9bjMJgqE&t=140s (2:20–4:14)

In After Effects (dalla fonte):
- Rounded rectangle per la barra, colore scuro; star tool per un triangolo con round corners e rotazione di 90 gradi
- Duplicare il layer e flip orizzontale per il successivo
- Shuffle: tratti con pen tool, stroke con line cap, e freccia con star tool; secondo layer con flip verticale; mask inversa per ritagliare
- Play: ellisse bianca con shift; pausa: due rettangoli duplicati; loop: tratto aperto con Bezier path e freccia
- Con lo strumento penna, creare una linea tenendo Shift per una linea dritta.
- Impostare Line Cap su Round e regolare la dimensione.
- Ctrl+D sul livello shape, spostare l'anchor point al centro e impostare la rotazione a 90 gradi.
- Star tool con numero di punte regolabile con la rotella
- Fill attivo, stroke disattivato, colore blu
- Pen tool per il segno di spunta, poi Fill con Stroke e Line Cap e Line Join impostati su Round

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `icona` (svg, dentro `frame`)
- `pieno` (path, dentro `icona`)
- `linea` (path, dentro `icona`)

## 7. Principio di animazione
Icone (play, pausa, frecce, più, badge, glifi, penna, bacchetta, spunta con gradiente radiale) nascono da triangoli, rettangoli arrotondati, tratti rotondi e maschere, con duplicati ruotati o specchiati per le versioni opposte e distanze simmetriche.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `icona.scale`: t=`0` → `0.4`; t=`1` → `1` (`easing`)
- `icona.rotate`: t=`0` → `rotazioneIngresso`; t=`1` → `0` (`expo.out`)
- `icona.opacity`: t=`0` → `0`; t=`0.25` → `1` (`power2.out`)
- `pieno.opacity`: t=`0` → `icona` (per opzione); t=`1` → `icona` (per opzione)
- `linea.opacity`: t=`0` → `icona` (per opzione); t=`1` → `icona` (per opzione)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, back.out(1.5)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `icona` | enum | "play" | Icona |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing di ingresso |
| `rotazioneIngresso` | number | -90 | Rotazione iniziale (gradi, si raddrizza a 0) |
| `strokeWidth` | number | 17 | Spessore del tratto e arrotondamento degli angoli (unità del viewBox) |
| `size` | number | 420 | Dimensione dell'icona (px) |
| `color` | color | "#f4efe6" | Colore dell'icona |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Le icone sono costruite con forme semplici come nei tutorial (triangolo arrotondato, rettangoli, tratti con Line Cap rotondo). Il play è un triangolo con Line Join rotondo: lo spessore del tratto fa da Round Corners (valore di Bart: raggio 5, qui stimato in unità del viewBox).
- La versione opposta (freccia sinistra) è la forma speculare, come il duplicato con flip di After Effects. Non c'è trim, quindi la pausa e la freccia possono avere più sotto-tracciati.
- Valori di Bart: rotazione 90 (-90 per il ritorno), Line Cap Round, stroke 8 e 17-19, Round Corners 5, offset 180. Le coordinate delle icone, la dimensione (420 px) e la durata sono stime.
- Non modellati: il gradiente radiale della spunta, la maschera inversa dello shuffle, la penna e la bacchetta (glifi complessi).
- Le due path (pieno e linea) restano sempre nel documento: quella non usata ha opacità 0.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `icons-from-shapes`, `icons-from-shapes--freccia-sinistra`, `icons-from-shapes--pausa`, `icons-from-shapes--spunta-azzurra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/icons-from-shapes/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/icons-from-shapes/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/icons-from-shapes/previews/default/confronto.json)
- [confronto freccia-sinistra](../library/techniques/icons-from-shapes/previews/freccia-sinistra/confronto.json)
- [confronto pausa](../library/techniques/icons-from-shapes/previews/pausa/confronto.json)
- [confronto spunta-azzurra](../library/techniques/icons-from-shapes/previews/spunta-azzurra/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 4 (20/11/2026): fogli dei 6 default e dell'uscita guardati, identici nei due motori; l'uscita finisce vuota per costruzione) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/icons-from-shapes/previews/default/foglio.jpg) · [freccia-sinistra](../library/techniques/icons-from-shapes/previews/freccia-sinistra/foglio.jpg) · [pausa](../library/techniques/icons-from-shapes/previews/pausa/foglio.jpg) · [spunta-azzurra](../library/techniques/icons-from-shapes/previews/spunta-azzurra/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

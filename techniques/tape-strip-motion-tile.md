---
id: motion-209
slug: tape-strip-motion-tile
name: Nastro adesivo con Motion Tile
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «tape-strip-motion-tile»)"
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
keywords: ["nastro","adesivo","con","motion","tile","tape","strip"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Nastro adesivo con Motion Tile

## Ricerca · nastro adesivo con motion tile tape strip

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-209`, categoria effetto. Una linea bianca con estremità tonde, ripetuta in orizzontale come Motion Tile in una striscia lunga e stretta (10000 × 150 nel tutorial, qui 1500 × 150 ritagliata), diventa un nastro adesivo. Due file di segmenti sfalsati di mezzo passo e una fila di testo («SHIFT») scorrono insieme di un tratto.

## 2. Obiettivo visivo
Una linea bianca con estremità tonde, ripetuta con Motion Tile in una comp lunga e stretta (10000x150), diventa un nastro adesivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nastro inclinato con tre file di motivi (due di segmenti bianchi sfalsati, una di testo), gruppo non ancora scorso.
- Fine: Le tre file sono scorse di `scorrimento` px verso destra dentro il nastro, ritagliate dai suoi bordi.

## 5. Riferimenti e provenienza
- Full 3D Viral Editing by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=wPUDhGWc8-w&t=30s (0:30–2:34)

In After Effects (dalla fonte):
- Pen tool: linea bianca corta, Stroke, Line Cap Round
- Nuova comp 10000x150, pre-comp 'tape'
- Ctrl+K sulla comp per ridurre la larghezza
- Motion Tile sul layer: Output Width aumentato per riempire la pre-comp
- Duplicare e sfalsare la linea
- Testo 'shift' ridotto e colorato, pre-comp 'text' con Ctrl+K e Motion Tile
- Extract con white point abbassato per eliminare il bianco

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `nastro` (mask, dentro `frame`)
- `scorrimento` (group, dentro `nastro`)
- `filaAlta` (repeater, dentro `scorrimento`)
- `filaBassa` (repeater, dentro `scorrimento`)
- `scritte` (repeater, dentro `scorrimento`)

## 7. Principio di animazione
Una linea bianca con estremità tonde, ripetuta con Motion Tile in una comp lunga e stretta (10000x150), diventa un nastro adesivo.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `nastro.rotate`: t=`0` → `angolo`; t=`1` → `angolo`
- `scorrimento.translate`: t=`0` → [`0`, `0`]; t=`1` → [`scorrimento`, `0`] (`easing`)
- `filaAlta.translate`: t=`0` → [`xSegmenti`, `-52`]; t=`1` → [`xSegmenti`, `-52`]
- `filaBassa.translate`: t=`0` → [`xSegmenti2`, `52`]; t=`1` → [`xSegmenti2`, `52`]
- `scritte.translate`: t=`0` → [`xTesto`, `0`]; t=`1` → [`xTesto`, `0`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHIFT" | Testo del nastro |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `larghezzaNastro` | number | 1500 | Larghezza del nastro (px; 10000 nel tutorial) |
| `altezzaNastro` | number | 150 | Altezza del nastro (px; 150 nel tutorial) |
| `angolo` | number | -12 | Inclinazione del nastro (°) |
| `passoSegmenti` | number | 120 | Passo dei segmenti (Motion Tile: tile width in px) |
| `copieSegmenti` | integer | 22 | Segmenti per fila (devono coprire larghezza + scorrimento) |
| `xSegmenti` | number | -1260 | X del primo segmento della fila alta (px; −(copie − 1) × passo / 2) |
| `xSegmenti2` | number | -1200 | X del primo segmento della fila bassa (px; sfalsato di mezzo passo) |
| `lunghezzaSegmento` | number | 90 | Lunghezza del segmento bianco (px) |
| `spessoreSegmento` | number | 14 | Spessore del segmento (px; estremità tonde) |
| `passoTesto` | number | 300 | Passo del testo (px) |
| `copieTesto` | integer | 9 | Copie del testo |
| `xTesto` | number | -1200 | X della prima copia del testo (px; −(copie − 1) × passo / 2) |
| `scorrimento` | number | 360 | Scorrimento (px verso destra; negativo = verso sinistra) |
| `easing` | easing | "power2.inOut" | Easing dello scorrimento |
| `coloreNastro` | color | "#e63946" | Colore del nastro |
| `coloreSegmento` | color | "#ffffff" | Colore dei segmenti |
| `color` | color | "#111111" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 64 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Motion Tile = repeater con copie adiacenti (passo = larghezza della copia) e scorrimento con una traccia translate in px. Il Motion Tile di AE è infinito: qui il tratto è di durata fissa e le copie coprono larghezza + scorrimento (limite dichiarato: scorrimenti > 360 px richiedono più copie e xSegmenti/xTesto più a sinistra).
- Il nastro è lungo 1500 px (non 10000 del tutorial, per non generare migliaia di copie) e viene ritagliato dal suo riquadro; l'inclinazione (−12°) è stimata (nel tutorial la comp di 10000 × 150 viene poi usata come livello 3D).
- Il bianco dei segmenti sta su un fondo colorato (rosso, stima); l'Extract con white point abbassato che toglie il bianco dal testo non è modellato. Le due file di segmenti sfalsate (duplicato «sfalsato» del tutorial) e il testo «shift» ridotto e colorato sono stimati nella posizione e nelle dimensioni.
- xSegmenti, xSegmenti2 e xTesto non si ricalcolano da soli se si cambiano `copie` o `passo` (−(copie − 1) × passo / 2; la fila bassa è sfalsata di mezzo passo).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tape-strip-motion-tile`, `tape-strip-motion-tile--nastro-alto-verde`, `tape-strip-motion-tile--orizzontale-sinistra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tape-strip-motion-tile/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tape-strip-motion-tile/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/tape-strip-motion-tile/previews/default/confronto.json)
- [confronto nastro-alto-verde](../library/techniques/tape-strip-motion-tile/previews/nastro-alto-verde/confronto.json)
- [confronto orizzontale-sinistra](../library/techniques/tape-strip-motion-tile/previews/orizzontale-sinistra/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/tape-strip-motion-tile/previews/default/foglio.jpg) · [nastro-alto-verde](../library/techniques/tape-strip-motion-tile/previews/nastro-alto-verde/foglio.jpg) · [orizzontale-sinistra](../library/techniques/tape-strip-motion-tile/previews/orizzontale-sinistra/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

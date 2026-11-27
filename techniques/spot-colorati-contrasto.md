---
id: motion-218
slug: spot-colorati-contrasto
name: Spot colorati e testo che ignora le luci
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «spot-colorati-contrasto»)"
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
keywords: ["spot","colorati","livelli","che","ignorano","luci","contrasto"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Spot colorati e testo che ignora le luci

## Ricerca · spot colorati livelli che ignorano luci contrasto

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-218`, categoria 3d. Due luci spot di colore diverso illuminano l'immagine da posizioni separate (una in alto, una in basso) per un contrasto cromatico futuristico. Il testo ha «Accepts Lights» disattivato: resta sopra le luci e mantiene il suo colore. Approssimazione 2D: ogni spot è un gradiente radiale con fusione (screen, overlay o soft-light) e opacità animata.

## 2. Obiettivo visivo
Due spot di colore diverso (blu sopra, altro sotto) illuminano l'immagine da posizioni separate per un contrasto cromatico futuristico; Accepts Lights disattivato su un livello lo mantiene visibile e colorabile.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Immagine scura (opacità abbassata), spot spenti, testo visibile.
- Fine: Spot alto e basso accesi di colori diversi, immagine colorata dall'alto e dal basso; il testo resta del suo colore.

## 5. Riferimenti e provenienza
- I just spilled 3D Sauce (bart-vfx) — https://www.youtube.com/watch?v=dnNc-1Pn2xw&t=199s (3:19–3:40)
- Minimalistic Animation: Less, but Better (bart-vfx) — https://www.youtube.com/watch?v=ebimcRpbSQg&t=30s (0:30–3:25)

In After Effects (dalla fonte):
- Properties > Material Options: Accepts Lights disattivato (detto 'accept slides')
- Sfondo con opacità abbassata con T, colore aggiunto
- Colore della luce cambiato in blu
- Comp 1920x1080, immagine su camera con null e cam control
- Layer > New > Light > Spot, colore blu come primo tentativo
- Luce posizionata in alto sull'immagine
- Luce duplicata e spostata più in basso, colore viola poi rosso
- Luce superiore provata in verde, poi arancione, scelto come colore finale
- Testo: Accepts Lights disattivato, così non viene colpito dalle luci

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondo` (image, dentro `scena`)
- `spotAlto` (shape, dentro `scena`)
- `spotBasso` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
Due spot di colore diverso (blu sopra, altro sotto) illuminano l'immagine da posizioni separate per un contrasto cromatico futuristico; Accepts Lights disattivato su un livello lo mantiene visibile e colorabile.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `sfondo.opacity`: t=`0` → `opacitaSfondo`; t=`1` → `opacitaSfondo`
- `spotAlto.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `spotBasso.opacity`: t=`0` → `0`; t=`0.3` → `0`; t=`1` → `intensita` (`easing`)
- `spotAlto.translate`: t=`0` → [`0`, `-120`]; t=`1` → [`0`, `0`] (`easing`)
- `spotBasso.translate`: t=`0` → [`0`, `120`]; t=`1` → [`0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FUTURE" | Testo |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `immagine` | string | "" | Immagine di sfondo: file o URL (vuoto = gradiente scuro) |
| `coloreSpotAlto` | color | "#ff7a1a" | Colore dello spot alto (Bart: blu, verde, poi arancione scelto) |
| `coloreSpotBasso` | color | "#7a3cff" | Colore dello spot basso (viola, poi rosso) |
| `modalita` | enum | "screen" | Fusione delle luci |
| `intensita` | number | 0.9 | Intensità degli spot (0-1) |
| `opacitaSfondo` | number | 0.55 | Opacità dell'immagine (abbassata con T) |
| `raggio` | number | 48 | Raggio degli spot (% della larghezza del riquadro) |
| `easing` | easing | "expo.out" | Easing di accensione delle luci |

## 13. Limitazioni tecniche
- Approssimazione 2D: gli spot 3D di After Effects (posizione, cono, penombra) diventano due gradienti radiali ellittici (alto e basso) in fusione screen / overlay / soft-light. Nessuna ombra né falloff fisico.
- «Accepts Lights» disattivato = il testo sta sopra le luci (zIndex 2, fuori dalla fusione): non viene colorato.
- Colori provati da Bart (blu, viola, rosso, verde, arancione): sono parametri; i default (alto arancione, basso viola) sono stimati perché il tutorial non fissa una coppia unica.
- Stimati: durata 30 fotogrammi, raggio 48%, intensità 0,9, opacità dello sfondo 0,55 (Bart abbassa l'opacità con T senza dire il valore), accensione in expo.out con spot basso in ritardo (30%).
- Il tutorial usa un'immagine su camera con null e cam control (comp 1920x1080): qui il fondo è fisso; senza immagine mostra un gradiente scuro.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `spot-colorati-contrasto`, `spot-colorati-contrasto--blu-rosso`, `spot-colorati-contrasto--verde-overlay`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/spot-colorati-contrasto/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/spot-colorati-contrasto/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu-rosso](../library/techniques/spot-colorati-contrasto/previews/blu-rosso/confronto.json)
- [confronto default](../library/techniques/spot-colorati-contrasto/previews/default/confronto.json)
- [confronto verde-overlay](../library/techniques/spot-colorati-contrasto/previews/verde-overlay/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9885 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu-rosso](../library/techniques/spot-colorati-contrasto/previews/blu-rosso/foglio.jpg) · [default](../library/techniques/spot-colorati-contrasto/previews/default/foglio.jpg) · [verde-overlay](../library/techniques/spot-colorati-contrasto/previews/verde-overlay/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

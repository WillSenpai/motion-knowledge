---
id: motion-094
slug: frame-clip-track-matte
name: Frame Clip Track Matte
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «frame-clip-track-matte»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - contenuto-track-matte-frame
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["cornice","come","finestra","ritaglio","frame","clip","track","matte"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Frame Clip Track Matte

## Ricerca · cornice come finestra ritaglio frame clip track matte

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-094`, categoria effetto. Una cornice funge da finestra di ritaglio (track matte): una foto (placeholder: l'immagine si adatta al riquadro in modalità Cover), un testo e un'icona appaiono solo al suo interno e scorrono come dietro la finestra. Alla fine l'opacità della cornice va a 0 e con lei sfuma tutto il contenuto, come un matte con opacità 0. Variante con foto «polaroid» di contenuto-track-matte-frame.

## 2. Obiettivo visivo
Una cornice funge da matte: foto, testi e icone appaiono solo al suo interno e scorrono come dietro una finestra; precomposta può essere un placeholder dove una foto, con matte in modalità Cover, si adatta al riquadro. Poi il contenuto sfuma in uscita.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Finestra vuota: foto, titolo e icona sono ancora fuori dal riquadro (tagliati dalla cornice).
- Fine: Con opacità finale 0 la cornice e il suo contenuto sono sfumati; con un valore maggiore restano visibili.

## 5. Riferimenti e provenienza
- Your animations don't feel smooth? Watch This. (bart-vfx) — https://www.youtube.com/watch?v=DZ8wARtYT1A&t=149s (2:29–2:50)
- Turn Anything Into Eye-Catching Asset (bart-vfx) — https://www.youtube.com/watch?v=OpCXGcGm9Ww&t=136s (2:16–2:41)
- The actual breakdown of Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cXbcQuS2frM&t=804s (13:24–13:44)
- Create this animation once and use it forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=yhouCS4nWUs&t=565s (9:25–9:46)

In After Effects (dalla fonte):
- Impostare il track matte di foto e testi su frame
- Riattivare la visibilità dei livelli
- Keyframe di Position e movimento in Y
- selezionare i layer, clic destro > Pre-compose, nome 'frame'
- inserire il layer (es. una foto polaroid), Track Matte impostato su Cover
- Selezionare icone, testi e freccia
- Impostare il track matte come mode del livello
- Collegare il matte al frame per ereditarne il movimento
- Riaccendere la visibilità dei livelli
- Attivare il motion blur sui layer

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sagoma` (shape, dentro `frame`)
- `fondo` (shape, dentro `sagoma`)
- `foto` (image, dentro `sagoma`)
- `titolo` (text, dentro `sagoma`)
- `icona` (shape, dentro `sagoma`)

## 7. Principio di animazione
Una cornice funge da matte: foto, testi e icone appaiono solo al suo interno e scorrono come dietro una finestra; precomposta può essere un placeholder dove una foto, con matte in modalità Cover, si adatta al riquadro. Poi il contenuto sfuma in uscita.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `foto.translate`: t=`0` → `distanza`; t=`0.55` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `titolo.translate`: t=`0` → `distanza`; t=`0.12` → `distanza`; t=`0.62` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `icona.translate`: t=`0` → `distanza`; t=`0.2` → `distanza`; t=`0.7` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `sagoma.opacity`: t=`0` → `1`; t=`0.8` → `1`; t=`1` → `opacitaFinale` (`power3.in`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "POLAROID" | Testo |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `direzione` | enum | "up" | Da dove entra il contenuto (up = sale dal basso) |
| `distanza` | number | 900 | Distanza di partenza del contenuto (px) |
| `easing` | easing | "expo.out" | Easing |
| `larghezza` | number | 760 | Larghezza della finestra (px) |
| `altezza` | number | 1000 | Altezza della finestra (px) |
| `raggio` | number | 28 | Angoli arrotondati (px) |
| `opacitaFinale` | number | 0 | Opacità finale della cornice (0 = contenuto sfumato) |
| `coloreFondo` | color | "#f4efe6" | Colore della cornice (fondo della polaroid) |
| `coloreIcona` | color | "#e4572e" | Colore dell'icona |
| `immagine` | string | "" | Foto (URL o file; vuoto = gradiente) |
| `color` | color | "#1c1a22" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 84 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il matte è la sagoma (overflow hidden, angoli arrotondati): contenuto fuori dal rettangolo non si vede. È un matte alfa rettangolare o arrotondato; una sagoma libera non è disponibile. Il matte Luma e quello invertito non sono modellati.
- In After Effects la foto è un placeholder in una precomposizione «frame» con matte in modalità Cover: qui l'immagine ha background-size cover nel suo riquadro (foto 66% dell'altezza), con gradiente di ripiego senza immagine.
- L'opacità finale (default 0, valore di Bart) è sull'intera sagoma: contenuto e fondo sfumano insieme, come un matte la cui opacità va a 0. Con opacitaFinale > 0 la scena resta visibile.
- Motion blur sui layer e collegamento del matte (parent) al movimento del frame non modellati: qui il matte è fermo e scorre il contenuto. Dimensioni, distanza, durata e colori stimati.
- fondo ha zIndex -1 dentro la sagoma: un elemento position:absolute coprirebbe foto e testo.
- Direzione: come nelle altre spec, up = il contenuto sale dal basso (parte da +distanza).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `frame-clip-track-matte`, `frame-clip-track-matte--dall-alto-quadrata`, `frame-clip-track-matte--resta-visibile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/frame-clip-track-matte/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/frame-clip-track-matte/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[contenuto-track-matte-frame]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dall-alto-quadrata](../library/techniques/frame-clip-track-matte/previews/dall-alto-quadrata/confronto.json)
- [confronto default](../library/techniques/frame-clip-track-matte/previews/default/confronto.json)
- [confronto resta-visibile](../library/techniques/frame-clip-track-matte/previews/resta-visibile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9980 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dall-alto-quadrata](../library/techniques/frame-clip-track-matte/previews/dall-alto-quadrata/foglio.jpg) · [default](../library/techniques/frame-clip-track-matte/previews/default/foglio.jpg) · [resta-visibile](../library/techniques/frame-clip-track-matte/previews/resta-visibile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

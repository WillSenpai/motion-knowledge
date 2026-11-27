---
id: motion-210
slug: scrolling-text-banner
name: Banner di testo scorrevole
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «scrolling-text-banner»)"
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
keywords: ["banner","testo","scorrevole","scrolling","text"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Banner di testo scorrevole

## Ricerca · banner testo scorrevole scrolling text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-210`, categoria ui. Un rettangolo con contorno bianco e riempimento al 10% contiene un testo in maiuscolo nero ripetuto come Motion Tile (copie adiacenti); il testo scorre in orizzontale di un breve tratto, da sinistra verso destra, con un movimento sottile.

## 2. Obiettivo visivo
Il testo ripetuto con Motion Tile scorre in orizzontale dentro un rettangolo con fill al 10%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Banner con contorno bianco, riempimento al 10% e testo nero ripetuto, nella posizione di partenza.
- Fine: Il testo è scorso di `scorrimento` px verso destra, ritagliato dal banner.

## 5. Riferimenti e provenienza
- Steal my Viral 3D Editing Tricks (bart-vfx) — https://www.youtube.com/watch?v=yh-qxpzAE7s&t=57s (0:57–2:11)

In After Effects (dalla fonte):
- Rettangolo con stroke solid bianco e fill attivo; ridurre lo spessore dello stroke
- Fill del rettangolo a 10% di opacita
- Testo Montserrat in nero con caps attivi; pre-comporre come text
- Ctrl+K sulla comp del testo per ridurre larghezza e altezza
- Effetto Motion Tile sul layer, aumentare Output Width
- Keyframe di posizione: partenza a sinistra, poi spostamento verso destra per un movimento sottile

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `banner` (mask, dentro `frame`)
- `riempimento` (shape, dentro `banner`)
- `scorrimento` (group, dentro `banner`)
- `testi` (repeater, dentro `scorrimento`)

## 7. Principio di animazione
Il testo ripetuto con Motion Tile scorre in orizzontale dentro un rettangolo con fill al 10%.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `riempimento.opacity`: t=`0` → `opacitaRiempimento`; t=`1` → `opacitaRiempimento`
- `testi.translate`: t=`0` → [`xIniziale`, `0`]; t=`1` → [`xIniziale`, `0`]
- `scorrimento.translate`: t=`0` → [`0`, `0`]; t=`1` → [`scorrimento`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SCROLLING TEXT •" | Testo ripetuto (maiuscolo) |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `larghezzaBanner` | number | 960 | Larghezza del banner (px) |
| `altezzaBanner` | number | 140 | Altezza del banner (px) |
| `raggio` | number | 24 | Raggio degli angoli (px) |
| `spessoreContorno` | number | 3 | Spessore del contorno (px) |
| `opacitaRiempimento` | number | 0.1 | Opacità del riempimento (10% nel tutorial) |
| `larghezzaCopia` | number | 640 | Larghezza di ogni copia del testo (px; Motion Tile: tile width) |
| `copie` | integer | 4 | Copie del testo (devono coprire banner + scorrimento) |
| `xIniziale` | number | -960 | X della prima copia dal centro (px; −(copie − 1) × larghezzaCopia / 2 per centrare) |
| `scorrimento` | number | 120 | Scorrimento (px verso destra; negativo = verso sinistra; movimento sottile) |
| `easing` | easing | "power2.inOut" | Easing dello scorrimento |
| `coloreContorno` | color | "#ffffff" | Colore del contorno e del riempimento |
| `color` | color | "#000000" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font (Montserrat nel tutorial: è un font web, non incluso) |
| `fontSize` | number | 64 | Dimensione (px) |
| `background` | color | "#6b7bff" | Sfondo |

## 13. Limitazioni tecniche
- Motion Tile = repeater con copie adiacenti (passo = larghezzaCopia) e traccia translate in px. L'originale scorre all'infinito: qui il tratto è di durata fissa e le copie coprono banner + scorrimento (limite dichiarato).
- Il riempimento al 10% è un elemento dietro al testo (zIndex −1) con opacità propria; il contorno è il bordo del banner. Il «riempimento shape 2 al 100%» del tutorial non è modellato.
- Il tutorial usa Montserrat in nero con maiuscole attive: qui Arial Black (font di sistema) con `textTransform: uppercase`. Montserrat andrebbe caricato in entrambi i motori. Dimensioni (960 × 140), raggio (24 px), testo e sfondo (blu) sono stimati.
- `xIniziale` non si ricalcola da solo se si cambiano `copie` o `larghezzaCopia` (−(copie − 1) × larghezzaCopia / 2 per centrare). La copia deve essere più larga del testo (circa 600 px per «SCROLLING TEXT •» a 64 px), altrimenti i testi si sovrappongono. Scorrimenti più ampi di (copie × larghezzaCopia − larghezzaBanner) / 2 lasciano vuoti i bordi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `scrolling-text-banner`, `scrolling-text-banner--alto-pillola`, `scrolling-text-banner--sinistra-giallo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/scrolling-text-banner/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/scrolling-text-banner/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto alto-pillola](../library/techniques/scrolling-text-banner/previews/alto-pillola/confronto.json)
- [confronto default](../library/techniques/scrolling-text-banner/previews/default/confronto.json)
- [confronto sinistra-giallo](../library/techniques/scrolling-text-banner/previews/sinistra-giallo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [alto-pillola](../library/techniques/scrolling-text-banner/previews/alto-pillola/foglio.jpg) · [default](../library/techniques/scrolling-text-banner/previews/default/foglio.jpg) · [sinistra-giallo](../library/techniques/scrolling-text-banner/previews/sinistra-giallo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

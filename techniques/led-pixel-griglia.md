---
id: motion-141
slug: led-pixel-griglia
name: Schermo LED a pixel
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «led-pixel-griglia»)"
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
keywords: ["schermo","led","pixel","griglia"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Schermo LED a pixel

## Ricerca · schermo led pixel griglia

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-141`, categoria effetto. Una griglia di punti sovrapposta all'immagine simula uno schermo LED: tre reticoli di punti rossi, verdi e blu, sfasati tra loro (il verde in orizzontale, il blu in verticale), fanno emergere lo split RGB. Il vano nero tra i punti scurisce l'immagine come la matrice di un pannello. Dopo la griglia, un leggero contrasto (Unsharp Mask). Nel tutorial è un adjustment layer con Grid (larghezza 5,4, bordo 3,9, griglia invertita, Overlay) duplicato in tre colori.

## 2. Obiettivo visivo
Una griglia di punti sovrapposta all'immagine, anche in tre griglie sfasate verdi, blu e rosse, simula uno schermo LED con split RGB visibile.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Le tre griglie coincidono: i punti sono bianchi, senza split RGB.
- Fine: Griglia verde spostata in orizzontale e blu in verticale dallo sfasamento: ogni punto si scompone in rosso, verde e blu.

## 5. Riferimenti e provenienza
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=175s (2:55–5:46)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=480s (8:00–8:25)

In After Effects (dalla fonte):
- Adjustment layer Effects 1 con effetto Grid: size from Width Slider, larghezza 5.4, border 3.9, griglia invertita, modalità Overlay
- Prima griglia con verde sopra: rosso e blu a zero
- Duplicare la griglia, colore blu (blu a 255, verde a zero): è la griglia 2
- Terza griglia rossa; anchor X della griglia verde a 961, anchor Y della griglia 2 (blu) a 539 per far emergere il rosso
- Curves: un po' di blu nelle alte luci
- Unsharp Mask: amount 25, radius circa 50 per più contrasto
- Nuovo adjustment layer chiamato LED
- Applica il preset LED salvato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scenaFondo` (shape, dentro `scena`)
- `scenaAlto` (text, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `scenaBasso` (text, dentro `scena`)
- `vano` (shape, dentro `frame`)
- `grigliaRossa` (shape, dentro `frame`)
- `grigliaVerde` (shape, dentro `frame`)
- `grigliaBlu` (shape, dentro `frame`)

## 7. Principio di animazione
Una griglia di punti sovrapposta all'immagine, anche in tre griglie sfasate verdi, blu e rosse, simula uno schermo LED con split RGB visibile.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `grigliaVerde.translate`: t=`0` → [`0`, `0`]; t=`1` → [`sfasamento`, `0`] (`easing`)
- `grigliaBlu.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `sfasamento`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LED" | Testo della scena |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dello sfasamento RGB |
| `passo` | number | 12 | Passo della griglia (px) |
| `raggio` | number | 3.2 | Raggio dei punti (px) |
| `sfasamento` | number | 3 | Sfasamento RGB (px; 0 = griglie sovrapposte) |
| `modo` | enum | "overlay" | Modalità di fusione delle griglie |
| `buio` | number | 0.8 | Opacità del vano nero tra i punti |
| `contrasto` | number | 1.15 | Contrasto della scena (Unsharp Mask) |
| `coloreRosso` | color | "#ff0000" | Colore griglia 1 |
| `coloreVerde` | color | "#00ff00" | Colore griglia 2 |
| `coloreBlu` | color | "#0000ff" | Colore griglia 3 |
| `coloreChiaro` | color | "#f2c9a0" | Scena: colore chiaro |
| `coloreScuro` | color | "#1d2a55" | Scena: colore scuro |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: Grid larghezza 5,4, bordo 3,9, anchor X della griglia verde 961 e anchor Y della blu 539 (1 px di sfasamento su un campo da 960x540). Il passo di 12 px, il raggio dei punti di 3,2 px e lo sfasamento di 3 px sono stimati per un quadro 1080x1920, dove la griglia di After Effects sarebbe quasi invisibile.
- Il reticolo è un radial-gradient ripetuto con background-size, non una vera Grid: il bordo 3,9 e la griglia invertita sono resi come punti pieni con alone di 1,5 px.
- Le tre griglie sono sovrapposte con mix-blend-mode (Overlay come nel tutorial; screen o soft-light danno punti più accesi). Non c'è un gruppo contenitore: un gruppo isolerebbe il blend dalla scena.
- Il vano nero (multiply) approssima l'effetto «griglia invertita» che scurisce lo spazio tra i pixel.
- Unsharp Mask (amount 25, radius 50) approssimato da un contrasto CSS sulla scena. Curves con blu nelle alte luci non modellato.
- Il preset salvato «LED» e il livello di regolazione non esistono: la spec va messa sopra il contenuto in una ricetta.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `led-pixel-griglia`, `led-pixel-griglia--fitto`, `led-pixel-griglia--schermo-grande`, `led-pixel-griglia--senza-split`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/led-pixel-griglia/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/led-pixel-griglia/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/led-pixel-griglia/previews/default/confronto.json)
- [confronto fitto](../library/techniques/led-pixel-griglia/previews/fitto/confronto.json)
- [confronto schermo-grande](../library/techniques/led-pixel-griglia/previews/schermo-grande/confronto.json)
- [confronto senza-split](../library/techniques/led-pixel-griglia/previews/senza-split/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio guardato (22/11): motori coerenti, effetto LED appena visibile a questa scala) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/led-pixel-griglia/previews/default/foglio.jpg) · [fitto](../library/techniques/led-pixel-griglia/previews/fitto/foglio.jpg) · [schermo-grande](../library/techniques/led-pixel-griglia/previews/schermo-grande/foglio.jpg) · [senza-split](../library/techniques/led-pixel-griglia/previews/senza-split/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

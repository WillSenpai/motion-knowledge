---
id: knowledge-colore-interpolazione-percettiva-oklch
slug: colore-interpolazione-percettiva-oklch
name: "Colore in movimento: palette sobria e interpolazione percettiva (OKLCH)"
category: knowledge
type: knowledge
keywords: ["colore","palette","oklch","oklab","interpolazione","transizione di colore","gradiente","sfumatura","banding","neutri","accento","grigio fangoso"]
related: ["sfondo-mesh-grana-profondita", "clean-composition-layout", "colore-render-etichette-bt709"]
source: "iart-ai/motion-design-skills, skill color-motion (MIT), letta il 02/12/2026; adattata a HyperFrames/GSAP/GLSL"
updated: 2026-12-02
---
# Colore in movimento: palette sobria e interpolazione percettiva (OKLCH)

## Ricerca · transizione di colore senza grigio a metà, palette con un colore principale e un accento, gradienti senza banding

## Regola
- **Palette sobria:** 1 colore principale + 1 accento + 2-3 neutri. Profondità e contrasto vengono da luminosità e croma, non da altre tinte. I neutri leggermente tinti verso il principale (croma minima) legano il fotogramma; il grigio puro accanto a elementi colorati sembra staccato.
- **Accento su fondo scuro:** croma media e luminosità alta, non saturazione massima (un accento «sparato» vibra e sembra economico).
- **Interpolare in OKLCH o OKLab, mai in sRGB grezzo:** in sRGB il punto a metà di blu→giallo passa per il grigio, rosso→blu per un viola fangoso. Lo spazio percettivo tiene vivo il centro. Tenendo fissi L e C e ruotando H si ottengono tinte di peso visivo uguale.
- **Gradienti «costosi»:** più gradienti radiali sovrapposti, grana al 3-5% contro il banding, deriva lenta (8-20 s): veloce sembra uno screensaver.
- **Ordine di grading:** esposizione e bilanciamento → contrasto → mezzitoni e saturazione → split-tone (ombre fredde, luci calde, leggero) → tinta d'insieme e vignetta.

## Nel sistema (HyperFrames)
- **CSS:** `linear-gradient(in oklch, #2b6cff, #ffb02e)`; `in oklch longer hue` per il giro lungo della ruota dei colori.
- **GSAP:** interpola un oggetto `{l, c, h}` (o `{L, a, b}`) e scrivi `oklch(L C H)` in `onUpdate`, invece di animare direttamente `backgroundColor`, che GSAP interpola in RGB. Per la tinta usa la via più corta sull'angolo H.
- **GLSL:** converti in OKLab con le matrici di Björn Ottosson, mescola, riconverti in RGB lineare. Vale per le transizioni di tavolozza negli shader (es. `tav4` in `lib/glsl.mjs` della challenge, oggi in RGB).
- **Verifica:** fotogrammi all'inizio, a metà e alla fine della transizione: nessun grigio a metà, nessuna fascia (banding).

## Collegamenti
### RELATED_TO
- [[sfondo-mesh-grana-profondita]]
- [[clean-composition-layout]]
- [[colore-render-etichette-bt709]]

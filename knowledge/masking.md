---
id: knowledge-masking
slug: masking
name: Maschere e matte
category: knowledge
type: knowledge
keywords: [maschera, mask, matte, track matte, clipping, ritaglio, overflow, clip-path, alpha matte, luma matte]
updated: 2026-11-19
---
# Maschere e matte

## Ricerca · maschera mask matte track matte clipping ritaglio clip-path · masking matte clipping

## Principio
Una maschera decide quale parte di un livello è visibile. In After Effects: maschere sul livello (forme) o *track matte* (alpha/luma di un altro livello). Nel browser:
| After Effects | Web (Remotion e HyperFrames) | Quando |
|---|---|---|
| Maschera rettangolare ferma | contenitore con `overflow: hidden` | reveal di testo, il contenuto si muove |
| Maschera animata (forma) | `clip-path: inset()/polygon()` animato | wipe, la forma si muove |
| Alpha matte | `mask-image` (anche gradiente) | bordi sfumati |
| Luma matte | `mask-image` con `mask-mode: luminance` o SVG `<mask>` | da verificare per motore |

## Note pratiche
- `overflow: hidden` taglia anche ascendenti e discendenti: dare padding verticale alla maschera.
- In HyperFrames non animare con CSS `transform` gli elementi che GSAP anima: per una «casella» che si allarga è stato usato `clip-path` (preset [[testo-casella-adattiva]]).

## Usata da
- [[masked-text-reveal]]
- [[testo-casella-adattiva]]

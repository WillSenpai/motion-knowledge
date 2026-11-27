---
id: knowledge-finitura-scena-camera-3d
slug: finitura-scena-camera-3d
name: "Finitura di una scena con camera 3D: comparse, luce, particelle, grana"
category: knowledge
type: knowledge
keywords: [finitura, gradient wipe, comparsa senza opacità, particelle, lighten, screen, add, grana dopo il glow, banding, profondità di campo leggera, motion blur, calore, turbulent displace, parent con shift]
fonte: vijay-gupta
updated: 2026-11-27
---
# Finitura di una scena con camera 3D

## Ricerca · rifinire una scena 3D con camera, comparsa del testo con gradient wipe invece dell'opacità, particelle di fuoco in fusione lighten, sfondo in add come color grade, glow curve e grana, aria calda che tremola

## Regola
Dopo i movimenti di camera, Vijay Gupta rifinisce la scena a strati leggeri, ognuno appena percettibile: comparse più organiche dell'opacità, un velo di colore, particelle agganciate ai livelli, un adjustment finale con glow, curve e grana. Ogni passo deve aggiungere atmosfera senza distrarre dal soggetto.

## Valori pratici
- **Comparsa con Gradient Wipe al posto dell'opacità**: transition completion da 100 a 0; il testo (con Bevel and Emboss) emerge per zone di luminosità invece di svanire uniformemente (22:30–23:10). Nel motore: maschera a gradiente che scorre (vedi [[masked-text-reveal]] e [[wipe-color-reveal]]).
- **Aria calda sul drago**: Turbulent Displace con amount e size bassi ed evolution `time*50`; poi Levels per scurire e fondere con lo sfondo (23:00–23:50). Vedi [[distorsione-calore]].
- **Velo di colore**: una copia dello sfondo animato in cima a tutto, non 3D, in fusione Add; i neri troppo pieni prendono colore come una color correction; poi esce in dissolvenza (40:50–41:50).
- **Particelle agganciate**: le particelle di fuoco diventano 3D e si imparentano al livello dei personaggi tenendo premuto Shift, così saltano esattamente sulla sua posizione; una seconda copia ribaltata in orizzontale e sfasata nel tempo evita la ripetizione. Fusione **Lighten** (meno particelle visibili) invece di Screen (di più): «troppe distraggono» (42:00–44:10).
- **Adjustment finale, in quest'ordine**: Glow appena visibile, Curves per il contrasto, poi **Add Grain**; la grana dopo il glow evita il banding dei bagliori (44:10–44:45). Vedi [[grana-rumore-monocromatico]].
- **Profondità di campo** accesa solo alla fine, con l'apertura alzata di poco; **motion blur** su tutti i livelli che si muovono, non su quelli 2D fermi (44:45–45:30).

## Errori comuni
- Comparse tutte in opacità: la scena sembra un montaggio di diapositive.
- Particelle in Screen a piena densità: coprono i volti e distraggono.
- Grana prima del glow, o nessuna grana: bande visibili nei gradienti del bagliore.

## Fonti
- [Understand 3D Camera in After Effects (Vijay Gupta)](https://www.youtube.com/watch?v=r8ogd5AvBko&t=1350s) (22:30–23:50 e 40:50–45:30)

## Collegamenti
- [[viaggio-camera-scene-impilate]]
- [[null-camera-rig]]
- [[distorsione-calore]]
- [[grana-rumore-monocromatico]]
- [[texture-overlay-blend]]

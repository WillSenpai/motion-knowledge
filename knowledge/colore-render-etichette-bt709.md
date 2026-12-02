---
id: knowledge-colore-render-etichette-bt709
slug: colore-render-etichette-bt709
name: "Colore nei render: matrice ed etichette BT.709 negli MP4"
category: knowledge
type: knowledge
keywords: ["colori diversi","colori del video","telefono","browser","lettore","bt709","rec709","bt601","matrice colore","etichetta colore","colori spostati","colori slavati","ffmpeg","ffprobe","mp4","gestione del colore","color management","sequenza di immagini"]
related: ["render-quality-settings", "colore-interpolazione-percettiva-oklch"]
source: "iart-ai/motion-design-skills, skill color-motion (MIT), letta il 02/12/2026; difetto verificato sui render Blender del progetto il 02/12/2026"
updated: 2026-12-02
---
# Colore nei render: matrice ed etichette BT.709 negli MP4

## Ricerca · i colori del video cambiano tra telefono, browser e lettore, rossi spostati, video slavato o troppo contrastato

## Regola
- Un MP4 senza etichetta colore viene interpretato a caso da ogni lettore; i video HD vengono di solito letti come BT.709. Il video deve **dichiarare** matrice, primari, curva e range.
- FFmpeg, convertendo RGB (PNG) in YUV senza indicazioni, usa la matrice **BT.601**. Un file BT.601 letto come BT.709 sposta i colori: nella prova del progetto il rosso 200,40,40 diventava 212,54,36.
- Per video SDR web e social: matrice, primari e curva **BT.709**, range «tv». Non approvare i colori in QuickTime (applica un'altra gamma): controlla in Chrome.

## Nel sistema
- **HyperFrames:** i render escono già etichettati BT.709 (verificato su Elmer, C12, ore-libere).
- **Blender e sequenze di immagini** (`produzione/motion-design-challenge/lib/render.sh`): codifica con
  `-vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv`.
- **MP4 vecchi senza etichetta**, senza ricodificare: dichiara la matrice usata davvero (BT.601 = smpte170m)
  `ffmpeg -i in.mp4 -c copy -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=6:video_full_range_flag=0 -colorspace smpte170m -color_primaries bt709 -color_trc bt709 -color_range tv out.mp4`
  (fatto il 02/12/2026 sui 10 MP4 Blender della challenge).
- **Verifica:** `ffprobe -v error -select_streams v:0 -show_entries stream=color_space,color_primaries,color_transfer,color_range -of csv=p=0 file.mp4` → niente `unknown`. Prova numerica: un riquadro di colore noto, codificato e riletto, deve tornare uguale (±2).

## Collegamenti
### RELATED_TO
- [[render-quality-settings]]
- [[colore-interpolazione-percettiva-oklch]]

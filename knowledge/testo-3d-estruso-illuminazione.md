---
id: knowledge-testo-3d-estruso-illuminazione
slug: testo-3d-estruso-illuminazione
name: "Testo e forme 3D estrusi: profondità, materiali, luce"
category: knowledge
type: knowledge
keywords: [estrusione, extrusion depth, bevel, testo 3d, cromato, chrome, riflessi, environment, ambient occlusion, multisampling, anchor point profondità, grandangolo, riflesso sulla faccia, stella a quattro punte]
fonte: amin-ameri, naughtyyjuan
updated: 2026-11-27
---
# Testo e forme 3D estrusi: profondità, materiali, luce

## Ricerca · testo 3D estruso senza plugin, lettere con spessore, bevel, testo cromato riflettente, illuminazione di oggetti 3D, riflesso che passa solo sulla faccia del testo, scintille a quattro punte

## Regola
Un oggetto 3D convince se si vede il suo spessore e se la luce lo descrive. In After Effects l'estrusione nasce con Advanced 3D / Cinema 4D (Extrusion Depth, bevel) o con Element 3D (plugin); nel nostro motore con piani impilati ([[forma-svg-estrusa-3d]]). In entrambi i casi: rotazione attorno al centro della profondità, un obiettivo grandangolare per esagerare la prospettiva, e la luce che fa leggere i volumi.

## Valori pratici
- **Estrusione**: Extrusion Depth 120 e bevel angolare per lettere da titolo (Amin Ameri, 1:00–1:30). Con Element 3D: due copie di bevel, la seconda con Expand Edges per un bordo sottile; Bevel Back Side per togliere i tagli netti; meno Bevel Segments per un taglio pulito (NaughtyyJuan, 1:00–3:00).
- **Anchor point al centro della profondità** (vista Top, strumento anchor con snapping), altrimenti la lettera ruota attorno alla faccia anteriore e oscilla (Amin, 2:00).
- **Camera grandangolare** (ultra wide o 28 mm) per dare più dimensione alle lettere (Amin 2:00; NaughtyyJuan 3:00).
- **Materiali cromati**: si leggono grazie all'ambiente che riflettono, non alle luci; le luci normali sul cromo rendono poco. Cambiare l'environment cambia tutto il riflesso; non sceglierlo troppo scuro. Texture con UV Repeat 2×2 se la texture è sgranata (NaughtyyJuan, 2:00–4:00).
- **Ombre e occlusione**: Ambient Occlusion (meglio ray-traced) per i volumi interni, ombre attive solo con luci; Multi Sample 4-8 per ombre pulite, Multisampling 32 e Super Sampling 8 per bordi nitidi, ma il costo di render cresce molto, soprattutto con motion blur (NaughtyyJuan, 7:30–8:30).
- **Finitura**: duplicare il testo, Deep Glow sulla copia e curva a S (NaughtyyJuan, 8:30–9:00).
- **Riflesso solo sulla faccia**: una forma bianca che attraversa il testo, sfocata (Fast Box Blur 9) e deformata (Turbulent Displace 20), con track matte su una copia del testo a **estrusione 0**, così brilla la superficie e non i fianchi (Amin, 12:00–14:30). Vedi [[light-sweep-text-cutout]].
- **Stelline a 4 punte**: Polystar con 4 punte, raggio interno 25 ed esterno 65, rotondità interna 116 ed esterna 24, poi Bezier per avvicinare le punte; scala 0 → piena in 5 frame → 0 in 10, influenza 80 sui keyframe centrali (Amin, 14:30–17:00).

## Errori comuni
- Ruotare attorno alla faccia anteriore: la lettera ondeggia invece di girare.
- Cromo con poche luci e un ambiente scuro: il testo diventa una macchia nera.
- Qualità di render al massimo in anteprima: tempi impossibili; si alza solo per l'export.

## Fonti
- [Smooth 3D Text Morph Animation in After Effects (Amin Ameri)](https://www.youtube.com/watch?v=SXInx1rlxJI&t=30s) (0:30–17:30)
- [3D Text Tutorial In After Effects (NaughtyyJuan)](https://www.youtube.com/watch?v=eTThmGkSWXU&t=0s) (0:00–9:00)

## Collegamenti
- [[forma-svg-estrusa-3d]]
- [[lettere-giro-cambio-parola]]
- [[light-sweep-text-cutout]]
- [[element-3d-testo]]

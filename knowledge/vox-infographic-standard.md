---
id: knowledge-vox-infographic-standard
slug: vox-infographic-standard
name: "Standard Infografiche Vox (EffectCraft 3D + HyperFrames)"
category: knowledge
type: knowledge
keywords: [infografica, vox, grafico, barre, griglia, asse y, callout, trim path, phase timeline, cutout network, effectcraft, camera 3d]
related: [bar-chart-repeater, chart-line-growth-mask, callout-punto-linea-etichette, effectcraft-camera-3d, odometer-number-roll]
source: "Analisi eyes di nHh0NRo8G2U (41:18) e 6hF1bbgGk8o (24:57) (10/12/2026)"
updated: 2026-12-10
---
# Standard Infografiche Vox (Zero AI Slop)

## Ricerca · infografica vox grafico barre griglia asse y callout trim path phase timeline cutout network effectcraft camera 3d

## Regola (5 pilastri)
Ogni infografica animata (in EffectCraft con Camera 3D `ec-rig3d.jsx`) deve rispettare questi 5 criteri:
1. **Sistema di coordinate reale:** griglia tecnica sottile (opacità 6–12%), asse Y calibrato con tacche e unità reali, linea di base netta. Vietati rettangoli isolati nel vuoto.
2. **Materia e gerarchia visiva:** nessuna barra a tinta piatta anonima; differenziare dato storico (neutro/trattato) e dato chiave (colore d'accento + `Drop Shadow` / bagliore), con valori leggibili.
3. **Connettori Trim-Path & Callout:** soglie, confronti e collegamenti usano linee animate (`stroke-dashoffset` o `Trim Paths`) e callout punto-linea (`callout-punto-linea-etichette`) invece di box o timbri scollegati.
4. **Movimento di Camera 3D sul grafico:** il grafico è un piano 3D vivo (`threeDLayer = true`, `creaRig3D` + `aggiungiMovimento` con `KeyframeEase 75%`), mai una schermata ferma.
5. **Pattern alternativi ai grafici a barre:**
   - *Segmented Phase Timeline* (`nHh0NRo8G2U` `1:18–6:30`): barra a segmenti percentuali con gap netti ed elementi reali che compaiono lungo la linea.
   - *Cutout Network* (`6hF1bbgGk8o` `0:55–7:52`): foto reali ritagliate collegate da linee Trim-Path + badge evidenziati.
   - *Textured Split Pyramid* (`nHh0NRo8G2U` `27:48–30:50`): sezioni mascherate con texture fotografica che si separano in profondità.

## Nel sistema
- Rig 3D condiviso: `strumenti/effectcraft/lib/ec-rig3d.jsx`
- Esempio su carta chiara: `produzione/prova-documentary-20261209/ec/s5-vox-chart.jsx`

## Collegamenti
### RELATED_TO
- [[bar-chart-repeater]]
- [[chart-line-growth-mask]]
- [[callout-punto-linea-etichette]]
- [[effectcraft-camera-3d]]
- [[odometer-number-roll]]

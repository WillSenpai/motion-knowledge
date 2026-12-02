---
id: knowledge-bg-y2k-futurism
slug: bg-y2k-futurism
name: "Chrome Millennium (background C02)"
category: knowledge
type: knowledge
keywords: ["background", "bolle", "cd iridescente", "chrome millennium", "cromo", "futurismo digitale", "millennium", "motion design challenge", "sfondo animato", "y2k"]
related: ["forma-procedurale-3d", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C02, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C02-y2k-futurism/scena.mjs"
updated: 2026-11-30
---
# Chrome Millennium — background C02

## Ricerca · cromo y2k con cd iridescente e interfaccia millennium

## Regola
Combinazione di stili: Y2K × Futurismo Digitale

Cielo pastello a gradiente verticale; al centro una stella cromata a quattro punte circondata da anelli in orbita; attorno bolle iridescenti, sfera wireframe, CD e scintille a profondità diverse.

Tecniche:
- shape con curve quadratiche estrusa e smussata
- cromo e iridescenza fisica (MeshPhysical iridescence, transmission)
- orbite inclinate
- sprite additivi a croce
- camera che attraversa un anello

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): la stella entra ruotando da piccola (back.out), gli anelli si aprono, le bolle compaiono una dopo l'altra
- **sviluppo** (1.20–3.50 s): anelli su orbite inclinate a velocità diverse, bolle che salgono e ondeggiano, CD e sfera che girano
- **hero** (3.50–4.60 s): la stella fa un giro completo con pop di scala, le bolle scoppiano in un'esplosione di scintille, la camera passa nell'anello
- **conclusione** (4.60–7.00 s): le bolle rinascono con back.out sfalsato, tutto torna a fluttuare

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C02-y2k-futurism/scena.mjs` (HyperFrames + Three.js r187 (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C02-y2k-futurism/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C02-y2k-futurism/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C02-y2k-futurism <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[forma-procedurale-3d]]
- [[motion-design-challenge]]

---
id: knowledge-bg-origami-kinetic
slug: bg-origami-kinetic
name: "Girandola (background C18)"
category: knowledge
type: knowledge
keywords: ["background", "carta piegata", "cerniere", "girandola", "kinetic geometry", "motion design challenge", "origami", "sfondo animato", "tassellazione"]
related: ["card-flip-3d", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C18, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C18-origami-kinetic/scena.mjs"
updated: 2026-11-30
---
# Girandola — background C18

## Ricerca · girandola di carta origami con triangoli che si ribaltano

## Regola
Combinazione di stili: Origami × Kinetic Geometry

Girandola di carta al centro, inclinata verso la camera con luce radente; tassellazione di triangoli di carta chiara a tutto quadro; icosaedro blu in alto a sinistra, ottaedro ocra in basso a destra, tetraedri in orbita, aeroplanini che attraversano.

Tecniche:
- pieghe come rotazioni attorno a cerniere (gruppo perno)
- carta a due facce con FrontSide/BackSide
- flat shading con luce radente
- onda di ribaltamento radiale
- linee tratteggiate di piega

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.60 s): la tassellazione si ribalta dal centro verso i bordi, i petali si aprono dal quadrato piegato uno dopo l'altro
- **sviluppo** (1.60–3.50 s): la girandola ruota piano, compaiono le pieghe tratteggiate, i solidi e i tetraedri entrano con back.out, gli aeroplanini planano
- **hero** (3.50–5.00 s): i petali si chiudono a cono mentre la girandola gira di tre quarti, poi si riaprono dall'altro lato; un'onda ribalta i triangoli e scopre il retro pastello
- **conclusione** (5.00–7.00 s): la carta pastello si assesta, la girandola ondeggia in rilievo

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C18-origami-kinetic/scena.mjs` (HyperFrames + Three.js r187 (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C18-origami-kinetic/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C18-origami-kinetic/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C18-origami-kinetic <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[card-flip-3d]]
- [[motion-design-challenge]]

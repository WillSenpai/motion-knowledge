---
id: knowledge-bg-luxury-abstract
slug: bg-luxury-abstract
name: "Materia (background C15)"
category: knowledge
type: knowledge
keywords: ["astratto 3d", "background", "editoriale", "luxury", "marmo", "materia", "motion design challenge", "oro", "sfondo animato", "still life"]
related: ["light-sweep-passaggio", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C15, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C15-luxury-abstract/scena.mjs"
updated: 2026-11-30
---
# Materia — background C15

## Ricerca · still life di lusso con sfera d oro su marmo e impaginazione editoriale

## Regola
Combinazione di stili: Luxury Editorial × Abstract 3D

Pagina da rivista di lusso: titolo serif «Materia» con sottotitolo in corsivo oro e didascalia a sinistra, scultura still life nel terzo destro su fondo avorio, numeri di pagina e filetti agli angoli.

Tecniche:
- oro PBR con ambiente softbox
- marmo da texture procedurale su canvas
- vetro fumé con trasmissione
- emisferi separabili
- lama di luce additiva
- impaginazione HTML sincronizzata alla scena 3D

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.20 s): la sfera cresce, le lastre scorrono in posizione, il titolo sale in dissolvenza
- **sviluppo** (1.20–3.45 s): anelli e perle compaiono e orbitano, i filetti si tracciano, la didascalia entra
- **hero** (3.45–5.30 s): le lastre si aprono, la sfera si divide in due emisferi che ruotano, una lama di luce dorata li attraversa, il titolo apre il tracking
- **conclusione** (5.30–7.00 s): gli emisferi si richiudono, le lastre tornano, l'impaginazione si ricompone

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C15-luxury-abstract/scena.mjs` (HyperFrames + Three.js r187 + impaginazione HTML (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C15-luxury-abstract/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C15-luxury-abstract/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C15-luxury-abstract <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[light-sweep-passaggio]]
- [[motion-design-challenge]]

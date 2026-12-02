---
id: knowledge-bg-glitch-brutal
slug: bg-glitch-brutal
name: "RAW//DATA (background C16)"
category: knowledge
type: knowledge
keywords: ["background", "datamosh", "digital brutalism", "glitch art", "html", "motion design challenge", "negativo", "pagina web grezza", "raw//data", "sfondo animato"]
related: ["glitch-displacement", "flash-invert-colori", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C16, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C16-glitch-brutal/scena.mjs"
updated: 2026-11-30
---
# RAW//DATA — background C16

## Ricerca · pagina web grezza che si guasta e cola

## Regola
Combinazione di stili: Glitch Art × Digital Brutalism

Una pagina web grezza a tutto quadro, senza stile: titolo serif enorme, link blu, tabella HTML, pulsanti e campi di sistema, riquadro ASCII, colonna di dati, immagine rotta, scritta che scorre, piè di pagina, barra di scorrimento.

Tecniche:
- pagina disegnata su canvas separato e ricomposta
- colonne che colano con stiramento (smear)
- datamosh a strisce trascinate
- separazione RGB con blend difference
- negativo per differenza

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.80 s): la pagina è già lì, grezza; il cursore entra
- **sviluppo** (0.80–3.40 s): il campo si compila, la barra avanza; glitch su cinque battiti: strisce trascinate e separazione RGB per differenza
- **hero** (3.40–4.60 s): la pagina crolla: le colonne colano verso il basso stirando la prima riga, poi si rilascia e riparte in negativo
- **conclusione** (4.60–7.00 s): «riavvio del sistema... ok» in negativo, poi la pagina torna bianca e stabile

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C16-glitch-brutal/scena.mjs` (HyperFrames, canvas 2D (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C16-glitch-brutal/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C16-glitch-brutal/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C16-glitch-brutal <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[glitch-displacement]]
- [[flash-invert-colori]]
- [[motion-design-challenge]]

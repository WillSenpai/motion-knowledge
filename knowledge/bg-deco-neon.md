---
id: knowledge-bg-deco-neon
slug: bg-deco-neon
name: "Metropoli (background C17)"
category: knowledge
type: knowledge
keywords: ["art deco", "background", "grattacielo", "linee d oro", "metropoli", "motion design challenge", "neon", "raggiera", "sci-fi", "sfondo animato"]
related: ["glow-colorato", "motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C17, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C17-deco-neon/scena.mjs"
updated: 2026-11-30
---
# Metropoli — background C17

## Ricerca · grattacielo art deco con neon che si accende

## Regola
Combinazione di stili: Art Déco × Neon Sci-Fi

Composizione simmetrica da manifesto Déco: grattacielo a gradoni al centro con guglia e corona, due torri laterali più basse, ventagli negli angoli in basso, chevron in alto, doppia cornice, targa, cielo stellato con navetta.

Tecniche:
- trim path su tracciati SVG (stroke-dashoffset)
- bagliore neon con feGaussianBlur animato
- accensione neon a rampa morbida
- onda di luce gaussiana per gradone
- apertura a ventaglio per rotazione attorno al perno

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.40 s): le linee d'oro si tracciano in sequenza dal basso, la raggiera si allunga
- **sviluppo** (1.40–3.60 s): i tubi al neon si accendono gradone per gradone con rampa morbida, compaiono corona e targa, la navetta entra
- **hero** (3.60–5.20 s): un'onda di luce sale lungo la torre, la corona si apre a ventaglio (back.out), la raggiera pulsa e il bagliore si allarga
- **conclusione** (5.20–7.00 s): il bagliore si assesta, la navetta esce a destra

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C17-deco-neon/scena.mjs` (HyperFrames, SVG con filtri di bagliore (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C17-deco-neon/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C17-deco-neon/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C17-deco-neon <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[glow-colorato]]
- [[motion-design-challenge]]

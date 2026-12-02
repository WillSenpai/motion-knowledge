---
id: knowledge-bg-generative-line-art
slug: bg-generative-line-art
name: "Generative Line Art (background B11)"
category: knowledge
type: knowledge
keywords: ["background", "caleidoscopio", "campo di flusso", "flow field", "generative line art", "line art", "linee generative", "mandala", "motion design challenge", "sfondo animato"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B11, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B11-generative-line-art/scena.mjs"
updated: 2026-11-30
---
# Generative Line Art — background B11

## Ricerca · migliaia di linee generative che diventano un mandala

## Regola
Campo di 1.400 linee sottili in fusione additiva su blu notte, prima asimmetrico (flusso), poi simmetrico (mandala a 16 settori speculari).

Tecniche:
- campo di flusso da rumore di valore 3D seminato
- integrazione delle linee (tracciati procedurali)
- trim progressivo
- fusione additiva (lighter)
- caleidoscopio vero: piegatura continua nel settore fondamentale + 16 rotazioni × specchio con clip
- espressioni: tutto è funzione di t

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.80 s): le linee si disegnano da semi sparsi (trim progressivo sfalsato)
- **sviluppo** (1.40–3.30 s): il campo di rumore evolve, due famiglie (calde e fredde) si intrecciano in versi opposti, compare un vortice attorno al centro
- **hero** (3.30–4.30 s): il flusso ruota, si contrae e si dissolve mentre emerge il mandala: le linee piegate nel settore fondamentale vengono replicate 32 volte
- **conclusione** (4.30–7.00 s): il mandala respira e si torce lentamente in una spirale, il campo continua a evolvere dentro la simmetria

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B11-generative-line-art/scena.mjs` (HyperFrames, canvas 2D (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B11-generative-line-art/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B11-generative-line-art/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B11-generative-line-art <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]

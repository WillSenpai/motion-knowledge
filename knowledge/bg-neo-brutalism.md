---
id: knowledge-bg-neo-brutalism
slug: bg-neo-brutalism
name: "Neo Brutalism (background B07)"
category: knowledge
type: knowledge
keywords: ["background", "bordi spessi", "brutalism", "motion design challenge", "neo brutalism", "neo brutalismo", "ombra piena", "scossa", "sfondo animato", "slam"]
related: ["directional-blur", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept B07, costruito da zero; sorgente in produzione/motion-design-challenge/2d-backgrounds/B07-neo-brutalism/scena.mjs"
updated: 2026-11-30
---
# Neo Brutalism — background B07

## Ricerca · blocchi neo brutalisti che piombano con scossa

## Regola
Blocchi sovradimensionati (scala 1,22 oltre i bordi) con bordo nero 6 px e ombra piena, texture a quadratini; parola-peso a tutta larghezza nell'hero.

Tecniche:
- posizione e scala con overshoot (back.out forte)
- motion blur direzionale ∝ velocità (feGaussianBlur anisotropo)
- camera shake a decadimento esponenziale
- tempo quantizzato a 12 fps per elementi a scatti
- squash da schiacciamento
- lampo d'inversione (difference)

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.30 s): cinque blocchi piombano da direzioni diverse con back(2,4).out e blur direzionale; ogni impatto scuote il quadro
- **sviluppo** (1.30–3.50 s): collisione: il blocco rosa spinge, verde e arancio rinculano con overshoot
- **hero** (3.60–4.80 s): «PESO» precipita (power4.in) e schiaccia la pila; lampo d'inversione di 3 fotogrammi e scossa forte; l'asterisco compare a scatti
- **conclusione** (5.00–7.00 s): PESO esce con anticipazione (back.in), i blocchi si rialzano storti con rimbalzo; asterisco che gira a scatti di 15°

## Nel sistema
`produzione/motion-design-challenge/2d-backgrounds/B07-neo-brutalism/scena.mjs` (HyperFrames, SVG + Archivo Black (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/2d-backgrounds/B07-neo-brutalism/concept.json`; MP4 di prova in `produzione/motion-design-challenge/2d-backgrounds/B07-neo-brutalism/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 2d-backgrounds/B07-neo-brutalism <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[directional-blur]]
- [[motion-design-challenge]]

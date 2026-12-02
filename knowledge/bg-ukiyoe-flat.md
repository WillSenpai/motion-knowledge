---
id: knowledge-bg-ukiyoe-flat
slug: bg-ukiyoe-flat
name: "Onda XIX (background C19)"
category: knowledge
type: knowledge
keywords: ["background", "flat vector", "indaco", "motion design challenge", "onda", "onda xix", "schiuma", "sfondo animato", "stampa giapponese", "ukiyo-e"]
related: ["motion-design-challenge"]
source: "Motion Design Challenge di William (30/11/2026): concept C19, costruito da zero; sorgente in produzione/motion-design-challenge/combo-backgrounds/C19-ukiyoe-flat/scena.mjs"
updated: 2026-11-30
---
# Onda XIX — background C19

## Ricerca · onda di stampa giapponese in vettoriale piatto

## Regola
Combinazione di stili: Ukiyo-e × Flat Vector

Stampa xilografica reinterpretata: onda monumentale che sale da sinistra e si arriccia verso destra fino a metà quadro, cresta spezzata in artigli di schiuma; nel cavo una barca con i rematori, sul fondo il mare lontano a motivo seigaiha e un monte innevato; tre onde minori in primo piano, mare a fasce con orlo di perle; bokashi in cielo, nuvole piatte, cartigli verticali con sigillo; carta washi, venatura del legno, fuori registro.

Tecniche:
- spina analitica (bezier + spirale a raggio decrescente) con normali per un nastro a larghezza variabile
- bande di colore come nastri annidati, striature tratteggiate che scorrono
- artigli di schiuma procedurali ramificati con punta a uncino
- pattern seigaiha e venatura del legno in clipPath
- bordi di stampa con displacement fisso, fuori registro tra le matrici
- generatore riusato e scalato per le onde in primo piano

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.80 s): l'onda sale dal mare, le fasce si alzano, il monte e le barche emergono, il bokashi si allunga, le nuvole entrano
- **sviluppo** (1.80–3.60 s): la cresta comincia ad arricciarsi, gli artigli si aprono e oscillano, le striature scorrono dentro l'onda, il seigaiha scorre, compaiono i cartigli e il sigillo si timbra
- **hero** (3.60–4.80 s): la cresta si arriccia fino allo sbalzo, gli artigli si aprono con back.out, la schiuma si stacca in spruzzi balistici, la camera spinge
- **conclusione** (4.80–7.00 s): lo sbalzo si rilassa appena, gli spruzzi ricadono, le onde in primo piano continuano ad arricciarsi a turno

## Nel sistema
`produzione/motion-design-challenge/combo-backgrounds/C19-ukiyoe-flat/scena.mjs` (HyperFrames, SVG (scena.mjs)); direzione artistica e palette in `produzione/motion-design-challenge/combo-backgrounds/C19-ukiyoe-flat/concept.json`; MP4 di prova in `produzione/motion-design-challenge/combo-backgrounds/C19-ukiyoe-flat/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh combo-backgrounds/C19-ukiyoe-flat <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[motion-design-challenge]]

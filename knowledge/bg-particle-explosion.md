---
id: knowledge-bg-particle-explosion
slug: bg-particle-explosion
name: "Particle Explosion (background A07)"
category: knowledge
type: knowledge
keywords: ["attrazione", "background", "esplosione", "icosaedro", "motion design challenge", "particelle", "particle explosion", "polvere luminosa", "scie", "sfondo animato"]
related: ["echo-scia-copie", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A07, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A07-particle-explosion/scena.mjs"
updated: 2026-11-30
---
# Particle Explosion — background A07

## Ricerca · migliaia di particelle esplodono e formano un icosaedro

## Regola
Centro assoluto: tutto nasce e torna nel punto focale; la camera parte dentro l'esplosione e si allontana per abbracciare la forma. Polvere ferma lontana per la profondità.

Tecniche:
- particelle in forma chiusa nel vertex shader (deterministiche in qualsiasi ordine)
- attrazione con ritardo per particella (overlapping)
- scie con due copie fantasma a t - dt
- profondità di campo per punto (dimensione e alfa)
- bloom HDR
- lampo e onda d'urto in spazio schermo

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–0.80 s): lampo e onda d'urto, 60.000 particelle sparate in una corona schiacciata
- **sviluppo** (0.80–2.40 s): nube che rallenta, turbolenza simplex, colori oro, magenta e blu
- **hero** (2.40–5.20 s): attrazione sfalsata: la polvere si condensa sugli spigoli e sui vertici di un icosaedro che gira, con due impulsi di luce
- **conclusione** (5.20–7.00 s): la forma si scioglie in una nebulosa di fumo che resta in scena

## Nota
Il piano prevedeva una simulazione a passo fisso con cache; la forma chiusa dà lo stesso risultato visivo, è esattamente deterministica e non ha bisogno di cache.

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A07-particle-explosion/scena.mjs` (HyperFrames + Three.js r187 (Points con vertex shader analitico, UnrealBloom)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A07-particle-explosion/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A07-particle-explosion/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A07-particle-explosion <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[echo-scia-copie]]
- [[motion-design-challenge]]

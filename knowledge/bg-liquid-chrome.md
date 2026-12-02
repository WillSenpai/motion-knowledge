---
id: knowledge-bg-liquid-chrome
slug: bg-liquid-chrome
name: "Liquid Chrome / Iridescent World (background A01)"
category: knowledge
type: knowledge
keywords: ["background", "chrome", "cromo", "film sottile", "gocce", "iridescente", "liquid chrome / iridescent world", "metaball", "metallo liquido", "motion design challenge", "sfondo animato"]
related: ["forma-procedurale-3d", "motion-design-challenge"]
source: "Motion Design Challenge di William (28/11/2026): concept A01, costruito da zero; sorgente in produzione/motion-design-challenge/3d-backgrounds/A01-liquid-chrome/scena.py"
updated: 2026-11-30
---
# Liquid Chrome / Iridescent World — background A01

## Ricerca · metallo liquido cromato iridescente che si divide in gocce

## Regola
Soggetto unico al centro in un vuoto viola con alone e gocce lontane sfocate (parallax); nessuna luce visibile in camera: il colore arriva dai riflessi di un anello di pannelli emissivi che ruota fuori campo e da un pannello a gradiente dietro la camera. Profondità di campo stretta sul metallo.

Tecniche:
- metaball a unione morbida
- metallo a film sottile (iridescenza fisica)
- riflessi d'ambiente da pannelli invisibili in camera
- rumore 4D animato in bump
- gocce ellissoidali orientate sulla velocità
- dolly con easing e DOF

## Tempi (7 s, 60 fps)
- **introduzione** (0.00–1.50 s): 16 gocce sparse convergono e si fondono in una sfera; la camera parte lontana e bassa
- **sviluppo** (1.50–3.30 s): onde: sei gocce viaggiano sotto la superficie lungo orbite inclinate e la gonfiano; la sfera respira e i riflessi scorrono
- **morph** (3.30–4.30 s): la sfera si apre in un toro che si inclina verso la camera
- **hero** (4.30–5.40 s): il toro esplode in una corona di gocce allungate dalla velocità, mentre la camera spinge dentro
- **conclusione** (5.40–7.00 s): le gocce ricadono al centro e si riuniscono in una sfera con un rimbalzo smorzato (back.out); i riflessi rallentano

## Nel sistema
`produzione/motion-design-challenge/3d-backgrounds/A01-liquid-chrome/scena.py` (Blender 4.4 Cycles (script scena.py)); direzione artistica e palette in `produzione/motion-design-challenge/3d-backgrounds/A01-liquid-chrome/concept.json`; MP4 di prova in `produzione/motion-design-challenge/3d-backgrounds/A01-liquid-chrome/renders/`. Render: `bash produzione/motion-design-challenge/lib/render.sh 3d-backgrounds/A01-liquid-chrome <versione>`.

## Collegamenti
### PART_OF
- [[motion-design-challenge]]
### RELATED_TO
- [[forma-procedurale-3d]]
- [[motion-design-challenge]]

---
id: knowledge-blender-rig-palla-squash-stretch
slug: blender-rig-palla-squash-stretch
name: "Blender: rig della palla con squash and stretch regolabile e rotazione pulita"
category: knowledge
type: knowledge
keywords: [blender, ball rig, rig palla, squash and stretch, schiacciamento, allungamento, rimbalzo, bouncing ball, stretch to, volume, counter rotate, controrotazione, quaternioni, driver, mascotte, oggetto che rimbalza, cartoon]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender: rig della palla con squash and stretch regolabile e rotazione pulita

## Ricerca · palla che rimbalza schiacciandosi e allungandosi, oggetto 3D cartoon elastico, squash and stretch su un asse inclinato senza far girare l'oggetto

## Regola
Lo schiacciamento lo fanno **due maniglie** (stretch top e stretch bottom) con un osso **Stretch To**, che mantiene il volume. La rotazione si applica a un osso **non scalato** dentro la gerarchia, così resta uniforme anche con la palla deformata: ruotare un osso scalato produce una velocità che accelera e rallenta.

Uno **stretch-tweak** ruota le due maniglie per scegliere l'asse dello schiacciamento. Un osso di **controrotazione**, guidato da un driver, annulla quella rotazione, così la palla non gira quando si cambia l'asse.

## Valori pratici
**Gerarchia**
- root → COG → stretch-tweak → stretch-top / stretch-bottom
- stretch-bottom → MCH-main (Stretch To verso stretch-top) → MCH-counter-rotate → MCH-rotate → DEF-ball (unico osso deformante)
- «rotate» è figlio della root:
  - controlla MCH-rotate con Copy Rotation local/local;
  - resta al centro della palla con Copy Location verso MCH-main, head/tail 0,5. Puntarlo su MCH-rotate crea un loop di dipendenza.

**Driver di MCH-counter-rotate**
- MCH-counter-rotate è in quaternioni: W = `-var`, X/Y/Z = `var` dalla rotazione local in quaternioni di stretch-tweak. Il quaternione con W negato equivale al coniugato, cioè alla rotazione inversa.
- Tutte le altre ossa sono in Euler XYZ.

**Animazione**
- Il COG porta la palla e rotate la fa rotolare: un giro ogni 2πR di strada.
- La maniglia alta scende all'impatto (-0,55 R) e sale in caduta (+0,35 R), con ritorno in 3-6 fotogrammi.

**Verifica della ricetta** (07/12/2026)
- Con stretch-tweak a 40°, la rotazione di DEF-ball cambia di 0,0°.
- Con la maniglia a -0,5 la palla misura 1,5 di altezza e 2,31 di larghezza: volume conservato (1,5 × 2,31² ≈ 8 = 2³).

## In Python (Blender in -b)
Ricetta provata: `strumenti/blender/ricette/rig_palla.py`. Costruisce armatura, vincoli e driver, assegna un solo gruppo di vertici, anima tre rimbalzi in 72 fotogrammi (l'ultimo con l'asse inclinato) e stampa le due verifiche.

Le anteprime e il `.blend` sono in `strumenti/blender/ricette/anteprime/rig-palla-*`, con il foglio `rig-palla-foglio.jpg`.
```
blender.exe -b -P strumenti/blender/ricette/rig_palla.py [-- <uscita> 1,13,43]
```
Per un altro oggetto, come una mascotte o un logo morbido, si sostituisce la mesh e si scala R: l'oggetto deve avere l'origine al centro e altezza 2R.

## Errori comuni
- Mettere Maintain Volume direttamente sul DEF: sposta il punto di rotazione.
- Lasciare le maniglie figlie e connesse al DEF: la maniglia alta non può allungare.
- Ruotare il DEF scalato: la rotazione accelera e rallenta.

## Fonti
- [ULTIMATE Ball rig for Blender](https://www.youtube.com/watch?v=HyD7dI0J_bA) (rig rapido 3:53-10:07, spiegazione 10:47-29:41)

## Collegamenti
- [[blender-rigging-armatura-ik]]
- [[blender-shape-keys-driver]]
- [[blender-interpolazione-keyframe]]

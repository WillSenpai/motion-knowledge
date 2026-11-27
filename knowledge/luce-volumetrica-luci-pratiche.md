---
id: knowledge-luce-volumetrica-luci-pratiche
slug: luce-volumetrica-luci-pratiche
name: "Luce volumetrica e luci pratiche in una scena 3D"
category: knowledge
type: knowledge
keywords: [luce volumetrica, raggi, god rays, cc radial fast blur, sole, cielo a gradiente radiale, luci pratiche, point light, fall off, accepts lights, wiggle luce, environment light, ombre, profondità di campo da mappa]
fonte: sonduckfilm
updated: 2026-11-27
---
# Luce volumetrica e luci pratiche in una scena 3D

## Ricerca · raggi di luce volumetrici in una scena 3D, sole con raggi, luci colorate dentro la scena, luce che sembra uscire da un oggetto, profondità di campo con mappa di profondità

## Regola
Una scena 3D grigia diventa cinematografica con la luce: un'illuminazione d'ambiente con ombre dà il volume, un sole con raggi volumetrici dà direzione e atmosfera, poche luci pratiche colorate (punti che emettono luce e si vedono) danno scala e colore. La luce si anima piano (centro dei raggi, rotazione dell'ambiente) per una scena viva anche quando la camera è ferma.

## Valori pratici
- **Ambiente**: Environment Light con Cast Shadows; ruotarla cambia tutta la scena; per le anteprime Draft 3D, qualità di render e risoluzione ombre più basse, ma «Fit to Scene» perché le ombre coprano tutto (SonduckFilm, 4:08–4:43).
- **Raggi volumetrici**: cielo con Gradient Ramp radiale fra due colori chiari (un sole nebbioso); adjustment layer con CC Radial Fast Blur centrato sul punto più luminoso, in **Screen**; Curves per dosare i raggi; animare il centro del blur insieme alla rotazione della luce d'ambiente (4:43–5:30). Nel motore: raggi radiali (conic gradient) mascherati in Screen, vedi [[corridoio-colonne-3d-volumetrico]].
- **Luci pratiche**: Point Light colorata (rossa), fall-off Smooth con raggio e distanza contenuti per non sporcare tutta la scena, intensità alta; un piccolo cerchio 3D dello stesso colore, con Accepts Lights spento, imparentato alla posizione della luce: sembra la sorgente; wiggle sulla posizione per farla vivere; duplicati sparsi in Z (5:30–6:31).
- **Profondità di campo da mappa**: precomp della scena, 3D Channel Extract (bianco = fuori fuoco, nero = a fuoco), Depth of Field con raggio massimo 20; una copia senza effetti con Camera Lens Blur che usa la mappa (6:31–7:00).
- **Scala della scena**: obiettivo da 20 mm, più largo è più la scena sembra grande; elementi spinti verso il centro della scena in Z (3:07–3:30).
- **Finitura**: rumore, curve, posterize (7:00).

## Errori comuni
- Luce puntiforme senza fall-off: illumina tutto e appiattisce.
- Raggi troppo forti (Screen pieno): la scena si lava; si dosano con Curves.
- Ombre senza Fit to Scene: oggetti lontani senza ombra.

## Fonti
- [Make Hyper Cinematic 3D Motion Graphics in After Effects (SonduckFilm)](https://www.youtube.com/watch?v=EEs0YY4wE6M&t=248s) (4:08–7:20)

## Collegamenti
- [[corridoio-colonne-3d-volumetrico]]
- [[finitura-scena-camera-3d]]
- [[light-leak-screen-overlay]]
- [[rack-focus-profondita-di-campo]]

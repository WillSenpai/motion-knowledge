---
id: knowledge-blender-texture-procedurali
slug: blender-texture-procedurali
name: "Blender: texture procedurali (noise, wave, checker, gradient, magic, voronoi)"
category: knowledge
type: knowledge
keywords: [blender, procedurale, procedural texture, noise, wave, checker, gradient, magic, voronoi, white noise, color ramp, bump, texture coordinate]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: texture procedurali (noise, wave, checker, gradient, magic, voronoi)

## Ricerca · texture senza immagini in Blender, disegni generati da nodi, noise wave checker gradient magic voronoi, color ramp e bump

## Regola
Una texture **procedurale** è calcolata dai nodi invece che da un'immagine: non ha risoluzione, non si ripete e si cambia con un parametro. Si porta a due colori con una **ColorRamp** e può dare rilievo collegandola a un nodo **Bump**.

## Valori pratici
- Noise: macchie organiche (dettaglio 8, rilievo con Bump 0,3); Wave: righe o anelli (distorsione 6 per il legno); Checker: scacchiera; Gradient: sfumatura lineare o radiale; Magic: disegno psichedelico a colori (si usa la sua uscita Color, la Distortion non va messa a 0); Voronoi: celle (pietra, pelle); White Noise: un valore casuale per ogni punto, utile come grana, non come disegno.
- Coordinate **Object**: il disegno resta fermo sull'oggetto e non si deforma con la scala; l'origine dell'oggetto deve stare al suo centro (nel kit `sfera()` lo fa).
- Environment e Sky (lezioni 76, 78) sono texture per il mondo: cielo procedurale o HDRI.

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/materiali_pbr.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
mat, tex = kb.materiale_procedurale('pietra', 'VORONOI', scala=6, colori=((0.03, 0.03, 0.05), (0.95, 0.45, 0.15)), rilievo=0.4)
```

## Errori comuni
- Origine dell'oggetto lontana dalla geometria con coordinate Object: il disegno sembra un colore pieno (trovato nella ricetta: gradient e magic uniformi prima della correzione).
- Distortion a 0 su Magic: il disegno sparisce.

## Fonti
- [What is Environment, Gradient & Checker Texture](https://www.youtube.com/watch?v=8Aj73dWMyjE&t=0s)
- [What is Noise, Sky, Wave, & White Noise Texture](https://www.youtube.com/watch?v=vGpNJBAl6zU&t=0s)
- Lezione 75 (procedurali) indicizzata ma senza trascrizione utilizzabile.
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-materiali-pbr]]

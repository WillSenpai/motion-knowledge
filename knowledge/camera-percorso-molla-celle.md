---
id: knowledge-camera-percorso-molla-celle
slug: camera-percorso-molla-celle
name: "Camera che zooma e scorre lungo una serie di elementi"
category: knowledge
type: knowledge
keywords: [camera, zoom, zoom in, binari, cella per cella, percorso, path, catmull-rom, molla, spring, smorzamento critico, segue, follow, celle, conta una per una, pan, carrellata]
related: [null-camera-rig]
source: "Catalogo HyperFrames (cursor-zoom-follow: molla calcolata una volta e riletta per tempo) e rig camera con null di After Effects; applicato in produzione/ore-libere-hf/build.mjs (26/11/2026)"
updated: 2026-11-26
---
# Camera che zooma e scorre lungo una serie di elementi

## Ricerca · zoom sul primo elemento e movimento fluido di camera lungo tutti gli altri

## Regola
- **Rig:** un contenitore `#g-cam` (il «null») tra prospettiva e palco; si anima solo lui (x, y, scala, rotazione), con `transform-origin` al centro del fotogramma. Per portare il punto P nel punto di mira S con scala s: `x = S.x − C.x + s·(C.x − P.x)` (idem per y).
- **Ordine:** gli elementi a serpentina (una colonna in giù, la successiva in su), così la camera non salta.
- **Percorso:** curva Catmull-Rom sui centri, percorsa con progressione `sine.inOut`; una molla a smorzamento critico (omega 10) insegue il bersaglio, integrata a 120 Hz al momento della costruzione.
- **Scrittura:** tratti lineari di 1/20 s (`fromTo`, ease `none`): fluida e ricercabile fotogramma per fotogramma. Respiro: scala −0,22·sin(πu), rotazione 1,5°·sin(2πu).
- **Zoom in e out:** `power3.inOut` (0,75 s), scala 2,8.
- **Arrivi:** l'istante in cui la camera passa più vicino a ogni elemento; lì l'elemento si solleva (scala 1,16 `back.out`), compare il suo numero (1…n) e suona un clic.

## Nel sistema
`produzione/ore-libere-hf/build.mjs`: `CAM`, `catmull`, `campioni`, `ARRIVI` nella scena «griglia».

## Collegamenti
### RELATED_TO
- [[null-camera-rig]]

## Variante «sui binari» (cella per cella) — preferita da William (26/11/2026)
Quando gli elementi formano una griglia e la disposizione deve leggersi, niente curva smussata né molla: un `fromTo` per tratto da centro a centro (durata proporzionale alla distanza, minimo 0,1 s, sosta 0,06 s su ogni elemento, `sine.inOut` tra celle adiacenti, `power2.inOut` per i salti), scala costante e nessuna rotazione. Gli arrivi sono la fine di ogni tratto: esatti. Numero dell'elemento **dentro** il riquadro, su ovale bianco con cifra nel colore d'accento scuro.

## Proseguire sugli elementi che si spostano
Quando gli elementi lasciano la loro posizione (es. volano in una fila), la camera non torna indietro: scende sulla destinazione e scorre lungo di essa insieme agli atterraggi (stessa durata del loro intervallo, `power1.inOut`), poi si allarga. Se gli elementi stanno in un'altra composizione, si applicano gli stessi tween a un contenitore-camera anche lì (`#f-cam`). Attenzione alle mappe dei tempi: se gli inizi vengono convertiti e le durate no, scrivere quel tratto direttamente nei tempi finali.

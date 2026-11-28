---
id: knowledge-blender-luci-tre-punti
slug: blender-luci-tre-punti
name: "Blender: tipi di luce e setup a 3 punti (formula 75 e 50)"
category: knowledge
type: knowledge
keywords: [blender, luci, lighting, three point lighting, 3 punti, key light, fill light, back light, rim light, controluce, chiave, riempimento, area light, spot light, sun light, point light, formula 75 50]
fonte: 3dxmentor
updated: 2026-11-28
---
# Blender: tipi di luce e setup a 3 punti (formula 75 e 50)

## Ricerca · come illuminare un oggetto in Blender con chiave riempimento e controluce, setup a tre punti, quanta potenza dare alle luci, differenza tra point sun spot e area light

## Regola
Tre luci, ognuna con un compito: la **controluce** dietro il soggetto disegna il contorno luminoso che lo stacca dal fondo; la **chiave** davanti a sinistra, vicina e alta, dà la forma; il **riempimento** sta sempre in **diagonale opposta** alla chiave (davanti a destra e più bassa) e schiarisce solo le zone che la chiave non raggiunge. Potenze con la formula «75 e 50»: controluce 100%, chiave 75%, riempimento 50%. Con posizione, angolo e dimensione giuste non servono luci extra.

## Valori pratici
- Corso: luci ad area di dimensione 2,2 (proporzionata al modello), controluce 350 W, chiave 262,5 W, riempimento 175 W (lezione 58); esempio base 100/75/50 W (lezione 56).
- Tipi di luce (lezione 55): **Sun** non dipende dalla distanza, conta solo la direzione (forza in W/m²); **Spot** ha dimensione del cono e sfumatura del bordo (effetto palco); **Area** illumina da un pannello (quadrato, rettangolo, disco, ellisse): più grande = ombre più morbide; **Point** irradia in tutte le direzioni, il raggio ammorbidisce le ombre.
- In Blender c'è un add-on «Tri-Lighting» che crea le tre luci in un clic (lezione 56); da script le creiamo con `luci_tre_punti()`.

## In Python (kit Blender)
Funzioni in `strumenti/blender/kit_blender.py`; ricetta provata con render: `strumenti/blender/ricette/luci_tre_punti.py` (anteprime e .blend in `strumenti/blender/ricette/anteprime/`).
```python
import kit_blender as kb
L = kb.luci_tre_punti(bersaglio=(0, 0, 0.9), distanza=4.0, altezza=2.6, potenza=350, dimensione=2.2)
kb.luce('spot', 'SPOT', (0, -3, 4), 500, bersaglio=(0, 0, 0), cono=35, sfumatura=0.4)
```

## Errori comuni
- Riempimento dalla stessa parte della chiave: il lato in ombra resta nero.
- Luci troppo piccole per il soggetto: ombre dure e riflessi puntiformi.
- Un'area light illumina solo davanti al proprio piano: sul pavimento resta un confine netto quando la camera lo inquadra di lato (visto nella ricetta animazione-camera). Luci più alte o pavimento fuori campo.
- In Cycles la camera vede il pannello di un'area light: nel kit è nascosto (`visibile=False`), si mostra solo per le luci pratiche in scena.

## Fonti
- [What is 3 Point Lighting Setup](https://www.youtube.com/watch?v=itxwuwJSatg&t=194s) (3:14 formula 75 e 50, 4:32 valori)
- [How to Set 3 Point Light Setup Professionally](https://www.youtube.com/watch?v=oNQvVm2r2gA&t=162s) (2:42-5:00: posizioni, dimensione 2,2, 350/262,5/175 W)
- [Sun light, Spot light & Area light](https://www.youtube.com/watch?v=rTZ4w31uEkk&t=66s) (1:06-6:20)
- Non analizzate per un errore di eyes: lezione 54 (point light) e 57 (migliorare l'illuminazione).
Corso «Complete 3D Animation Course» di 3DXMentor (hindi/urdu), analizzato il 28/11/2026 con eyes (sottotitoli, ritagli dei pannelli).

## Collegamenti
- [[blender-hdri-e-luci]]
- [[testo-3d-estruso-illuminazione]]
- [[luce-volumetrica-luci-pratiche]]
- [[blender-materiali-pbr]]

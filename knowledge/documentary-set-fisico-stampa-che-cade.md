---
id: knowledge-documentary-set-fisico-stampa-che-cade
slug: documentary-set-fisico-stampa-che-cade
name: "Set fisico con luce di finestra e stampa che cade sul piano"
category: knowledge
type: knowledge
keywords: ["set","fisico","piano","legno","sughero","tappetino","luce","finestra","stampa","cade","posa","documentary","effectcraft","drop","print","desk"]
fonte: william-approvato
updated: 2026-12-15
---
# Set fisico con luce di finestra e stampa che cade sul piano

## Ricerca · set fisico piano di legno sughero tappetino luce di finestra stampa che cade sul piano posa documentary desk table print drop

> Stile approvato da William il 15/12/2026 (prova v5 di `produzione/prova-ragionamento` e reel «La melassa di Boston» v4). Implementato **solo in EffectCraft**, nel kit `strumenti/effectcraft/lib/documentary/doc-set.jsx` (`DOC_kit`); non c'è una versione HyperFrames.

## Regola
Le scene documentary che non sono a tutto schermo stanno su un piano vero, che sia legno, tappetino da taglio o sughero (texture generate con Gemini). Il piano è lontano dalla camera (dz −150). Davanti a tutto c'è la luce di una finestra in Multiply al 38% (dz 60). Le stampe cadono sul piano dall'alto ruotando di 7° e si posano in 10 fotogrammi con una curva veloce-lenta: senza scia, perché il validatore 9:16 vieta ogni blur.

## Parametri (verificati nel render v4 della melassa)
- caduta: 220 px dall'alto, 300 di profondità, spostamento laterale pari a metà di `da` (±90), opacità 0→100 in 3 fotogrammi;
- luce: `luce-finestra.png`, Multiply, opacità 38;
- piani in alternanza, mai tre uguali di fila. Sul sughero i testi crema diventano inchiostro e l'ambra diventa ruggine; sul legno e sul tappetino l'ambra diventa ambra chiaro. Niente testi rossi sul sughero.

## Come si usa
Vedi `strumenti/effectcraft/lib/documentary/LEGGIMI.md`. Gli asset (piani, luce, foglio, cartoncino, cornice) si copiano con `strumenti/documentary/prepara_asset_documentary.py copia <progetto>`.

### RELATED_TO
- [[piano-sfondo-3d-atmosfera]]
- [[stack-finitura-vignette-grana]]
- [[documentary-passaggi-speciali]]
- [[documentary-spinta-dentro-stampa-viva]]

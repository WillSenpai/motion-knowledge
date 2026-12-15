---
id: knowledge-documentary-spinta-dentro-stampa-viva
slug: documentary-spinta-dentro-stampa-viva
name: "Spinta dentro la stampa viva (clip nella cornice fino al tutto schermo)"
category: knowledge
type: knowledge
keywords: ["spinta","stampa","viva","clip","cornice","tutto","schermo","push","documentary","effectcraft","gemini","veo"]
fonte: william-approvato
updated: 2026-12-15
---
# Spinta dentro la stampa viva (clip nella cornice fino al tutto schermo)

## Ricerca · spinta dentro la stampa viva clip nella cornice fino al tutto schermo push into photo live print documentary

> Stile approvato da William il 15/12/2026 (prova v5 di `produzione/prova-ragionamento` e reel «La melassa di Boston» v4). Implementato **solo in EffectCraft**, nel kit `strumenti/effectcraft/lib/documentary/doc-set.jsx` (`DOC_kit`); non c'è una versione HyperFrames.

## Regola
Una stampa con cornice contiene una clip in movimento ritagliata 4:5 (`<nome>-45.mp4`). Sulla frase chiave cornice e clip vanno insieme verso il centro del quadro, si raddrizzano e si scalano di circa 2,6× in 0,6 s con una curva veloce-lenta (influenze 45/95), finché la clip riempie lo schermo. La camera sembra entrare nella foto.
- I valori di partenza si leggono all'istante della spinta (`valueAtTime`), non al fotogramma 0: dopo la caduta la posizione ha già dei keyframe, e leggerli al fotogramma 0 fa scivolare la stampa prima della spinta (errore trovato il 15/12/2026).
- Lo spostamento va compensato con la profondità di ogni livello: (D − dz)/D.
- Le clip generate con Gemini (Veo) sono ricostruzioni e vanno dichiarate in `fonti.md`.

## Come si usa
Vedi `strumenti/effectcraft/lib/documentary/LEGGIMI.md`. Gli asset (piani, luce, foglio, cartoncino, cornice) si copiano con `strumenti/documentary/prepara_asset_documentary.py copia <progetto>`.

### RELATED_TO
- [[counter-rotating-frame-push]]
- [[null-controller-spinta]]
- [[documentary-set-fisico-stampa-che-cade]]
- [[documentary-passaggi-speciali]]

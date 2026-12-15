---
id: knowledge-documentary-passaggi-speciali
slug: documentary-passaggi-speciali
name: "Passaggi speciali documentary: foglio strappato, cartoncino, fondo rosso"
category: knowledge
type: knowledge
keywords: ["passaggio","transizione","foglio","strappato","cartoncino","fondo","rosso","numero","gigante","svolta","documentary","effectcraft","paper","transition","torn"]
fonte: william-approvato
updated: 2026-12-15
---
# Passaggi speciali documentary: foglio strappato, cartoncino, fondo rosso

## Ricerca · passaggi speciali transizione foglio strappato cartoncino fondo rosso numero gigante svolta del racconto documentary torn paper card wipe transition

> Stile approvato da William il 15/12/2026 (prova v5 di `produzione/prova-ragionamento` e reel «La melassa di Boston» v4). Implementato **solo in EffectCraft**, nel kit `strumenti/effectcraft/lib/documentary/doc-set.jsx` (`DOC_kit`); non c'è una versione HyperFrames.

## Regola
Nei reel documentary i passaggi speciali vanno solo sulle 4–6 svolte del racconto e sono tutti diversi. Gli altri stacchi restano netti o con la foto che scivola sopra. William ha bocciato la v4 della prova perché aveva lo stesso passaggio sfocato a ogni stacco («Le transizioni tutte uguali non mi piacciono, c'è un blur troppo accentuato»).

## I tre passaggi (circa 0,7 s attorno allo stacco tc)
- **Foglio strappato:** un foglio più grande del quadro sale da sotto e copre lo stacco tra tc−0,30 e tc−0,06; esce in alto a tc+0,40.
- **Cartoncino:** un cartoncino d'archivio a righe attraversa il quadro da destra a sinistra, ruotando da 4° a −7°, con gli stessi tempi.
- **Fondo rosso:** fondo ruggine con un numero o una parola gigante in crema (330 pt) che si timbra da 1,5× in 4 fotogrammi, da tc−0,12 a tc+0,33. Va usato per un salto nel tempo (nella melassa, «2014»).
I livelli del passaggio non appartengono alle scene: vivono solo attorno allo stacco, perciò non lasciano residui.

## Come si usa
Vedi `strumenti/effectcraft/lib/documentary/LEGGIMI.md`. Gli asset (piani, luce, foglio, cartoncino, cornice) si copiano con `strumenti/documentary/prepara_asset_documentary.py copia <progetto>`.

### RELATED_TO
- [[roughen-edge-mask]]
- [[ritaglio-carta-contorno]]
- [[documentary-set-fisico-stampa-che-cade]]
- [[documentary-spinta-dentro-stampa-viva]]

---
id: knowledge-abbinamento-inquadrature-quattro-scopi
slug: abbinamento-inquadrature-quattro-scopi
name: "Abbinare inquadrature diverse: falso colore e quattro scopi"
category: knowledge
type: knowledge
keywords: ["abbinamento inquadrature","shot matching","abbinare il colore","inquadrature diverse","stessa scena","falso colore","false color","stop","vettorscopio","vectorscope","waveform","alte luci medi ombre","gain gamma lift","luce lineare","coerenza tra clip"]
related: ["color-grading-ordine-dei-nodi", "lut-tipi-ingresso-e-intensita", "colore-render-etichette-bt709"]
source: "Waqas Qazi, «Shot Matching Easy Mode: The 4-Scope Trick for DaVinci Resolve», https://www.youtube.com/watch?v=fP2kn95pjQI, studiato il 03/12/2026"
updated: 2026-12-03
---
# Abbinare inquadrature diverse: falso colore e quattro scopi

## Ricerca · rendere uguali di luce e colore inquadrature della stessa scena girate o renderizzate in momenti diversi

## Regola
1. **Prima esposizione e contrasto, poi il colore** (7:06): finché l'esposizione è diversa i colori non combaciano, perché scendendo di esposizione la saturazione sale e salendo sparisce dalle zone chiare.
2. **Esposizione con il falso colore in stop** (7:32-9:29): si sceglie l'inquadratura di riferimento e si portano le altre agli stessi stop **nelle zone chiave** (pelle +1, giacca +2, cielo +3 nell'esempio). Non si abbina il fondo.
3. **Colore con quattro scopi** (11:15-15:55): tre vettorscopi limitati a **alte luci, medi e ombre**, più una waveform. Si parte dalle **alte luci** (la parte più chiara, il cielo) e si corregge con il **gain**; poi i **medi** con il **gamma**; le **ombre** con il lift solo se serve.
4. **In luce lineare** (6:03-6:56): esposizione e bilanciamento si correggono «il più vicino possibile ai fotoni», non sull'immagine già compressa.

## Nel sistema
`colore.py abbina --rif <riferimento> <clip> --lut correzione.cube [--zona-rif x,y,w,h --zona-clip ...] [--intensita 1]`:
- lavora in luce lineare; ignora i pixel sotto **-5 stop** (il fondale nero non dice niente sull'esposizione e, se occupa mezzo quadro, sposta la mediana sul fondo: errore trovato nel collaudo BMW);
- tono: le quantili di luminanza della clip vanno verso quelle del riferimento, con pendenza limitata a 0,6-1,6;
- colore: dominante per fasce (ombre, medi, alte luci), limitata a ±15% e a luminanza invariata;
- spalla morbida sopra il 70% di luminanza: niente bianchi bruciati (nel collaudo i tagli sono scesi dallo 0,36% allo 0,05%);
- scrive una LUT `.cube` e un `.json` con i valori; poi `colore.py applica` la usa su fotogrammi o sequenze (MP4 etichettato BT.709).
- Collaudo (03/12/2026, BMW, riferimento `m3_basso`): `m3_allontana` +2,2 stop, `m3_retro` e `s3_orbita` quasi invariati di esposizione e corretti nella dominante; materiali in `produzione/bmw-m3-video/colore/`.

## Collegamenti
### RELATED_TO
- [[color-grading-ordine-dei-nodi]]
- [[lut-tipi-ingresso-e-intensita]]
- [[colore-render-etichette-bt709]]

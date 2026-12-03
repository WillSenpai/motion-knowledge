---
id: knowledge-lut-tipi-ingresso-e-intensita
slug: lut-tipi-ingresso-e-intensita
name: "LUT: tipi, ingresso giusto, intensità e posizione nella catena"
category: knowledge
type: knowledge
keywords: ["lut","lookup table","cube","lut creativa","lut tecnica","emulazione pellicola","film print","kodak 2383","cineon","log","interpolazione tetraedrica","intensità lut","nodo composto","generare lut","33 punti","65 punti","look"]
related: ["color-grading-ordine-dei-nodi", "colore-render-etichette-bt709", "abbinamento-inquadrature-quattro-scopi"]
source: "Ali Lassoued, «DaVinci Resolve LUTs Explained», https://www.youtube.com/watch?v=OpvC8lHuf_A; Gianmarco Capri, «Non sai usare le LUT su DAVINCI RESOLVE? Prova questo!», https://www.youtube.com/watch?v=nNkniFwnchs; studiati il 03/12/2026"
updated: 2026-12-03
---
# LUT: tipi, ingresso giusto, intensità e posizione nella catena

## Ricerca · come usare una LUT senza rovinare l'immagine, neri bucati e saturazione eccessiva dopo una LUT, come abbassarne l'intensità

## Regola
- **Cos'è:** una mappa fissa: ogni RGB d'ingresso diventa un RGB d'uscita. **Non è una correzione colore**: non corregge un'esposizione sbagliata né inventa dettagli (Lassoued 0:44-1:16). Può essere 1D o 3D, a 17, 33 o 65 punti.
- **Tre tipi:** **tecnica**, che converte il log in Rec.709 e viene dal produttore della camera; **creativa**, per il look; **emulazione di pellicola** (film print). Solo la creativa si attenua direttamente (Lassoued 1:28, 4:34, 17:10).
- **Ogni LUT ha un ingresso.** La Kodak 2383 si aspetta **Cineon Film Log**: messa a caso dopo la conversione buca i neri e satura (Capri 3:07-3:25). L'ingresso si legge nelle prime righe del `.cube`; quelle che non lo dichiarano «lavorano senza criterio» (Capri 4:48-5:17).
- **Il panino di CST:** log → spazio di lavoro → … → **CST verso Cineon** → LUT di pellicola (Capri 5:21-5:44).
- **Intensità:** abbassare l'opacità del solo nodo della LUT ingrigisce l'immagine, perché traspare il Cineon. Si fa un **nodo composto** (CST + LUT) e si abbassa quello (Capri 6:11-6:48).
- **La LUT va per ultima**; dopo, solo glow e grana (Capri 7:09-7:26).
- **Interpolazione tetraedrica**, non trilineare: meno banding e tagli (Lassoued 10:59). Varianti D55 (più calda), D60, D65 (più fredda) della stessa LUT (Lassoued 9:27).
- **Generare una LUT** dalla propria correzione: 65 punti per altri software e camere di fascia alta, 33 per monitor e camere (Lassoued 20:45-22:13).

## Nel sistema
- `colore.py lut-info file.cube`: titolo, dimensione, commenti e **ingresso**; avvisa se non è dichiarato.
- `colore.py applica in out --lut look.cube [--cineon] [--intensita 0.6] [--grana 3]`: `lut3d` con `interp=tetrahedral`; con `--cineon` passa prima da una LUT 1D Rec.709 → Cineon (685/95, 0,002 densità per codice, gamma 0,6). L'intensità mescola con l'immagine **prima** del panino, come il nodo composto. Si ferma se l'ingresso dichiarato non coincide con la conversione: verificato che una LUT Rec.709 data in Cineon slava l'immagine.
- `colore.scrivi_cube(funzione, file, 33|65)`: genera una LUT da qualsiasi correzione (come «Generate LUT»).
- Le LUT di pellicola Kodak e Fuji sono incluse in DaVinci Resolve (gratuito): vanno copiate dalla sua cartella delle LUT, verificandone la licenza prima di un uso pubblicato.

## Collegamenti
### RELATED_TO
- [[color-grading-ordine-dei-nodi]]
- [[colore-render-etichette-bt709]]
- [[abbinamento-inquadrature-quattro-scopi]]

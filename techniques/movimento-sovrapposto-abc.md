---
id: motion-225
slug: movimento-sovrapposto-abc
name: "Movimento A→B→C con keyframe sovrapposti"
category: forma
difficulty: beginner
version: 1.0.0
source_type: tutorial
source_reference: "MahdiEdits, «Overlapping Keyframes: Biggest Trick to Smooth Animation», 0:35-2:30"
source_license: analisi di un video pubblico, nessun materiale copiato
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - overlapping-null-chain
related:
  - overlapping-null-chain
  - camera-segue-elemento
  - null-controller-parenting
  - movimento-camera-fluido-senza-arresto
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords:
  - sovrapposti
  - sovrapposizione
  - null
  - genitore
  - parent
  - pausa
  - fluido
  - continuo
  - overlapping
  - keyframes
  - smooth
tags:
  - motion-design
  - after-effects-inspired
  - keyframe
updated: 2026-11-26
---
# Movimento A→B→C con keyframe sovrapposti

## Ricerca · keyframe sovrapposti, movimento da A a B a C senza pausa, il secondo movimento parte prima che finisca il primo, null genitore, movimento fluido continuo · overlapping keyframes null parent no pause smooth motion chain

## 1. Identità della tecnica
`motion-225`. Un oggetto va da A a B e da B a C. Il secondo movimento sta su un genitore e parte mentre il primo è ancora in corso: in B non c'è sosta.

## 2. Obiettivo visivo
Movimenti concatenati che scorrono come uno solo, invece del passo «arriva, si ferma, riparte».

## 5. Riferimenti e provenienza
[Overlapping Keyframes: Biggest Trick to Smooth Animation (MahdiEdits)](https://www.youtube.com/watch?v=jp-XjJGxXHg&t=35s) (0:35-2:30). Osservato:
- 0:40-0:59: la versione amatoriale (keyframe uno dopo l'altro) ha una pausa in B che anche di pochi fotogrammi si percepisce;
- 1:19-1:52: il secondo movimento si crea su un null a cui l'oggetto è parentato;
- 1:35-1:43 e fotogramma a 1:59: il primo keyframe del null è circa a metà tra i due keyframe dell'oggetto;
- 2:07-2:16: confronto affiancato;
- 2:17: si ripete con altri null per movimenti successivi.

Stimato: durate ed easing.

## 7. Principio di animazione
Composizione di trasformazioni annidate con finestre temporali sovrapposte: posizione finale = traslazione del figlio + traslazione del genitore. Dove le finestre si sovrappongono le due velocità si sommano e il percorso diventa una curva.

## 8. Scomposizione temporale
Default 40 fotogrammi: figlio A→B da 0 a 24 (`fineAB` 0,6), genitore B→C da 12 (`inizioSecondo` 0,3, cioè metà del primo) a 39.

## 12. Parametri modificabili
`fineAB`, `inizioSecondo`, `ax`, `ay`, `cx`, `cy`, `easing`, `lato`, `color`, `background`, `durationInFrames`. Varianti: `sequenziale` (inizioSecondo = fineAB: la versione con la pausa, per il confronto) e `diagonale`.

## 13. Limitazioni tecniche
In GSAP due tween sovrapposti sulla stessa proprietà dello stesso elemento non si sommano: il secondo sovrascrive il primo. Per questo il secondo movimento va su un elemento contenitore, che è l'equivalente del null.

## 14-15. Implementazioni
Adapter generici. Specifica: [motion-spec.json](../library/techniques/movimento-sovrapposto-abc/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[overlapping-null-chain]]
### RELATED_TO
- [[overlapping-null-chain]]
- [[camera-segue-elemento]]
- [[null-controller-parenting]]
- [[movimento-camera-fluido-senza-arresto]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto.json](../library/techniques/movimento-sovrapposto-abc/previews/default/confronto.json)

## 18. Test e validazione
| Livello | Controllo | Esito | Data |
|---|---|---|---|
| Specifica | schema e `validation.checks` (`valida.mjs`) | superato | 2026-11-26 |
| Fotogrammi | 3 casi, Remotion contro HyperFrames; SSIM minimo ≥ 0,9999; fogli guardati | superato | 2026-11-26 |
| Video | — | non eseguito (serve approvazione) | — |

Anteprime: [default](../library/techniques/movimento-sovrapposto-abc/previews/default/foglio.jpg) · [sequenziale](../library/techniques/movimento-sovrapposto-abc/previews/sequenziale/foglio.jpg) · [diagonale](../library/techniques/movimento-sovrapposto-abc/previews/diagonale/foglio.jpg).

## 19. Problemi noti
Nessuno rilevato sui fotogrammi. Stato `implemented`: i fogli sono stati guardati, ma il movimento non è stato visto in riproduzione.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-26 | Prima versione, dall'analisi del tutorial (trascrizione e fotogrammi con `eyes`) |

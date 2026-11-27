---
id: motion-259
slug: forma-procedurale-3d
name: Forma 3D creata da zero (nodo, blob, vaso, cristallo)
category: 3d
difficulty: alta
version: 1.0.0
source_type: original
source_reference: "Creazione da zero (richiesta di William, 27/11/2026); studio, luci e materiali dalla ricetta dell'esempio ufficiale HyperFrames «extruded-logo» e da references/types/3d.md"
source_license: originale
status_remotion: not_implemented
status_hyperframes: validated
requires:
  - easing-curves
related:
  - icona-svg-solida-3d
  - testo-3d-volo-camera
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["forma 3d","da zero","procedurale","generata","nodo","torus knot","blob","sfera deformata","vaso","tornio","lathe","cristallo","iridescente","cromo","vetro","oggetto 3d","webgl","three.js","forma","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Forma 3D creata da zero (nodo, blob, vaso, cristallo)

## Ricerca · forma 3d da zero procedurale generata nodo torus knot blob sfera deformata vaso tornio lathe cristallo iridescente cromo vetro oggetto 3d webgl three.js forma 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-259`, categoria 3d. Un oggetto 3D costruito interamente dal codice, senza SVG né modelli: nodo toroidale (p, q), blob che si deforma nel tempo con un rumore liscio, vaso torneato da un profilo (come al tornio) o cristallo sfaccettato. Materiale fisico (cromo, oro, vetro, iridescente...) nello studio a softbox: entra crescendo con rimbalzo e girando, poi ruota lenta e continua così i riflessi scorrono; ombra di contatto e camera in lenta deriva.

## 2. Obiettivo visivo
Un oggetto 3D credibile non ha bisogno di un modello: una geometria generata (nodo, superficie di rotazione, sfera deformata, poliedro) con un materiale fisico e uno studio che lo riflette basta. Il movimento continuo (rotazione lenta, deformazione) fa scorrere i riflessi e lo tiene vivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Forma al 20%, girata di -180° su Y.
- Fine: Forma intera in rotazione lenta e continua (il blob continua a deformarsi).

## 5. Riferimenti e provenienza
Creazione da zero (richiesta di William, 27/11/2026); studio, luci e materiali dalla ricetta dell'esempio ufficiale HyperFrames «extruded-logo» e da references/types/3d.md


## 6. Elementi grafici coinvolti
Scena Three.js ([scena.mjs](../library/techniques/forma-procedurale-3d/scena.mjs)) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.

## 7. Principio di animazione
Un oggetto 3D credibile non ha bisogno di un modello: una geometria generata (nodo, superficie di rotazione, sfera deformata, poliedro) con un materiale fisico e uno studio che lo riflette basta. Il movimento continuo (rotazione lenta, deformazione) fa scorrere i riflessi e lo tiene vivo.

## 8. Scomposizione temporale
Default: 105 fotogrammi a 30 fps (0-104).

## 9. Keyframe e trasformazioni
Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `forma` | enum | "nodo" | Forma |
| `durationInFrames` | integer | 105 | Durata (fotogrammi) |
| `materiale` | enum | "cromo" | Materiale |
| `color` | color | "#e9ecf2" | Colore |
| `dimensione` | number | 640 | Dimensione |
| `p` | integer | 2 | Nodo: giri attorno all'asse (p) |
| `q` | integer | 3 | Nodo: giri attorno al tubo (q) |
| `deformazione` | number | 0.16 | Blob: ampiezza della deformazione |
| `velocita` | number | 1 | Blob: velocità della deformazione |
| `rotazione` | number | 22 | Rotazione continua (gradi al secondo) |
| `durataArrivo` | number | 1.4 | Durata dell'entrata (s) |
| `fov` | number | 26 | Campo visivo |
| `ambiente` | number | 1 | Intensità dell'ambiente riflesso |
| `bagliore` | number | 0 | Bagliore sui punti caldi |
| `coloreControluce` | color | "#fff4e6" | Controluce |
| `alone` | number | 0.09 | Alone di luce dietro (0 = sfondo pieno) |
| `background` | color | "#0c0d12" | Sfondo |

## 13. Limitazioni tecniche
- Richiede WebGL (anteprime con --browser-gpu).
- Il blob ricalcola le normali a ogni fotogramma (48 suddivisioni): pesante per scene lunghe, abbassare le suddivisioni se serve.
- Forme e valori originali (creazione da zero); studio dall'esempio ufficiale HyperFrames «extruded-logo».

## 14. Implementazione Remotion
Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).

## 15. Implementazione HyperFrames
[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek), progetto in `library/techniques/forma-procedurale-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/forma-procedurale-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[icona-svg-solida-3d]]
- [[testo-3d-volo-camera]]
### IMPLEMENTED_IN
- HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blob-iridescente](../library/techniques/forma-procedurale-3d/previews/blob-iridescente/confronto.json)
- [confronto cristallo-vetro](../library/techniques/forma-procedurale-3d/previews/cristallo-vetro/confronto.json)
- [confronto default](../library/techniques/forma-procedurale-3d/previews/default/confronto.json)
- [confronto vaso-oro](../library/techniques/forma-procedurale-3d/previews/vaso-oro/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi disegnati due volte in ordine diverso (determinismo) | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: guardati nodo cromato, blob iridescente, vaso d'oro, cristallo di vetro (il più debole); due passate identiche) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blob-iridescente](../library/techniques/forma-procedurale-3d/previews/blob-iridescente/foglio.jpg) · [cristallo-vetro](../library/techniques/forma-procedurale-3d/previews/cristallo-vetro/foglio.jpg) · [default](../library/techniques/forma-procedurale-3d/previews/default/foglio.jpg) · [vaso-oro](../library/techniques/forma-procedurale-3d/previews/vaso-oro/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-255
slug: testo-3d-volo-camera
name: Testo 3D vero con volo delle lettere e camera
category: 3d
difficulty: alta
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Amin Ameri (testo estruso, anchor a metà spessore), NaughtyyJuan (cromo, ambiente, smussi), jayd3nfx (camera mai ferma); studio, luci e materiali dall'esempio ufficiale HyperFrames «extruded-logo»"
source_license: tecnica ricostruita; nessun materiale dei video incluso; font Archivo Black (SIL OFL 1.1)
status_remotion: not_implemented
status_hyperframes: validated
requires:
  - easing-curves
related:
  - lettere-giro-cambio-parola
  - forma-svg-estrusa-3d
  - char-flip-3d-reveal
  - testo-3d-estruso-illuminazione
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo 3d","3d vero","webgl","three.js","cromo","chrome","estruso","lettere solide","smusso","bevel","camera 3d","orbita","dolly","riflessi","softbox","materiale fisico","oro","vetro","titolo 3d","testo","3d","volo","camera"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Testo 3D vero con volo delle lettere e camera

## Ricerca · testo 3d 3d vero webgl three.js cromo chrome estruso lettere solide smusso bevel camera 3d orbita dolly riflessi softbox materiale fisico oro vetro titolo 3d testo 3d volo camera

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-255`, categoria 3d. Testo 3D vero in WebGL (Three.js): ogni lettera è un solido estruso con smusso, con materiale fisico (cromo, metallo, oro, plastica, vetro), in uno studio a softbox con un pannello a barre dietro la camera: mentre la parola ruota piano le barre scorrono sulle facce (il riflesso del cromo); controluce forte che stacca smussi e bordi, ombra di contatto morbida o pavimento con faro e ombre vere. Le lettere arrivano in volo dalla profondità girando su X attorno al centro del loro spessore, sfalsate; la camera fa un avvicinamento, un'orbita o un dolly laterale senza mai fermarsi; ombra di contatto a terra e bagliore solo sui punti più luminosi.

## 2. Obiettivo visivo
Un testo 3D sembra vero quando ha spessore e smusso reali e quando la luce lo descrive: il cromo si legge per ciò che riflette (softbox e un pannello a barre dietro la camera, che scorre sulle facce mentre la parola ruota), una controluce forte stacca smussi e bordi, un'ombra morbida lo appoggia. Le lettere girano attorno al centro del loro spessore e la camera non si ferma mai.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna lettera visibile: la prima parte dalla profondità.
- Fine: Parola intera, dritta, inquadrata al 78% della larghezza; camera ancora in lento movimento.

## 5. Riferimenti e provenienza
- Smooth 3D Text Morph Animation in After Effects (Amin Ameri) — https://www.youtube.com/watch?v=SXInx1rlxJI&t=30s (0:30–3:30)
- 3D Text Tutorial In After Effects (NaughtyyJuan) — https://www.youtube.com/watch?v=eTThmGkSWXU&t=60s (1:00–9:00)
- Professional 3D CAMERA Movement, larping method (jayd3nfx) — https://www.youtube.com/watch?v=fdGzWXM_UPY&t=510s (8:30–13:30)

In After Effects (dalla fonte):
- Advanced 3D / Cinema 4D: Extrusion Depth, bevel; con Element 3D: bevel e Bevel Back Side
- Anchor point a metà profondità (vista Top) per ogni lettera
- Materiale cromo: ambiente (environment) non troppo scuro, poche luci, perché il cromo riflette l'ambiente
- Ambient Occlusion, multisampling per bordi puliti (solo in export)
- Camera grandangolare e movimento continuo (curva lineare in aggiunta)
- Lettere sfalsate di 1-3 frame, giro su X con overshoot

## 6. Elementi grafici coinvolti
Scena Three.js ([scena.mjs](../library/techniques/testo-3d-volo-camera/scena.mjs)) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.

## 7. Principio di animazione
Un testo 3D sembra vero quando ha spessore e smusso reali e quando la luce lo descrive: il cromo si legge per ciò che riflette (softbox e un pannello a barre dietro la camera, che scorre sulle facce mentre la parola ruota), una controluce forte stacca smussi e bordi, un'ombra morbida lo appoggia. Le lettere girano attorno al centro del loro spessore e la camera non si ferma mai.

## 8. Scomposizione temporale
Default: 120 fotogrammi a 30 fps (0-119).

## 9. Keyframe e trasformazioni
Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "MOTION" | Testo |
| `durationInFrames` | integer | 120 | Durata (fotogrammi) |
| `materiale` | enum | "cromo" | Materiale della faccia |
| `color` | color | "#e9ecf2" | Colore della faccia |
| `coloreFianco` | color | "#c9ced8" | Colore del fianco |
| `fontSize` | number | 200 | Dimensione delle lettere |
| `spessore` | number | 80 | Spessore (estrusione) |
| `smusso` | number | 10 | Smusso |
| `staggerFrames` | integer | 3 | Ritardo tra lettere (fotogrammi) |
| `durataArrivo` | number | 1.1 | Durata del volo di ogni lettera (s) |
| `profondita` | number | 1400 | Distanza di partenza in profondità |
| `giro` | number | 110 | Giro su X durante il volo (gradi) |
| `movimentoCamera` | enum | "avvicinamento" | Movimento di camera |
| `fov` | number | 26 | Campo visivo (basso = teleobiettivo, alto = grandangolo) |
| `ambiente` | number | 1 | Intensità dell'ambiente riflesso |
| `scorrimentoRiflessi` | number | 1 | Rotazione lenta della parola (riflessi che scorrono) |
| `bagliore` | number | 0 | Bagliore sui punti più luminosi |
| `coloreControluce` | color | "#fff4e6" | Controluce e striscia dietro |
| `seme` | integer | 7 | Seme delle traiettorie |
| `colorePavimento` | color | "#2a2c33" | Colore del pavimento (sfuma nello sfondo) |
| `alone` | number | 0.09 | Alone di luce dietro (0 = sfondo pieno) |
| `pavimento` | boolean | false | Pavimento con faro e ombre vere (invece dell'ombra di contatto) |
| `background` | color | "#0c0d12" | Sfondo |

## 13. Limitazioni tecniche
- Richiede WebGL: anteprime con --browser-gpu (anteprime.mjs lo passa già).
- Ogni fotogramma dipende solo da t (aggiorna): il controllo di determinismo delle anteprime disegna i fotogrammi due volte in ordine diverso.
- Font: Archivo Black (OFL), convertito con scripts/font-3d.mjs; altri font si convertono allo stesso modo.
- Studio, luci e materiali dalla ricetta dell'esempio ufficiale HyperFrames «extruded-logo» (softbox + pannello a barre dietro la camera, controluce 5, chiave 1,4, cromo e9ecf2 ruvidità 0,16); volo e camera stimati; principi da Amin Ameri (anchor a metà spessore) e jayd3nfx (camera mai ferma).

## 14. Implementazione Remotion
Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).

## 15. Implementazione HyperFrames
[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek), progetto in `library/techniques/testo-3d-volo-camera/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/testo-3d-volo-camera/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[lettere-giro-cambio-parola]]
- [[forma-svg-estrusa-3d]]
- [[char-flip-3d-reveal]]
- [[testo-3d-estruso-illuminazione]]
### IMPLEMENTED_IN
- HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cromo-orbita](../library/techniques/testo-3d-volo-camera/previews/cromo-orbita/confronto.json)
- [confronto default](../library/techniques/testo-3d-volo-camera/previews/default/confronto.json)
- [confronto plastica-pavimento](../library/techniques/testo-3d-volo-camera/previews/plastica-pavimento/confronto.json)
- [confronto vetro-dolly](../library/techniques/testo-3d-volo-camera/previews/vetro-dolly/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi disegnati due volte in ordine diverso (determinismo) | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fotogrammi a piena risoluzione guardati (cromo, cromo in orbita, vetro, plastica con pavimento): lettere solide con smusso, riflessi a barre, ombra di contatto; due passate identiche. Il pavimento resta da rifinire) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cromo-orbita](../library/techniques/testo-3d-volo-camera/previews/cromo-orbita/foglio.jpg) · [default](../library/techniques/testo-3d-volo-camera/previews/default/foglio.jpg) · [plastica-pavimento](../library/techniques/testo-3d-volo-camera/previews/plastica-pavimento/foglio.jpg) · [vetro-dolly](../library/techniques/testo-3d-volo-camera/previews/vetro-dolly/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

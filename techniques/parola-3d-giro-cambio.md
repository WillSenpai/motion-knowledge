---
id: motion-257
slug: parola-3d-giro-cambio
name: Parola 3D vera che gira e diventa un'altra
category: 3d
difficulty: alta
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "Amin Ameri: Smooth 3D Text Morph Animation in After Effects (No Plugins); studio dall'esempio ufficiale HyperFrames «extruded-logo»"
source_license: tecnica ricostruita; font Archivo Black (SIL OFL 1.1)
status_remotion: not_implemented
status_hyperframes: validated
requires:
  - easing-curves
related:
  - lettere-giro-cambio-parola
  - testo-3d-volo-camera
  - char-flip-3d-reveal
  - text-swap-crossfade
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["morph 3d","parola che cambia","lettere che girano","cambio parola 3d","text morph","lettere solide","flip 3d","giro","di taglio","webgl","three.js","cromo","parola","3d","cambio"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Parola 3D vera che gira e diventa un'altra

## Ricerca · morph 3d parola che cambia lettere che girano cambio parola 3d text morph lettere solide flip 3d giro di taglio webgl three.js cromo parola 3d cambio

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-257`, categoria 3d. Il morph «VIBES → GOOD» di Amin Ameri con lettere solide vere in WebGL: ogni lettera, estrusa con smusso e materiale fisico, fa un giro su X attorno al centro del suo spessore (anticipazione all'indietro, accelerazione, sovraccarico e assestamento); nell'istante in cui è di taglio la lettera vecchia si spegne e si accende quella nuova, così il cambio è invisibile. Durante il giro la lettera avanza verso la camera e torna; le lettere sono sfalsate; la parola oscilla piano e i riflessi dello studio scorrono sulle facce.

## 2. Obiettivo visivo
La lettera cambia carattere nell'istante in cui, girando, si vede solo di taglio: il cambio è invisibile. Anticipazione, accelerazione, sovraccarico e spinta verso la camera rendono il giro vivo; con lettere solide il fianco e lo smusso si vedono mentre girano.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parola di partenza dritta e ferma (solo la deriva della camera).
- Fine: Parola d'arrivo dritta, alla distanza iniziale.

## 5. Riferimenti e provenienza
- Smooth 3D Text Morph Animation in After Effects (Amin Ameri) — https://www.youtube.com/watch?v=SXInx1rlxJI&t=160s (2:40–11:30)

In After Effects (dalla fonte):
- Una lettera per livello, estrusa (Advanced 3D, Extrusion 120), anchor al centro della profondità
- Rotazione X di un giro: curva 20/85 e 90/40, keyframe centrale continuo a velocità 35
- Anticipazione −9° (40/60), sovraccarico +9° in 10 frame
- Position Z +250 px durante il giro (20/80), poi Time Reverse Keyframes
- Source Text keyframato nel fotogramma di taglio
- Lettere sfalsate di 1 frame

## 6. Elementi grafici coinvolti
Scena Three.js ([scena.mjs](../library/techniques/parola-3d-giro-cambio/scena.mjs)) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.

## 7. Principio di animazione
La lettera cambia carattere nell'istante in cui, girando, si vede solo di taglio: il cambio è invisibile. Anticipazione, accelerazione, sovraccarico e spinta verso la camera rendono il giro vivo; con lettere solide il fianco e lo smusso si vedono mentre girano.

## 8. Scomposizione temporale
Default: 75 fotogrammi a 30 fps (0-74).

## 9. Keyframe e trasformazioni
Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `parola1` | string | "VIBES" | Parola di partenza |
| `parola2` | string | "GOOD" | Parola d'arrivo |
| `durationInFrames` | integer | 75 | Durata (fotogrammi) |
| `inizio` | number | 0.3 | Inizio del giro (s) |
| `durataGiro` | number | 1.1 | Durata del giro di ogni lettera (s) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `anticipazione` | number | 12 | Anticipazione e sovraccarico (gradi) |
| `spinta` | number | 180 | Spinta verso la camera durante il giro |
| `materiale` | enum | "cromo" | Materiale |
| `color` | color | "#e9ecf2" | Colore della faccia |
| `coloreFianco` | color | "#c9ced8" | Colore del fianco |
| `fontSize` | number | 200 | Dimensione delle lettere |
| `spessore` | number | 80 | Spessore (estrusione) |
| `smusso` | number | 10 | Smusso |
| `fov` | number | 26 | Campo visivo |
| `ambiente` | number | 1 | Intensità dell'ambiente riflesso |
| `bagliore` | number | 0 | Bagliore sui punti caldi |
| `coloreControluce` | color | "#fff4e6" | Controluce |
| `alone` | number | 0.09 | Alone di luce dietro (0 = sfondo pieno) |
| `background` | color | "#0c0d12" | Sfondo |

## 13. Limitazioni tecniche
- Richiede WebGL (anteprime con --browser-gpu).
- Il cambio avviene a 90° esatti, quando la lettera non mostra la faccia: è il Source Text keyframato nel fotogramma di taglio del tutorial. Con lunghezze diverse le lettere in più compaiono o spariscono nello stesso istante.
- Anticipazione, spinta e sfalsamento dal tutorial di Amin Ameri (9°, 250 px, 1 frame), qui un po' più ampi per il 9:16; studio dall'esempio ufficiale HyperFrames «extruded-logo».

## 14. Implementazione Remotion
Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).

## 15. Implementazione HyperFrames
[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek), progetto in `library/techniques/parola-3d-giro-cambio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/parola-3d-giro-cambio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[lettere-giro-cambio-parola]]
- [[testo-3d-volo-camera]]
- [[char-flip-3d-reveal]]
- [[text-swap-crossfade]]
### IMPLEMENTED_IN
- HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/parola-3d-giro-cambio/previews/default/confronto.json)
- [confronto piatto-3d](../library/techniques/parola-3d-giro-cambio/previews/piatto-3d/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi disegnati due volte in ordine diverso (determinismo) | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: guardata la sequenza PIATTO → IN 3D. (8 fotogrammi): cambio invisibile di taglio, fianco visibile durante il giro; due passate identiche) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/parola-3d-giro-cambio/previews/default/foglio.jpg) · [piatto-3d](../library/techniques/parola-3d-giro-cambio/previews/piatto-3d/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

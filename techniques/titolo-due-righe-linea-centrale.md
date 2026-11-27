---
id: motion-242
slug: titolo-due-righe-linea-centrale
name: Titolo su due righe che nascono dalla linea centrale
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «titolo-due-righe-linea-centrale»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related:
  - tracking-collapse-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["titolo","due","righe","che","nascono","dalla","linea","centrale","due righe","linea centrale","metà","salgono","scendono","matte","split","tracking"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Titolo su due righe che nascono dalla linea centrale

## Ricerca · titolo due righe che nascono dalla linea centrale due righe linea centrale metà salgono scendono matte split tracking

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-242`, categoria testo. Due parole nascono dalla linea orizzontale centrale, ognuna visibile solo nella sua metà: la riga alta sale da sotto la linea, la bassa scende da sopra, aprendosi dal tracking compresso; la seconda parte 15 fotogrammi dopo. Zoom 100 → 90% e skew -8. Uscita = stessa animazione al contrario.

## 2. Obiettivo visivo
Due parole sopra e sotto la linea orizzontale centrale, ciascuna visibile solo nella sua metà: la riga alta sale dal basso (Y 120) e la bassa scende dall'alto (Y -120) con tracking -100 e Start 0 → 100% in 2 s a picco centrale, la seconda sfasata di 15 frame; zoom 100 → 90%, skew -8; uscita = stessa animazione al contrario.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fase in: entrambe le righe nascoste oltre la linea centrale.
- Fine: Fase in: le due righe a riposo attaccate alla linea centrale, scala 90%.

## 5. Riferimenti e provenienza
- Animated Title Tutorial in After Effects | Text Animation (smertimba-testi) — https://www.youtube.com/watch?v=v8NIICaq51I&t=0s (0:00–6:45)

In After Effects (dalla fonte):
- Due parole sopra/sotto la linea centrale
- Rettangolo metà inferiore nascosto, Set Matte su entrambi (invert per la prima)
- Animator: Position 120 (prima), -120 (seconda), Tracking -100
- Start 0 → 100% in 2 s, F9 maniglie all'interno, seconda +15 f
- Null scala 100 → 90 (1:15 → 3:15)
- Transform skew -8
- Precomp, trim, duplicato con Time Reverse Layer per l'uscita

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `zoom` (group, dentro `frame`)
- `skew` (group, dentro `zoom`)
- `metaAlta` (group, dentro `skew`)
- `boxAlto` (group, dentro `metaAlta`)
- `alta` (text-split, dentro `boxAlto`)
- `metaBassa` (group, dentro `skew`)
- `boxBasso` (group, dentro `metaBassa`)
- `bassa` (text-split, dentro `boxBasso`)

## 7. Principio di animazione
Due parole sopra e sotto la linea orizzontale centrale, ciascuna visibile solo nella sua metà: la riga alta sale dal basso (Y 120) e la bassa scende dall'alto (Y -120) con tracking -100 e Start 0 → 100% in 2 s a picco centrale, la seconda sfasata di 15 frame; zoom 100 → 90%, skew -8; uscita = stessa animazione al contrario.

## 8. Scomposizione temporale
Default: 105 fotogrammi a 30 fps (0-104).

## 9. Keyframe e trasformazioni
- `alta.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.506` → [`0`, `0`] (`easing`)
- `bassa.translate` (stagger): t=`0` → [`0`, `salita`]; t=`0.169` → [`0`, `salita`]; t=`0.674` → [`0`, `0`] (`easing`)
- `zoom.scale`: t=`0` → `1`; t=`0.433` → `1`; t=`1` → `scalaFinale` (`power2.inOut`)

## 10. Curve di easing
- `easing`: power4.inOut (alternative: expo.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `rigaAlta` | string | "MOTION" | Riga alta |
| `rigaBassa` | string | "DESIGN" | Riga bassa |
| `durationInFrames` | integer | 105 | Durata (fotogrammi) |
| `staggerFrames` | integer | 3 | Ritardo tra lettere (fotogrammi) |
| `salita` | number | 120 | Distanza di partenza dalla posizione finale (px) |
| `compressione` | number | 18 | Tracking iniziale (px per lettera) |
| `skew` | number | -8 | Inclinazione (gradi) |
| `scalaFinale` | number | 0.9 | Scala finale |
| `easing` | easing | "power4.inOut" | Curva delle lettere |
| `fase` | enum | "in" | Fase: entrata o uscita (inverso temporale) |
| `coloreSecondo` | color | "#ff7a29" | Colore della riga bassa |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Set Matte reso con due gruppi a tutto quadro con clip-path statico sulla metà alta e bassa.
- Interlinea 0,9 (alta) e 0,75 (bassa): le maiuscole restano a pochi px dalla linea a 170 px. Usare maiuscole senza accenti né discendenti.
- Con D = 105, parole di 6 lettere e stagger 3: riga alta 0-60, riga bassa 15-75, zoom 45-104. Con lunghezze diverse gli istanti si spostano di qualche fotogramma.
- salita ≤ circa 0,75 × fontSize per nascondere del tutto le righe all'inizio (120 px dal tutorial). Compressione 18 px per lettera ≈ Tracking -100 (stimato). Curve «picco centrale» = power4.inOut.
- L'uscita è l'inverso temporale con easing specchiato (Time Reverse Layer).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `titolo-due-righe-linea-centrale`, `titolo-due-righe-linea-centrale--parole`, `titolo-due-righe-linea-centrale--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/titolo-due-righe-linea-centrale/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/titolo-due-righe-linea-centrale/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### RELATED_TO
- [[tracking-collapse-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/titolo-due-righe-linea-centrale/previews/default/confronto.json)
- [confronto parole](../library/techniques/titolo-due-righe-linea-centrale/previews/parole/confronto.json)
- [confronto uscita](../library/techniques/titolo-due-righe-linea-centrale/previews/uscita/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9956 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; MOTION sale e DESIGN scende dalla linea centrale, con skew) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/titolo-due-righe-linea-centrale/previews/default/foglio.jpg) · [parole](../library/techniques/titolo-due-righe-linea-centrale/previews/parole/foglio.jpg) · [uscita](../library/techniques/titolo-due-righe-linea-centrale/previews/uscita/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

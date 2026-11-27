---
id: motion-120
slug: mask-path-animation
name: Maschera animata sul path
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «mask-path-animation»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["maschera","animata","sul","path","mask","animation"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Maschera animata sul path

## Ricerca · maschera animata sul path mask animation

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-120`, categoria forma. Tre poster rettangolari affiancati vengono rivelati da una maschera rettangolare i cui bordi si spostano, ciascuna in tempi diversi: l'altezza visibile cresce dal basso verso l'alto con curva a picco al centro (mid graph), così i poster compaiono uno dopo l'altro. Equivale a keyframare il Mask Path di un rettangolo spostandone i punti.

## 2. Obiettivo visivo
Il Mask Path viene keyframato spostando i punti, in modo fluido o a scatti con hold keyframe, per far cambiare proporzioni o rivelare più elementi in tempi diversi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Maschere chiuse: nessun poster visibile.
- Fine: Maschere aperte: i tre poster sono interi.

## 5. Riferimenti e provenienza
- Your animations don't feel smooth? Watch This. (bart-vfx) — https://www.youtube.com/watch?v=DZ8wARtYT1A&t=127s (2:07–3:10)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=112s (1:52–3:19)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=x25TWuXAn1E&t=801s (13:21–14:39)

In After Effects (dalla fonte):
- Mask: tasto M per il keyframe di Mask Path
- Selezionare i punti e usare Ctrl+T per deformare
- Trascinare i punti in basso o in alto per cambiare le proporzioni
- Applicare il grafico a campana (mid graph) a tutti i keyframe
- Scalare il poster a circa 33%.
- Con lo strumento rettangolo, creare una maschera per ogni personaggio, duplicando il livello con Ctrl+D e spostando la maschera.
- Ricentrare il punto di ancoraggio dei livelli selezionati.
- Creare keyframe di Mask Path per ciascun livello e accorciare le maschere in tempi diversi.
- Selezionare tutti i layer e premere M, collegare Mask Path al livello superiore
- Spostare i punti della maschera e attivare Toggle Hold Keyframe per i salti netti

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riga` (group, dentro `frame`)
- `posterA` (shape, dentro `riga`)
- `letteraA` (text, dentro `posterA`)
- `posterB` (shape, dentro `riga`)
- `letteraB` (text, dentro `posterB`)
- `posterC` (shape, dentro `riga`)
- `letteraC` (text, dentro `posterC`)

## 7. Principio di animazione
Il Mask Path viene keyframato spostando i punti, in modo fluido o a scatti con hold keyframe, per far cambiare proporzioni o rivelare più elementi in tempi diversi.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `posterA.clip`: t=`0` → [`100`, `0`, `0`, `0`]; t=`inizioA` → [`100`, `0`, `0`, `0`]; t=`fineA` → [`0`, `0`, `0`, `0`] (`easing`); t=`1` → [`0`, `0`, `0`, `0`]
- `posterB.clip`: t=`0` → [`100`, `0`, `0`, `0`]; t=`inizioB` → [`100`, `0`, `0`, `0`]; t=`fineB` → [`0`, `0`, `0`, `0`] (`easing`); t=`1` → [`0`, `0`, `0`, `0`]
- `posterC.clip`: t=`0` → [`100`, `0`, `0`, `0`]; t=`inizioC` → [`100`, `0`, `0`, `0`]; t=`fineC` → [`0`, `0`, `0`, `0`] (`easing`); t=`1` → [`0`, `0`, `0`, `0`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `inizioA` | number | 0.05 | Inizio della maschera A (frazione) |
| `fineA` | number | 0.5 | Fine della maschera A (frazione) |
| `inizioB` | number | 0.2 | Inizio della maschera B (frazione) |
| `fineB` | number | 0.65 | Fine della maschera B (frazione) |
| `inizioC` | number | 0.35 | Inizio della maschera C (frazione) |
| `fineC` | number | 0.8 | Fine della maschera C (frazione) |
| `easing` | easing | "power2.inOut" | Easing (picco al centro, come il mid graph) |
| `larghezza` | number | 300 | Larghezza di ogni poster (px) |
| `altezza` | number | 700 | Altezza di ogni poster (px) |
| `spazio` | number | 30 | Spazio tra i poster (px) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Le maschere sono rettangolari (clip inset: alto, destra, basso, sinistra in %): è un Mask Path con quattro punti che si muovono insieme. Una maschera a forma libera, o con punti che si spostano indipendentemente, non è esprimibile.
- Toggle Hold Keyframe (salti netti) e Time Reverse Keyframes (nascondere il soggetto) non sono modellati: per nascondere, scambiare i valori dei keyframe.
- Scala del poster al 33% dal video (qui i poster sono già in dimensione di composizione); tempi sfasati delle tre maschere, colori e lettere sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `mask-path-animation`, `mask-path-animation--alti`, `mask-path-animation--sfasati-stretti`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/mask-path-animation/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/mask-path-animation/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto alti](../library/techniques/mask-path-animation/previews/alti/confronto.json)
- [confronto default](../library/techniques/mask-path-animation/previews/default/confronto.json)
- [confronto sfasati-stretti](../library/techniques/mask-path-animation/previews/sfasati-stretti/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9967 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [alti](../library/techniques/mask-path-animation/previews/alti/foglio.jpg) · [default](../library/techniques/mask-path-animation/previews/default/foglio.jpg) · [sfasati-stretti](../library/techniques/mask-path-animation/previews/sfasati-stretti/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

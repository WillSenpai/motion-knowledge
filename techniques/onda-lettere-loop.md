---
id: motion-239
slug: onda-lettere-loop
name: Onda continua che attraversa le lettere
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «onda-lettere-loop»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["onda","continua","che","attraversa","lettere","loop","continuo","ondeggia","wave","infinito","bounce loop"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Onda continua che attraversa le lettere

## Ricerca · onda continua che attraversa lettere loop continuo ondeggia wave infinito bounce loop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-239`, categoria testo. Un'onda attraversa la parola: ogni lettera sale e ridiscende con un rilievo morbido di 1 s, sfasata rispetto alla precedente. Equivale a un animatore Position Y con range selector Shape Smooth, Offset da -100% a +100%, duplicato e sfasato di 1 s con loopOut. Qui quattro rilievi consecutivi per lettera.

## 2. Obiettivo visivo
Animatore di posizione Y -50/-100 con range Shape Smooth che scorre da -100% a +100% in 2 s, un secondo uguale sfasato di 1 s, loopOut su entrambi: un'onda (o un rimbalzo) attraversa la parola all'infinito.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Parola ferma sulla linea di base.
- Fine: Parola ferma sulla linea di base: l'onda è uscita dall'ultima lettera.

## 5. Riferimenti e provenienza
- Make Text Bounce Infinitely With This Trick in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=NDJgK1bJq04&t=0s (0:00–1:25)

In After Effects (dalla fonte):
- Animate > Position Y -50 o -100
- Offset -100 → 100 in 2 s
- Shape Smooth
- Ctrl+D, animator 2 keyframe +1 s
- loopOut() su entrambi gli offset

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Animatore di posizione Y -50/-100 con range Shape Smooth che scorre da -100% a +100% in 2 s, un secondo uguale sfasato di 1 s, loopOut su entrambi: un'onda (o un rimbalzo) attraversa la parola all'infinito.

## 8. Scomposizione temporale
Default: 145 fotogrammi a 30 fps (0-144).

## 9. Keyframe e trasformazioni
- `chars.translate` (stagger): t=`0` → [`0`, `0`]; t=`0.125` → [`0`, `ampiezza`] (`easingSalita`); t=`0.25` → [`0`, `0`] (`easingDiscesa`); t=`0.375` → [`0`, `ampiezza`] (`easingSalita`); t=`0.5` → [`0`, `0`] (`easingDiscesa`); t=`0.625` → [`0`, `ampiezza`] (`easingSalita`); t=`0.75` → [`0`, `0`] (`easingDiscesa`); t=`0.875` → [`0`, `ampiezza`] (`easingSalita`); t=`1` → [`0`, `0`] (`easingDiscesa`)

## 10. Curve di easing
- `easingSalita`: sine.inOut (alternative: power2.out)
- `easingDiscesa`: sine.inOut (alternative: power2.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "WAVES" | Testo |
| `durationInFrames` | integer | 145 | Durata (fotogrammi) |
| `staggerFrames` | integer | 6 | Ritardo di fase tra lettere (fotogrammi) |
| `ampiezza` | number | 50 | Altezza dell'onda (px) |
| `easingSalita` | easing | "sine.inOut" | Curva di salita |
| `easingDiscesa` | easing | "sine.inOut" | Curva di discesa |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 180 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Il motore non ha loopOut: la spec contiene 4 rilievi per lettera; l'onda entra dalla prima lettera ed esce dall'ultima. Per un tratto più lungo si ripete il clip (inizio e fine sono a riposo).
- Periodo di un rilievo = (durationInFrames - staggerFrames × (lettere - 1) - 1) / 4 fotogrammi: con i default (5 lettere) 30 fotogrammi = 1 s. Con un testo di lunghezza diversa ricalcolare la durata: 121 + staggerFrames × (lettere - 1).
- staggerFrames 6 = 1 s diviso per il numero di lettere (stimato). Ampiezza 50 px dal tutorial (50 o 100); Shape Smooth reso con sine.inOut (approssimazione).
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `onda-lettere-loop`, `onda-lettere-loop--ampia`, `onda-lettere-loop--rimbalzo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/onda-lettere-loop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/onda-lettere-loop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto ampia](../library/techniques/onda-lettere-loop/previews/ampia/confronto.json)
- [confronto default](../library/techniques/onda-lettere-loop/previews/default/confronto.json)
- [confronto rimbalzo](../library/techniques/onda-lettere-loop/previews/rimbalzo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; un'onda continua attraversa WAVES) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [ampia](../library/techniques/onda-lettere-loop/previews/ampia/foglio.jpg) · [default](../library/techniques/onda-lettere-loop/previews/default/foglio.jpg) · [rimbalzo](../library/techniques/onda-lettere-loop/previews/rimbalzo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

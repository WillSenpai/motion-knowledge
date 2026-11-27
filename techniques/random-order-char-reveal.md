---
id: motion-235
slug: random-order-char-reveal
name: Lettere in ordine casuale (dissolvenza in e out)
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 2 video (voce di catalogo «random-order-char-reveal»)"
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
keywords: ["lettere","ordine","casuale","dissolvenza","out","random","order","char","reveal","ordine casuale","compaiono a caso","randomize order","seed","fade in fade out"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere in ordine casuale (dissolvenza in e out)

## Ricerca · lettere ordine casuale dissolvenza out random order char reveal ordine casuale compaiono a caso randomize order seed fade in fade out

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-235`, categoria testo. Le lettere compaiono in ordine casuale salendo dal basso e, dopo una pausa, svaniscono in un altro ordine casuale. Equivale a un range selector con Ramp Up, Ease 50/50 e Randomize Order, più un secondo animatore Ramp Down con Random Seed diverso.

## 2. Obiettivo visivo
Rampa con Ease 50/50 e Randomize Order: le lettere compaiono (anche salendo dal basso) in ordine casuale, il Random Seed cambia l'ordine; un animatore duplicato con Ramp Down e seed diverso, sfasato di circa 2 s, le fa svanire in un altro ordine casuale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere invisibili e abbassate di `salita` px.
- Fine: Lettere svanite (colore uguale allo sfondo).

## 5. Riferimenti e provenienza
- Smooth Randomized Text Animation in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=0G3NjWK_mDU&t=0s (0:00–1:00)
- Smooth Text Fade Animation in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=LfsQU7O6NYE&t=0s (0:00–1:15)

In After Effects (dalla fonte):
- Position Y +, opacità 0%
- Offset -100% → 100% in qualche secondo
- Ramp Up, Ease High 50%, Ease Low 50%
- Randomize Order on, Random Seed
- Motion blur
- Animate > Opacity 0%
- Offset -100% → 100%
- Ramp Up, Ease 50/50, Randomize Order
- Ctrl+D, Animator 2: Ramp Down, Random Seed ≠ 0
- Keyframe animator 2 spostati a ~2 s

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Rampa con Ease 50/50 e Randomize Order: le lettere compaiono (anche salendo dal basso) in ordine casuale, il Random Seed cambia l'ordine; un animatore duplicato con Ramp Down e seed diverso, sfasato di circa 2 s, le fa svanire in un altro ordine casuale.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `chars.opacity` (stagger): t=`0` → `0`; t=`fineEntrata` → `1` (`easing`)
- `chars.translate` (stagger): t=`0` → [`0`, `salita`]; t=`fineEntrata` → [`0`, `0`] (`easing`)
- `chars.color` (stagger): t=`0` → `color`; t=`inizioUscita` → `color`; t=`1` → `background` (`easing`)

## 10. Curve di easing
- `easing`: sine.inOut (alternative: power2.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "RANDOM ORDER" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `salita` | number | 80 | Spostamento iniziale in Y (px) |
| `fineEntrata` | number | 0.22 | Fine entrata di ogni lettera (0-1) |
| `inizioUscita` | number | 0.8 | Inizio uscita di ogni lettera (0-1) |
| `easing` | easing | "sine.inOut" | Curva (Ease 50/50) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 100 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- L'uscita porta il colore della lettera a quello dello sfondo (seconda proprietà, per avere un ordine casuale diverso dall'entrata): richiede uno sfondo a tinta unita.
- Durata, stagger, spostamento, tempi e semi sono stimati; Ease 50/50 (resa sine.inOut) e uscita a circa 2 s vengono dal tutorial.
- L'ordine casuale dipende dal seme del motore, non coincide con quello di After Effects. Motion blur non modellato.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.
- Semi fissi nelle tracce (entrata 1, uscita 7): lo schema accetta solo numeri, per cambiare ordine si modifica il campo seed.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `random-order-char-reveal`, `random-order-char-reveal--lento-a-cascata`, `random-order-char-reveal--solo-dissolvenza`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/random-order-char-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/random-order-char-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/random-order-char-reveal/previews/default/confronto.json)
- [confronto lento-a-cascata](../library/techniques/random-order-char-reveal/previews/lento-a-cascata/confronto.json)
- [confronto solo-dissolvenza](../library/techniques/random-order-char-reveal/previews/solo-dissolvenza/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; lettere che salgono in ordine casuale e poi svaniscono in un altro ordine) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/random-order-char-reveal/previews/default/foglio.jpg) · [lento-a-cascata](../library/techniques/random-order-char-reveal/previews/lento-a-cascata/foglio.jpg) · [solo-dissolvenza](../library/techniques/random-order-char-reveal/previews/solo-dissolvenza/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

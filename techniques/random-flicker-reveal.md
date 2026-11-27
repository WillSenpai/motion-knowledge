---
id: motion-236
slug: random-flicker-reveal
name: Lampi casuali delle lettere (flicker reveal)
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 2 video (voce di catalogo «random-flicker-reveal»)"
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
keywords: ["lampi","casuali","delle","lettere","flicker","reveal","random","lampeggio","sfarfallio","neon","contorno","glow","bagliore","scatti","casuale"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lampi casuali delle lettere (flicker reveal)

## Ricerca · lampi casuali delle lettere flicker reveal random lampeggio sfarfallio neon contorno glow bagliore scatti casuale

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-236`, categoria testo. Le lettere si accendono a scatti, in ordine casuale, lampeggiando prima di restare accese; sopra, una copia a solo contorno lampeggia con un ordine diverso, con un doppio bagliore. Resa di Opacity 0, Smoothness 0%, Randomize Order, Start 0-100% e Random Seed animato di After Effects.

## 2. Obiettivo visivo
Opacità 0, Smoothness 0%, Randomize Order, Start 0 → 100% e Random Seed 0 → 25/50 in 1 s: le lettere si accendono a scatti in ordine casuale e cambiante. Variante: copia solo contorno (stroke 1 px) con seed diverso sopra la piena, e due Glow (default + raggio 500).

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna lettera visibile.
- Fine: Parola accesa con contorno e bagliore.

## 5. Riferimenti e provenienza
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=85s (1:25–2:00)
- Flicker Text Animation Tutorial in After Effects | Flickering Text Effect (smertimba-testi) — https://www.youtube.com/watch?v=leryJQre62o&t=0s (0:00–3:50)

In After Effects (dalla fonte):
- Opacity 0
- Smoothness 0, Randomize Order
- Start 0 → 100%, Random Seed 0 → 50 in 1 s
- Animate > Opacity 0
- Start 0 → 100% in 1 s
- Randomize Order, Random Seed 0 → 25
- Smoothness 0%
- Ctrl+D: copia No Fill, stroke 1 px bianco, seed spostato a 50
- Adjustment layer Glow + Glow radius 500

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bagliore` (group, dentro `frame`)
- `livelloPieno` (group, dentro `bagliore`)
- `pieno` (text-split, dentro `livelloPieno`)
- `livelloContorno` (group, dentro `bagliore`)
- `contorno` (text-split, dentro `livelloContorno`)

## 7. Principio di animazione
Opacità 0, Smoothness 0%, Randomize Order, Start 0 → 100% e Random Seed 0 → 25/50 in 1 s: le lettere si accendono a scatti in ordine casuale e cambiante. Variante: copia solo contorno (stroke 1 px) con seed diverso sopra la piena, e due Glow (default + raggio 500).

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `pieno.opacity` (stagger): t=`0` → `0`; t=`0.15` → `0`; t=`0.15` → `1`; t=`0.3` → `1`; t=`0.3` → `0`; t=`0.5` → `0`; t=`0.5` → `1`; t=`0.65` → `1`; t=`0.65` → `0`; t=`0.8` → `0`; t=`0.8` → `1`
- `contorno.opacity` (stagger): t=`0` → `0`; t=`0.15` → `0`; t=`0.15` → `1`; t=`0.3` → `1`; t=`0.3` → `0`; t=`0.5` → `0`; t=`0.5` → `1`; t=`0.65` → `1`; t=`0.65` → `0`; t=`0.8` → `0`; t=`0.8` → `1`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FLICKER" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `staggerFrames` | integer | 1 | Ritardo tra lettere (fotogrammi) |
| `spessore` | number | 1 | Spessore del contorno (px) |
| `coloreContorno` | color | "#ffffff" | Colore del contorno |
| `coloreGlow` | color | "#9fd0ff" | Colore del bagliore |
| `glow` | number | 12 | Raggio del primo bagliore (px) |
| `glow2` | number | 70 | Raggio del secondo bagliore (px) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#07090d" | Sfondo |

## 13. Limitazioni tecniche
- Il Random Seed animato (0-25/50) non esiste nel motore: l'ordine è fisso per seme e ogni lettera lampeggia con scatti scritti a keyframe (Smoothness 0%).
- Durata 1 s, semi 25 e 50 e contorno 1 px vengono dal tutorial; tempi degli scatti, stagger e raggi del bagliore sono stimati (il raggio 500 del Glow di After Effects non equivale al raggio di drop-shadow).
- I due Glow sono due drop-shadow in sequenza.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.
- Semi fissi nelle tracce (pieno 25, contorno 50): lo schema accetta solo numeri, per cambiare ordine si modifica il campo seed.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `random-flicker-reveal`, `random-flicker-reveal--neon-caldo`, `random-flicker-reveal--senza-contorno`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/random-flicker-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/random-flicker-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/random-flicker-reveal/previews/default/confronto.json)
- [confronto neon-caldo](../library/techniques/random-flicker-reveal/previews/neon-caldo/confronto.json)
- [confronto senza-contorno](../library/techniques/random-flicker-reveal/previews/senza-contorno/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9960 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: fogli guardati prima e dopo la correzione dell'adapter (fromTo): ora scatti netti uguali nei due motori, lettere piene e contorni mescolati con bagliore) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/random-flicker-reveal/previews/default/foglio.jpg) · [neon-caldo](../library/techniques/random-flicker-reveal/previews/neon-caldo/foglio.jpg) · [senza-contorno](../library/techniques/random-flicker-reveal/previews/senza-contorno/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

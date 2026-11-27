---
id: motion-178
slug: wave-warp-sfondo
name: Sfondo con Wave Warp
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «wave-warp-sfondo»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["sfondo","con","wave","warp"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Sfondo con Wave Warp

## Ricerca · sfondo con wave warp

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-178`, categoria effetto. Sfondo verde a fasce che si deforma in onde sempre più ampie, mentre un ritaglio rettangolare (la maschera del tutorial) lo scopre dal basso: Wave Warp su un solid verde con maschera. L'onda è un filtro di spostamento (feTurbulence + feDisplacementMap) la cui ampiezza e frequenza crescono nel tempo.

## 2. Obiettivo visivo
Wave Warp su un solid verde con maschera rettangolare crea onde che si allargano e si muovono in verticale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadro scuro: il ritaglio è chiuso (100% dall'alto).
- Fine: Sfondo a fasce verdi ondulate a tutto quadro (con «rimanente» = 0).

## 5. Riferimenti e provenienza
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=1084s (18:04–19:09)

In After Effects (dalla fonte):
- Solid verde chiamato green bg, colore piu chiaro in hex
- Effetto Wave Warp; scala aumentata
- Mask rettangolare; keyframe di mask path, spostare indietro, trascinare i due punti verso il basso con Shift
- Ampiezza dell'onda allargata; wave speed a 3, poi a 4

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `riquadro` (group, dentro `frame`)
- `fondoOnda` (shape, dentro `riquadro`)

## 7. Principio di animazione
Wave Warp su un solid verde con maschera rettangolare crea onde che si allargano e si muovono in verticale.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `ampiezzaIniziale`; t=`1` → `ampiezza` (`easing`)
- `fx.baseFrequency`: t=`0` → `frequenzaIniziale`; t=`1` → `frequenzaFinale` (`easing`)
- `fx.seed`: t=`0` → `3`; t=`1` → `3`
- `riquadro.clip`: t=`0` → [`100`, `0`, `0`, `0`]; t=`1` → [`rimanente`, `0`, `0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `coloreScuro` | color | "#146b36" | Verde scuro delle fasce |
| `coloreChiaro` | color | "#6fe08f" | Verde chiaro delle fasce |
| `periodo` | number | 260 | Passo delle fasce (px) |
| `ampiezzaIniziale` | number | 40 | Ampiezza dell'onda all'inizio (px) |
| `ampiezza` | number | 130 | Ampiezza dell'onda alla fine (px) |
| `frequenzaIniziale` | number | 0.004 | Frequenza dell'onda all'inizio |
| `frequenzaFinale` | number | 0.008 | Frequenza dell'onda alla fine (più alta = onde più strette) |
| `rimanente` | number | 0 | Parte alta del quadro ancora vuota alla fine (% dell'altezza; 0 = sfondo a tutto quadro) |
| `easing` | easing | "power2.inOut" | Easing del ritaglio e dell'onda |
| `background` | color | "#041a0d" | Sfondo |

## 13. Limitazioni tecniche
- Wave Warp è un'onda sinusoidale con velocità propria: qui è una deformazione da rumore frattale, che a bassa frequenza dà ondulazioni morbide ma non un'onda regolare. Approssimazione dichiarata.
- Wave speed 4 (valore del tutorial) non è modellato: il moto nasce dall'aumento graduale di ampiezza e frequenza (seed fisso 3). Le fasce orizzontali servono a rendere visibile la deformazione.
- La maschera rettangolare con i due punti trascinati verso il basso è resa come ritaglio che sale dal basso (clip). Durata, ampiezza (40 → 130 px), frequenza e colori sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `wave-warp-sfondo`, `wave-warp-sfondo--onde-larghe`, `wave-warp-sfondo--verde-brillante`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/wave-warp-sfondo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/wave-warp-sfondo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/wave-warp-sfondo/previews/default/confronto.json)
- [confronto onde-larghe](../library/techniques/wave-warp-sfondo/previews/onde-larghe/confronto.json)
- [confronto verde-brillante](../library/techniques/wave-warp-sfondo/previews/verde-brillante/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9908 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/wave-warp-sfondo/previews/default/foglio.jpg) · [onde-larghe](../library/techniques/wave-warp-sfondo/previews/onde-larghe/foglio.jpg) · [verde-brillante](../library/techniques/wave-warp-sfondo/previews/verde-brillante/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

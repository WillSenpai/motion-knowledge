---
id: motion-022
slug: vignette-bordi
name: Vignetta sui bordi
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 12 video (voce di catalogo «vignette-bordi»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["vignetta","sui","bordi","vignette"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Vignetta sui bordi

## Ricerca · vignetta sui bordi vignette

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-022`, categoria effetto. Un livello sopra la scena scurisce angoli e bordi con un gradiente radiale trasparente al centro (Vignette o CC Vignette su un adjustment layer): concentra lo sguardo al centro e nasconde i bordi duri. La vignetta entra con una dissolvenza.

## 2. Obiettivo visivo
Un adjustment layer con Vignette (amount alto, Pin Highlights per tenere le luci) scurisce angoli e bordi, concentra lo sguardo al centro e nasconde bordi duri.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena senza vignetta (livello trasparente).
- Fine: Angoli e bordi scuriti con l'intensità scelta, centro invariato.

## 5. Riferimenti e provenienza
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=934s (15:34–15:55)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=196s (3:16–3:16)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=103s (1:43–2:07)
- How to Actually Combine 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=_2nlM1UoWqo&t=414s (6:54–7:17)
- 10 Stupidly Easy Editing Tricks You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=dHj6WflTmdE&t=581s (9:41–10:01)
- 3 Effects Everyone Should Use (bart-vfx) — https://www.youtube.com/watch?v=it7uboiWSQo&t=104s (1:44–2:06)

In After Effects (dalla fonte):
- Vignette sul livello del logo: amount aumentato, angolo di vista regolato
- Pin highlights leggermente attivo per mantenere le alte luci
- Vignette applicata come livello sopra l'animazione
- Valore aumentato (valore preciso non detto)
- Vignette aggiunta allo sfondo
- Nuovo adjustment layer con Vignette
- Applica CC Vignette e regola le impostazioni
- applicare l'effetto Vignette
- aumentare Amount fino a un look cinematografico
- regolare Pin Highlights per ammorbidire gli angoli

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `vignetta` (shape, dentro `scena`)

## 7. Principio di animazione
Un adjustment layer con Vignette (amount alto, Pin Highlights per tenere le luci) scurisce angoli e bordi, concentra lo sguardo al centro e nasconde bordi duri.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `vignetta.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "VIGNETTE" | Testo |
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `intensita` | number | 0.85 | Intensità della vignetta (0-1, equivale ad Amount) |
| `inizio` | number | 35 | Raggio dove inizia il buio (% della distanza centro-angolo) |
| `coloreVignetta` | color | "#000000" | Colore della vignetta |
| `easing` | easing | "power2.inOut" | Easing della dissolvenza |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#2a2018" | Colore del testo |
| `coloreChiaro` | color | "#f1e2bf" | Colore della scena (centro) |
| `coloreScuro` | color | "#d2b072" | Colore della scena (bordi) |
| `background` | color | "#000000" | Sfondo del quadro |

## 13. Limitazioni tecniche
- Gradiente radiale ellittico (CSS) da trasparente a colore pieno agli angoli, con opacità animata: approssima Vignette/CC Vignette di After Effects.
- Amount 180 (CC Vignette) non ha un'unità equivalente: intensità 0,85 e inizio 35% sono valori stimati.
- Pin Highlights (conservare le alte luci) non è modellato: la vignetta scurisce anche le luci vicino ai bordi; si attenua alzando 'inizio'.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati (il testo) a prescindere dall'ordine nel documento; la vignetta sta sopra il testo di proposito (è un livello di regolazione).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `vignette-bordi`, `vignette-bordi--blu-notte`, `vignette-bordi--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/vignette-bordi/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/vignette-bordi/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu-notte](../library/techniques/vignette-bordi/previews/blu-notte/confronto.json)
- [confronto default](../library/techniques/vignette-bordi/previews/default/confronto.json)
- [confronto forte](../library/techniques/vignette-bordi/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9883 · 14 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu-notte](../library/techniques/vignette-bordi/previews/blu-notte/foglio.jpg) · [default](../library/techniques/vignette-bordi/previews/default/foglio.jpg) · [forte](../library/techniques/vignette-bordi/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

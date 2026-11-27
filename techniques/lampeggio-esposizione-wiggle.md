---
id: motion-032
slug: lampeggio-esposizione-wiggle
name: Lampeggio Esposizione Wiggle
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 9 video (voce di catalogo «lampeggio-esposizione-wiggle»)"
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
keywords: ["lampeggio","con","wiggle","sull","esposizione"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Lampeggio Esposizione Wiggle

## Ricerca · lampeggio con wiggle sull esposizione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-032`, categoria effetto. Flicker di luce a intervalli irregolari: un'espressione wiggle(frequenza, ampiezza) sull'Exposure di un adjustment layer (wiggle(12, 0.5), frequenza prima, ampiezza poi) fa oscillare la luminosità della scena sopra e sotto il valore di base. Resa con un velo che schiarisce a sinistra e scurisce a destra, il cui gradiente (larghissimo) scorre con un wiggle: nel quadro la trasparenza oscilla in modo uniforme.

## 2. Obiettivo visivo
Un'espressione wiggle (es. wiggle(12,0.5), frequenza prima, ampiezza poi) sull'Exposure di un adjustment layer o di un layer fa lampeggiare la luce a intervalli irregolari come flicker.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena già in flicker (effetto continuo).
- Fine: Il flicker continua: nessuna entrata né uscita.

## 5. Riferimenti e provenienza
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=528s (8:48–9:09)
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=9LRSmiTwqwY&t=25s (0:25–0:50)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=450s (7:30–7:52)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=922s (15:22–15:46)
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=279s (4:39–5:26)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=67s (1:07–1:52)

In After Effects (dalla fonte):
- Adjustment layer 'exposure' con Exposure; Alt+clic sullo stopwatch, espressione wiggle(5, 0.3)
- Creare un livello di regolazione chiamato Exposure e applicare l'effetto Exposure
- Alt+clic sullo stopwatch dell'esposizione e scrivere wiggle(10, 0.3)
- Il primo numero regola la velocita' del lampeggio, il secondo l'intensita'
- Creare un livello di regolazione chiamato exposure e applicare Exposure
- Disattivare l'effetto quando non serve per migliorare le prestazioni
- Adjustment layer new con effetto Exposure
- Alt+click sul cronometro di Exposure
- Digitare wiggle(11, 0.3)
- Adjustment Layer 'vignette' con effetto Vignette, sopra il testo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `barra` (shape, dentro `scena`)
- `esposizione` (shape, dentro `frame`)

## 7. Principio di animazione
Un'espressione wiggle (es. wiggle(12,0.5), frequenza prima, ampiezza poi) sull'Exposure di un adjustment layer o di un layer fa lampeggiare la luce a intervalli irregolari come flicker.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `esposizione.wiggle`: t=`0` → [`ampiezza`, `0`, `frequenza`, `0`]; t=`1` → [`ampiezza`, `0`, `frequenza`, `0`]

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FLICKER" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `frequenza` | number | 12 | Frequenza del wiggle (oscillazioni al secondo; Bart 5-12) |
| `ampiezza` | number | 0.4 | Ampiezza del wiggle in EV (Bart 0,2-0,5) |
| `coloreA` | color | "#4a2a14" | Scena: colore in alto |
| `coloreB` | color | "#140c07" | Scena: colore in basso |
| `coloreAccento` | color | "#ff8a3d" | Colore della barra |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Exposure non esiste come filtro animabile: il velo è un gradiente bianco-trasparente-nero largo 100000 px, centrato sul quadro; spostarlo di d px lascia sul quadro bianco (a destra) o nero (a sinistra) di opacità d / 50000. Il wiggle sposta quindi la luminosità sopra e sotto il valore neutro, come wiggle su Exposure di base 0.
- La conversione EV → opacità è approssimata: spostamento = ampiezza × 32500 px (= opacità massima ≈ 0,65 × ampiezza, vicino a 1 - 2^-EV per EV piccoli). Sul quadro largo 1080 px il gradiente varia di circa ±1% da lato a lato.
- Rumore deterministico (seme fisso 3), identico nei due motori. In HyperFrames usa il campionatore.
- Valori di Bart: wiggle(5-12, 0.2-0.5), tipico (10, 0.3), poi (12, 0.4) per un flicker più veloce; Exposure base 0 o -4,5 (non modellato: la scena resta alla sua luminosità). Colori della scena e durata sono valori stimati.
- Non espresso: la vignette citata come adjustment layer separato e l'Exposure del singolo layer di testo.
- sfondoScena ha zIndex -1; il velo «esposizione» è assoluto sopra la scena e il frame ha overflow hidden.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lampeggio-esposizione-wiggle`, `lampeggio-esposizione-wiggle--lento-delicato`, `lampeggio-esposizione-wiggle--veloce-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/lampeggio-esposizione-wiggle/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lampeggio-esposizione-wiggle/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lampeggio-esposizione-wiggle/previews/default/confronto.json)
- [confronto lento-delicato](../library/techniques/lampeggio-esposizione-wiggle/previews/lento-delicato/confronto.json)
- [confronto veloce-forte](../library/techniques/lampeggio-esposizione-wiggle/previews/veloce-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9898 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lampeggio-esposizione-wiggle/previews/default/foglio.jpg) · [lento-delicato](../library/techniques/lampeggio-esposizione-wiggle/previews/lento-delicato/foglio.jpg) · [veloce-forte](../library/techniques/lampeggio-esposizione-wiggle/previews/veloce-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

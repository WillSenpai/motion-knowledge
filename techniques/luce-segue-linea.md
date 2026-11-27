---
id: motion-162
slug: luce-segue-linea
name: Luce che segue una linea sul testo
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «luce-segue-linea»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - light-sweep-text
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["luce","che","segue","una","linea","sul","testo"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Luce che segue una linea sul testo

## Ricerca · luce che segue una linea sul testo

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-162`, categoria effetto. Una linea luminosa verticale attraversa il testo da sinistra a destra e, nello stesso istante, una banda di luce (Light Sweep) passa sulle lettere: si illuminano solo quelle vicine alla linea, il resto resta spento. Un alone sfocato attorno alla linea fa da radial blur / glow parentato.

## 2. Obiettivo visivo
Una linea luminosa attraversa il testo e un radial blur o un light sweep, parentati alla linea, illuminano solo le lettere vicine. Una maschera rettangolare animata rivela il bagliore in una striscia che scorre.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Linea a sinistra del testo, lettere spente.
- Fine: Linea a destra del testo, lettere di nuovo spente.

## 5. Riferimenti e provenienza
- How to Create a Viral Hook for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=mxWgO1tg54w&t=173s (2:53–3:13)

In After Effects (dalla fonte):
- Duplicare il livello linea, applicare CC Radial Fast Blur con Amount 85 e zoom impostato su brightest
- Parentare il glow alla linea e keyframe di posizione per farlo viaggiare sul testo
- Keyframe su Center per tenere la luce a destra
- Applicare CC Light Sweep al livello di testo glow, Direction a 0 gradi
- Keyframe su Center e allineare al punto della linea, applicare mid-graph
- Aumentare l'intensità e poi Exposure a 0,8 con Deep Glow
- Rettangolo come maschera, keyframe di mask path all'inizio
- Spostare la maschera attraverso lo schermo, applicare mid-graph, allargare la luce

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)
- `alone` (shape, dentro `frame`)
- `linea` (shape, dentro `frame`)

## 7. Principio di animazione
Una linea luminosa attraversa il testo e un radial blur o un light sweep, parentati alla linea, illuminano solo le lettere vicine. Una maschera rettangolare animata rivela il bagliore in una striscia che scorre.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `testo.bgPos`: t=`0` → [`100`, `50`]; t=`1` → [`0`, `50`] (`easing`)
- `linea.translate`: t=`0` → [`corsa`, `0`]; t=`1` → [`corsa`, `0`] (`easing`)
- `alone.translate`: t=`0` → [`corsa`, `0`]; t=`1` → [`corsa`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LIGHT" | Testo |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `colore` | color | "#7a746b" | Colore del testo spento |
| `luce` | color | "#ffffff" | Colore della luce |
| `coloreLinea` | color | "#ffd9a0" | Colore della linea |
| `corsa` | number | 900 | Corsa della linea (px: da -corsa a +corsa dal centro) |
| `larghezzaTesto` | number | 900 | Larghezza del riquadro del testo (px) |
| `bandaInizio` | number | 38 | Inizio della banda luminosa (%) |
| `bandaFine` | number | 62 | Fine della banda luminosa (%) |
| `altezzaLinea` | number | 420 | Altezza della linea (px) |
| `larghezzaAlone` | number | 300 | Larghezza dell'alone (px) |
| `sfocaturaAlone` | number | 24 | Sfocatura dell'alone (px) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il testo ha larghezza fissa («larghezzaTesto») e la linea ha la stessa corsa e lo stesso easing della banda: con larghezza 900 e corsa 900 la banda e la linea coincidono; cambiando una delle due vanno riallineate.
- CC Radial Fast Blur (Amount 85, Zoom Brightest) e Deep Glow (Exposure 0,8) non sono modellati: l'alone è un rettangolo con gradiente orizzontale sfocato dietro la linea. La maschera rettangolare animata è approssimata dalla banda di background-clip.
- Stimati: colori, altezza e larghezza di linea e alone, durata. Citati: Direction 0°, Amount 85, Exposure 0,8.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `luce-segue-linea`, `luce-segue-linea--alone-largo`, `luce-segue-linea--lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/luce-segue-linea/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/luce-segue-linea/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[light-sweep-text]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto alone-largo](../library/techniques/luce-segue-linea/previews/alone-largo/confronto.json)
- [confronto default](../library/techniques/luce-segue-linea/previews/default/confronto.json)
- [confronto lenta](../library/techniques/luce-segue-linea/previews/lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9981 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [alone-largo](../library/techniques/luce-segue-linea/previews/alone-largo/foglio.jpg) · [default](../library/techniques/luce-segue-linea/previews/default/foglio.jpg) · [lenta](../library/techniques/luce-segue-linea/previews/lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

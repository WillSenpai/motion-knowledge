---
id: motion-098
slug: organic-expanding-mask-reveal
name: Organic Expanding Mask Reveal
category: transizione
difficulty: intermediate
version: 1.0.1
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «organic-expanding-mask-reveal»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
  - turbulent-forme-liquide
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["maschera","che","espande","con","bordo","organico","organic","expanding","mask","reveal"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Organic Expanding Mask Reveal

## Ricerca · maschera che espande con bordo organico organic expanding mask reveal

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-098`, categoria transizione. Una maschera ellittica invertita (Expansion che parte negativa, feather 200 → 250) o una forma si espande dal centro; Turbulent Displace a complessità alta rende il bordo frastagliato e organico. L'espansione è veloce all'inizio e lenta alla fine (Easy Ease con picco a sinistra) e rivela la scena B, titolo compreso, sopra la scena A.

## 2. Obiettivo visivo
Una maschera ellittica invertita (Expansion negativa e feather alto) o una forma nera si espande dal centro; Turbulent Displace a complessità alta rende il bordo frastagliato e organico. Easy Ease con picco a sinistra: veloce all'inizio, lento alla fine; usata come track matte rivela testo o l'intero frame.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo la scena A: la macchia è chiusa (opacità 0).
- Fine: La scena B copre tutto il quadro: la macchia ha raggio abbastanza grande da superare gli angoli.

## 5. Riferimenti e provenienza
- Create Seamless 3D Transition (bart-vfx) — https://www.youtube.com/watch?v=0cqvUn_ju5I&t=251s (4:11–5:17)
- Make Epic Transtion in a Few Clicks! (bart-vfx) — https://www.youtube.com/watch?v=PuZM4zkp4q0&t=81s (1:21–3:01)
- Revealing My Secrets to 3D Intro Animation (bart-vfx) — https://www.youtube.com/watch?v=ro5HD25Lwdw&t=193s (3:13–4:00)

In After Effects (dalla fonte):
- Strumento Ellisse: cerchio piccolo al centro, spuntare Inverted; disattivare la visibilita del layer per vedere la maschera
- Properties > Mask: Expansion su un valore negativo (maschera chiusa)
- Cronometro dell'Expansion; in un punto successivo aumentare i pixel
- Mask Feather 200, poi 250 per evitare un bordo duro
- Ease dei keyframe e spazio tra i keyframe; spostare indietro il layer
- Riaccendere la visibilita della scena B
- Nuova composizione HD, 30 fps, circa 10 secondi; testo 'Venom' centrato, duplicato per un'altra parola
- New > Solid 'Venom'; effetto Turbulent Displace (disattivato per ora)
- Strumento ellisse con maschera; Ctrl+Shift per scalare il cerchio fino a renderlo piccolissimo; cronometro sul Mask Path per l'animazione
- Displacement: Twist Smoother; Complexity 10; aumentare Amount

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `scenaA` (group, dentro `frame`)
- `sfondoA` (shape, dentro `scenaA`)
- `testoA` (text, dentro `scenaA`)
- `zona` (shape, dentro `frame`)
- `macchia` (shape, dentro `zona`)
- `testoB` (text, dentro `macchia`)

## 7. Principio di animazione
Una maschera ellittica invertita (Expansion negativa e feather alto) o una forma nera si espande dal centro; Turbulent Displace a complessità alta rende il bordo frastagliato e organico. Easy Ease con picco a sinistra: veloce all'inizio, lento alla fine; usata come track matte rivela testo o l'intero frame.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `macchia.mask`: t=`0` → [`50`, `50`, `1`, `1`, `sfumaturaIniziale`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumaturaFinale`] (`easing`)
- `macchia.opacity`: t=`0` → `0`; t=`0.04` → `1` (`power2.out`); t=`1` → `1`
- `fx.displaceScale`: t=`0` → `0`; t=`0.3` → `displaceAmount` (`power2.out`); t=`1` → `displaceFinale` (`power2.inOut`)
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenza` (`power1.inOut`)
- `fx.seed`: t=`0` → `seme`; t=`1` → `seme`

## 10. Curve di easing
- `easing`: power3.out (alternative: power4.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "VENOM" | Testo della scena A |
| `textB` | string | "SPREAD" | Testo della scena B |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power3.out" | Easing |
| `sfumaturaIniziale` | number | 50 | Sfumatura iniziale del bordo (%; Mask Feather 200) |
| `sfumaturaFinale` | number | 62 | Sfumatura finale del bordo (%; Mask Feather 250) |
| `raggioFinale` | number | 220 | Raggio finale della maschera (% del riquadro: deve coprire gli angoli) |
| `displaceAmount` | number | 60 | Turbulent Displace: Amount (px) |
| `frequenza` | number | 0.012 | Frequenza del rumore (più alta = bordo più frastagliato) |
| `seme` | integer | 1 | Seme del rumore (Random Seed) |
| `coloreA1` | color | "#1d2b53" | Scena A: colore in alto |
| `coloreA2` | color | "#0b0909" | Scena A: colore in basso |
| `coloreB1` | color | "#7e2553" | Scena B: colore in alto |
| `coloreB2` | color | "#ff004d" | Scena B: colore in basso |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `displaceFinale` | number | 0 | Deformazione finale del bordo e del testo (0 = testo pulito a fine animazione) |

## 13. Limitazioni tecniche
- La maschera è ellittica sfumata (radial-gradient) sulla scena B, non una forma libera; il bordo frastagliato viene da un filtro displace (feTurbulence + feDisplacementMap) applicato al contenitore «zona», che deforma la maschera già disegnata. Come in turbulent-forme-liquide, complessità fissa a 2 ottave, seed costante e lenta variazione di frequenza al posto di Evolution time*200; Twist Smoother non modellato.
- Il titolo della scena B sta nella macchia: viene deformato dal displace insieme al bordo (con Amount alto le lettere ondeggiano). Con displaceAmount 0 resta nitido.
- Feather 200 → 250 di Bart (px) tradotti in 50% → 62% del raggio, stimati; la sfumatura è in % del raggio (non in px) quindi cresce con la maschera. Il raggio finale (220%) deve superare la diagonale per coprire gli angoli (serve raggio ≥ 71% / (100% - sfumatura): con sfumatura 62 → ≥ 186%); con una sfumatura maggiore alzarlo.
- «zona» è più grande del quadro (150 px per lato) perché il displace non peschi pixel esterni e non lasci un bordo vuoto agli estremi.
- Easing: Easy Ease con picco a sinistra = arrivo con coda lunga (power3.out; il bordo attraversa il quadro nei primi ~10 fotogrammi su 60, poi la maschera finisce di coprire lentamente gli angoli).
- La variante «forma nera come track matte di testo» non è modellata separatamente: basta scegliere colori di B scuri e testo B chiaro.
- A fine animazione la deformazione torna a 0 (displaceFinale): il filtro agisce su tutta la zona, testo compreso, e il testo finale deve essere leggibile e pulito. Con displaceFinale > 0 il bordo organico e il testo restano deformati (come nella v1.0.0).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `organic-expanding-mask-reveal`, `organic-expanding-mask-reveal--bordo-molto-frastagliato`, `organic-expanding-mask-reveal--deformato-finale`, `organic-expanding-mask-reveal--lento-morbido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/organic-expanding-mask-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/organic-expanding-mask-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
- [[turbulent-forme-liquide]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto bordo-molto-frastagliato](../library/techniques/organic-expanding-mask-reveal/previews/bordo-molto-frastagliato/confronto.json)
- [confronto default](../library/techniques/organic-expanding-mask-reveal/previews/default/confronto.json)
- [confronto deformato-finale](../library/techniques/organic-expanding-mask-reveal/previews/deformato-finale/confronto.json)
- [confronto lento-morbido](../library/techniques/organic-expanding-mask-reveal/previews/lento-morbido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 3 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 4 casi × 5 fotogrammi per motore | SSIM minimo 0.9929 · 22 fotogrammi diversi |
| Estetica | fogli guardati | sì (Fogli guardati dopo la correzione v1.0.1 (23/11): i due motori coincidono anche sul fotogramma del taglio / testo finale pulito) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [bordo-molto-frastagliato](../library/techniques/organic-expanding-mask-reveal/previews/bordo-molto-frastagliato/foglio.jpg) · [default](../library/techniques/organic-expanding-mask-reveal/previews/default/foglio.jpg) · [deformato-finale](../library/techniques/organic-expanding-mask-reveal/previews/deformato-finale/foglio.jpg) · [lento-morbido](../library/techniques/organic-expanding-mask-reveal/previews/lento-morbido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.1 | 2026-11-27 | 1.0.1: la deformazione torna a 0 a fine animazione (displaceFinale); prima il testo restava con i bordi deformati |

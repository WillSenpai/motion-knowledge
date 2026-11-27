---
id: motion-093
slug: frame-layout-morph
name: Frame Layout Morph
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «frame-layout-morph»)"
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
keywords: ["morph","cornice","layout","frame"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Frame Layout Morph

## Ricerca · morph cornice layout frame

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-093`, categoria effetto. La cornice cambia forma (da verticale a orizzontale, o si allarga) con keyframe di larghezza e altezza sulla stessa curva a campana (Easy Ease compresso); cover, titolo e icona interni seguono la cornice: titolo e icona scivolano verso gli angoli e svaniscono a opacità 0, liberando la scena. In After Effects sono keyframe di Size e Position su cornice, cover, grafico e testi.

## 2. Obiettivo visivo
La cornice cambia forma (da verticale a orizzontale, o si allarga) con keyframe di size e posizione su cornice, cover, grafico e testi sugli stessi keyframe e curva a campana compressa; gli elementi interni vanno verso gli angoli e svaniscono a opacità 0, liberando la scena.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cornice verticale con cover, titolo in basso a sinistra e icona in alto a destra.
- Fine: Cornice orizzontale con la sola cover: titolo e icona sono usciti verso gli angoli e hanno opacità 0.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=1555s (25:55–30:40)
- You need these seamless transition for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=YyWOrPP9plg&t=313s (5:13–7:24)
- How to actually make Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=e8PBPn6G73w&t=266s (4:26–5:09)
- Create this animation once and use it forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=yhouCS4nWUs&t=118s (1:58–4:28)

In After Effects (dalla fonte):
- Keyframe di size e position sulla cover e sulla cornice
- Cover: keyframe a 1267 (il parlato dice solo il valore, senza etichetta chiara: size o X) e Y 610
- Cornice: size 1110 e Y 357
- Grafico: keyframe su mask path, scala e posizione; repeater 1 riallineato con la posizione
- Testi e pulsante: keyframe di posizione; il testo riceve l'animazione di reveal
- Selezionare i keyframe, F9 per Easy Ease, Graph Editor e mid graph; con constrain proportions disattivato usare il plugin flow per modificare tutti i punti
- Comprimere i keyframe per un movimento piu veloce
- Copiare e incollare i keyframe della cornice in un altro punto e poi comprimerli
- Keyframe di Size sul frame, poi espansione
- Selezionare icona e testo, keyframe di Position, spostamento in basso a destra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cornice` (shape, dentro `frame`)
- `cover` (image, dentro `cornice`)
- `titolo` (text, dentro `cornice`)
- `icona` (shape, dentro `cornice`)

## 7. Principio di animazione
La cornice cambia forma (da verticale a orizzontale, o si allarga) con keyframe di size e posizione su cornice, cover, grafico e testi sugli stessi keyframe e curva a campana compressa; gli elementi interni vanno verso gli angoli e svaniscono a opacità 0, liberando la scena.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `cornice.width`: t=`0` → `larghezzaIniziale`; t=`1` → `larghezzaFinale` (`easing`)
- `cornice.height`: t=`0` → `altezzaIniziale`; t=`1` → `altezzaFinale` (`easing`)
- `titolo.translate`: t=`0` → [`0`, `0`]; t=`0.7` → [`distanzaCorner`, `distanzaCorner`] (`easing`); t=`1` → [`distanzaCorner`, `distanzaCorner`]
- `titolo.opacity`: t=`0` → `1`; t=`0.7` → `0` (`power3.in`); t=`1` → `0`
- `icona.translate`: t=`0` → [`0`, `0`]; t=`0.7` → [`distanzaCorner`, `distanzaCorner`] (`easing`); t=`1` → [`distanzaCorner`, `distanzaCorner`]
- `icona.opacity`: t=`0` → `1`; t=`0.7` → `0` (`power3.in`); t=`1` → `0`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FRAME" | Testo del titolo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `larghezzaIniziale` | number | 560 | Larghezza iniziale cornice (px) |
| `altezzaIniziale` | number | 980 | Altezza iniziale cornice (px) |
| `larghezzaFinale` | number | 980 | Larghezza finale cornice (px) |
| `altezzaFinale` | number | 560 | Altezza finale cornice (px) |
| `raggio` | number | 36 | Angoli arrotondati (px) |
| `distanzaCorner` | number | 420 | Spostamento di titolo e icona verso gli angoli (px) |
| `easing` | easing | "power2.inOut" | Easing |
| `coloreCornice` | color | "#1c1a22" | Colore della cornice (sotto la cover) |
| `coloreBordo` | color | "#f4efe6" | Colore del bordo |
| `spessoreBordo` | number | 6 | Spessore del bordo (px) |
| `coloreIcona` | color | "#ffb27a" | Colore dell'icona |
| `immagine` | string | "" | Immagine di copertina (URL o file; vuoto = gradiente) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 96 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Larghezza e altezza della cornice sono animate sulla stessa curva (Easy Ease con Graph Editor «a campana»: default power2.inOut). In After Effects il tutorial anima Size e Position; qui la cornice è centrata e la posizione non serve.
- Valori di Bart (cover 1267, Y 610; cornice size 1110, Y 357; opacità finale 0) sono riferiti a una composizione orizzontale e il parlato non dice se 1267 sia size o X: non usati direttamente. Dimensioni 560x980 → 980x560, spostamento degli elementi, durata e colori sono stimati per il canvas 1080x1920.
- Il grafico con mask path e il repeater riallineato non sono modellati; restano cover, titolo e icona. Il comando di Trim dei livelli non serve: gli elementi escono per opacità 0.
- cover ha zIndex -1 dentro la cornice (isolation isolate): un elemento position:absolute coprirebbe titolo e icona. Titolo e icona escono dalla cornice (overflow hidden) mentre svaniscono.
- Immagine: se il parametro è vuoto compare un gradiente di ripiego.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `frame-layout-morph`, `frame-layout-morph--quadrato-largo`, `frame-layout-morph--veloce-chiaro`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/frame-layout-morph/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/frame-layout-morph/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/frame-layout-morph/previews/default/confronto.json)
- [confronto quadrato-largo](../library/techniques/frame-layout-morph/previews/quadrato-largo/confronto.json)
- [confronto veloce-chiaro](../library/techniques/frame-layout-morph/previews/veloce-chiaro/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9924 · 5 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/frame-layout-morph/previews/default/foglio.jpg) · [quadrato-largo](../library/techniques/frame-layout-morph/previews/quadrato-largo/foglio.jpg) · [veloce-chiaro](../library/techniques/frame-layout-morph/previews/veloce-chiaro/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

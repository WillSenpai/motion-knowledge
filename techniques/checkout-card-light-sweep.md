---
id: motion-191
slug: checkout-card-light-sweep
name: Checkout Card Light Sweep
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «checkout-card-light-sweep»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["card","checkout","con","riflesso","light","sweep"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Checkout Card Light Sweep

## Ricerca · card checkout con riflesso light sweep

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-191`, categoria ui. Card bianca arrotondata con barra verde e testi: appare in fade-in, i testi sono rivelati da una maschera rettangolare e un riflesso di luce scorre sul bordo della barra (CC Light Sweep con Edge Thickness 1).

## 2. Obiettivo visivo
Una card bianca arrotondata con barra verde e testi appare in fade-in; un riflesso di luce scorre sul bordo della barra e i testi sono rivelati da un track matte.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Card invisibile, testi nascosti, riflesso fuori dalla barra.
- Fine: Card con testi visibili; il riflesso ha attraversato il bordo della barra e ne è uscito.

## 5. Riferimenti e provenienza
- How to Edit Premium UI Animations (Starbucks Edition)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Y_ySbQJ-kEE&t=1170s (19:30–21:35)

In After Effects (dalla fonte):
- Rounded rectangle bianco; roundness ridotta, constrain proportions disattivato per aumentare Y
- Rettangolo verde con roundness piu alta; testo order received, total payment, $10 con font diverso
- CC Light Sweep sul rettangolo: centro sulla barra, shape Smooth, width aumentata, edge thickness a 1
- Track matte dei testi sulla forma; opacita della barra con Alt+Shift+T da zero

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scheda` (shape, dentro `frame`)
- `titolo` (text, dentro `scheda`)
- `etichetta` (text, dentro `scheda`)
- `barra` (shape, dentro `scheda`)
- `importoTesto` (text, dentro `barra`)

## 7. Principio di animazione
Una card bianca arrotondata con barra verde e testi appare in fade-in; un riflesso di luce scorre sul bordo della barra e i testi sono rivelati da un track matte.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `scheda.opacity`: t=`0` → `0`; t=`0.35` → `1` (`easingFade`)
- `titolo.clip`: t=`0` → [`0`, `100`, `0`, `0`]; t=`0.2` → [`0`, `100`, `0`, `0`]; t=`0.6` → [`0`, `0`, `0`, `0`] (`easingTesti`)
- `etichetta.clip`: t=`0` → [`0`, `100`, `0`, `0`]; t=`0.3` → [`0`, `100`, `0`, `0`]; t=`0.7` → [`0`, `0`, `0`, `0`] (`easingTesti`)
- `barra.bgPos`: t=`0` → [`100`, `50`]; t=`0.4` → [`100`, `50`]; t=`1` → [`0`, `50`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut)
- `easingFade`: power2.out
- `easingTesti`: power3.out Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `titolo` | string | "ORDER RECEIVED" | Titolo |
| `etichetta` | string | "TOTAL PAYMENT" | Etichetta del totale |
| `importo` | string | "$10" | Importo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del riflesso |
| `easingFade` | easing | "power2.out" | Easing della dissolvenza della card |
| `easingTesti` | easing | "power3.out" | Easing della rivelazione dei testi |
| `larghezza` | number | 800 | Larghezza della card (px) |
| `raggioCard` | number | 40 | Raggio degli angoli della card (px) |
| `raggioBarra` | number | 60 | Raggio degli angoli della barra (px) |
| `altezzaBarra` | number | 140 | Altezza della barra (px) |
| `spessore` | number | 3 | Spessore del bordo luminoso (px) |
| `coloreCard` | color | "#ffffff" | Colore della card |
| `coloreTesto` | color | "#1b1b1b" | Colore dei testi |
| `coloreBarra` | color | "#22c55e" | Colore della barra |
| `coloreBordo` | color | "#15803d" | Colore del bordo a riposo |
| `luce` | color | "#eafff0" | Colore del riflesso |
| `coloreImporto` | color | "#ffffff" | Colore dell'importo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 44 | Dimensione dei testi (px) |
| `fontSizeImporto` | number | 80 | Dimensione dell'importo (px) |
| `background` | color | "#2a2420" | Sfondo |

## 13. Limitazioni tecniche
- Il riflesso sta solo sul bordo (background-clip come in light-sweep-bordo): CC Light Sweep con shape Smooth, width alta ed Edge Thickness 1. Edge Thickness 1 di After Effects non ha unità in pixel: lo spessore di 3 px è stimato.
- Il track matte che rivela i testi è reso con un clip rettangolare da sinistra a destra: la direzione e i tempi sono stimati, il tutorial non li dichiara. L'opacità della barra a zero con Alt+Shift+T non è modellata.
- Dimensioni, colori, font diverso per i testi e tempi sono stimati. Il testo dell'importo ha lo stesso font dei testi (nel tutorial è diverso).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `checkout-card-light-sweep`, `checkout-card-light-sweep--card-larga-rapida`, `checkout-card-light-sweep--tema-blu`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/checkout-card-light-sweep/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/checkout-card-light-sweep/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto card-larga-rapida](../library/techniques/checkout-card-light-sweep/previews/card-larga-rapida/confronto.json)
- [confronto default](../library/techniques/checkout-card-light-sweep/previews/default/confronto.json)
- [confronto tema-blu](../library/techniques/checkout-card-light-sweep/previews/tema-blu/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [card-larga-rapida](../library/techniques/checkout-card-light-sweep/previews/card-larga-rapida/foglio.jpg) · [default](../library/techniques/checkout-card-light-sweep/previews/default/foglio.jpg) · [tema-blu](../library/techniques/checkout-card-light-sweep/previews/tema-blu/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

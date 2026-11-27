---
id: motion-095
slug: invert-flash-transition
name: Invert Flash Transition
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «invert-flash-transition»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - flash-invert-colori
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["flash","con","invert","tint","transition"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Invert Flash Transition

## Ricerca · flash con invert tint transition

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-095`, categoria transizione. Transizione con un flash negativo di uno-due fotogrammi nel punto di cambio scena: il livello Invert (riquadro bianco in fusione difference) si accende sul fotogramma 7-8 insieme a un blur orizzontale e a un piccolo zoom sul secondo fotogramma; in alternativa il negativo è rivelato da un rettangolo che attraversa lo schermo. Variante di flash-invert-colori con blur, zoom e cambio di scena.

## 2. Obiettivo visivo
Un adjustment layer di un solo frame con Invert (più Tint e Curves) crea un flash negativo nel punto di cambio; può essere abbinato a blur orizzontale, a un secondo frame con twirl e zoom, a Turbulent Displace duplicato e invertito, o rivelato da una maschera rettangolare che attraversa lo schermo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena A, nessun negativo.
- Fine: Scena B, nessun negativo: il flash dura solo i fotogrammi 7-8 (con la scena che cambia sul fotogramma 8).

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=1629s (27:09–28:14)
- Hook Your Viewers with These Effects (bart-vfx) — https://www.youtube.com/watch?v=GTKuV-OK8rc&t=20s (0:20–1:25)
- How to actually edit Viral 3D Reels (bart-vfx) — https://www.youtube.com/watch?v=aBG8Or7xBng&t=656s (10:56–11:19)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=112s (1:52–2:35)

In After Effects (dalla fonte):
- Adjustment layer 'Torb' tagliato a un frame, Turbulent Displace con displacement orizzontale e complessità alzata
- Layer duplicato e spostato a destra; 'Torb' eliminato, il duplicato rinominato 'Invert' con Invert e Tint
- Build-up accorciato con U; F9 e grafico nel Graph Editor
- Motion blur attivato
- Layer > New > Adjustment Layer, durata ridotta a un frame, posto un frame prima del cambio scena
- Effetto Invert, Tint opzionale
- Gaussian Blur con Blur Dimensions su Horizontal e Blurriness a circa 350
- Livello duplicato, spostato un frame avanti, Gaussian Blur eliminato
- Effetto Twirl con Angle aumentato
- Transform > Scale per lo zoom

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxBlur` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoA` (shape, dentro `scena`)
- `sfondoB` (shape, dentro `scena`)
- `testoA` (text, dentro `scena`)
- `testoB` (text, dentro `scena`)
- `inversione` (shape, dentro `frame`)
- `inversioneWipe` (shape, dentro `frame`)

## 7. Principio di animazione
Un adjustment layer di un solo frame con Invert (più Tint e Curves) crea un flash negativo nel punto di cambio; può essere abbinato a blur orizzontale, a un secondo frame con twirl e zoom, a Turbulent Displace duplicato e invertito, o rivelato da una maschera rettangolare che attraversa lo schermo.

## 8. Scomposizione temporale
Default: 18 fotogrammi a 30 fps (0-17).

## 9. Keyframe e trasformazioni
- `inversione.opacity`: t=`0` → `0`; t=`0.352941` → `0`; t=`0.411765` → `mescola`; t=`0.470588` → `mescola`; t=`0.529412` → `0`; t=`1` → `0`
- `inversioneWipe.clip`: t=`0` → [`0`, `0`, `0`, `100`]; t=`0.294118` → [`0`, `0`, `0`, `100`]; t=`0.470588` → [`0`, `0`, `0`, `0`] (`easingWipe`); t=`0.647059` → [`0`, `100`, `0`, `0`] (`easingWipe`); t=`1` → [`0`, `100`, `0`, `0`]
- `fxBlur.stdDeviation`: t=`0` → [`0`, `0`]; t=`0.352941` → [`0`, `0`]; t=`0.411765` → [`sfocaturaX`, `0`]; t=`0.470588` → [`0`, `0`]; t=`1` → [`0`, `0`]
- `scena.scale`: t=`0` → `1`; t=`0.411765` → `1`; t=`0.470588` → `zoom`; t=`0.529412` → `1`; t=`1` → `1`
- `sfondoB.opacity`: t=`0` → `0`; t=`0.411765` → `0`; t=`0.470588` → `1`; t=`1` → `1`
- `testoA.opacity`: t=`0` → `1`; t=`0.411765` → `1`; t=`0.470588` → `0`; t=`1` → `0`
- `testoB.opacity`: t=`0` → `0`; t=`0.411765` → `0`; t=`0.470588` → `1`; t=`1` → `1`

## 10. Curve di easing
- `easingWipe`: power2.inOut (alternative: power3.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SCENA A" | Testo scena A |
| `textB` | string | "SCENA B" | Testo scena B |
| `durationInFrames` | integer | 18 | Durata (fotogrammi) |
| `mescola` | number | 1 | Blend with Original dell'Invert (0-1) |
| `flash` | boolean | true | Flash a tutto schermo (Invert su un adjustment layer di 2 fotogrammi) |
| `wipe` | boolean | false | Negativo rivelato da un rettangolo che attraversa lo schermo |
| `conBlur` | boolean | true | Blur orizzontale sul primo fotogramma |
| `sfocaturaX` | number | 60 | Sfocatura orizzontale (px) |
| `conZoom` | boolean | true | Zoom sul secondo fotogramma |
| `zoom` | number | 1.12 | Scala dello zoom |
| `coloreA` | color | "#101826" | Sfondo scena A |
| `coloreB` | color | "#d8452b" | Sfondo scena B |
| `easingWipe` | easing | "power2.inOut" | Easing |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 130 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Default da Bart: adjustment layer di UN fotogramma con Invert (Tint e Curves opzionali, non modellati), posto un fotogramma prima del cambio scena; un secondo livello di un fotogramma porta lo zoom. Qui i fotogrammi sono fissi per durata 18: flash sui fotogrammi 7 e 8, cambio di scena sul 8. Cambiando la durata i fotogrammi si spostano (t = f / (durata - 1)); durata minima 12.
- L'inversione è un riquadro bianco in fusione difference: equivale a Invert. In modalità wipe il riquadro è ritagliato da un rettangolo (clip) che entra da destra, copre lo schermo ed esce a sinistra: non una maschera a forma libera. wipe e flash sono indipendenti: per solo wipe disattiva flash.
- Il blur è un filtro direzionale (stdDeviation x) sulla scena; il valore di Bart (Gaussian Blur 350, Horizontal) non è convertibile in px: 60 px è stimato. Twirl (Angle alzato) e Turbulent Displace duplicato e invertito non sono modellati; resta lo zoom. Il motion blur dei livelli non è modellato.
- sfondoA e sfondoB hanno zIndex -1 nella scena (B dopo A, quindi sopra quando visibile).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `invert-flash-transition`, `invert-flash-transition--blur-forte-senza-zoom`, `invert-flash-transition--solo-wipe`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/invert-flash-transition/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/invert-flash-transition/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[flash-invert-colori]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blur-forte-senza-zoom](../library/techniques/invert-flash-transition/previews/blur-forte-senza-zoom/confronto.json)
- [confronto default](../library/techniques/invert-flash-transition/previews/default/confronto.json)
- [confronto solo-wipe](../library/techniques/invert-flash-transition/previews/solo-wipe/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blur-forte-senza-zoom](../library/techniques/invert-flash-transition/previews/blur-forte-senza-zoom/foglio.jpg) · [default](../library/techniques/invert-flash-transition/previews/default/foglio.jpg) · [solo-wipe](../library/techniques/invert-flash-transition/previews/solo-wipe/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

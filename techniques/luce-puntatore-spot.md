---
id: motion-135
slug: luce-puntatore-spot
name: Cono di luce che isola un punto
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «luce-puntatore-spot»)"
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
keywords: ["cono","luce","che","isola","punto","puntatore","spot"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Cono di luce che isola un punto

## Ricerca · cono luce che isola punto puntatore spot

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-135`, categoria effetto. Un cerchio sfocato fa da maschera di luce: la scena è scura (esposizione ridotta) e solo la zona attorno al punto resta illuminata, con bordo sfumato. Il punto si sposta da un oggetto all'altro come un cerchio parentato al puntatore (o CC Spotlight con From e To). Resa con un velo scuro e una maschera ellittica invertita animata.

## 2. Obiettivo visivo
Un cerchio sfocato (o CC Spotlight con punti From e To) fa da maschera di luce: illumina solo la zona attorno al cursore o all'oggetto, con bordo sfumato. Il cerchio è parentato al puntatore per seguirlo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena scura con il cono di luce sul primo oggetto (in alto a sinistra).
- Fine: Il cono ha raggiunto il secondo oggetto (in basso a destra): il resto è nel buio.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=2318s (38:38–41:47)
- 10 Stupidly Easy Editing Tricks You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=dHj6WflTmdE&t=236s (3:56–5:43)

In After Effects (dalla fonte):
- Ellipse tool con shift per creare un cerchio, poi Fast Box Blur con blur radius 70
- Parent and link del cerchio al livello pointer, così lo segue
- Duplicare lo stroke light-up e rinominarlo increased exposure: fill bianco, opacità 75%, glow rimosso
- Track matte su increased exposure con il cerchio come sorgente
- Lo stroke light-up resta visibile per il glow sul bordo
- Adjustment layer con CC Spotlight sopra un oggetto (checkbox da Motion Essence)
- Sposta il punto From sull'oggetto e il punto To
- Altezza 0
- Aumenta Cone Angle e regola la morbidezza e l'intensità

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `testo` (text, dentro `scena`)
- `oggettoAlto` (shape, dentro `scena`)
- `oggettoBasso` (shape, dentro `scena`)
- `velo` (shape, dentro `frame`)

## 7. Principio di animazione
Un cerchio sfocato (o CC Spotlight con punti From e To) fa da maschera di luce: illumina solo la zona attorno al cursore o all'oggetto, con bordo sfumato. Il cerchio è parentato al puntatore per seguirlo.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `velo.maskInv`: t=`0` → [`xInizio`, `yInizio`, `raggio`, `raggio`, `sfumatura`]; t=`1` → [`xFine`, `yFine`, `raggio`, `raggio`, `sfumatura`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SPOT" | Testo |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del movimento |
| `raggio` | number | 22 | Raggio del cono (% del riquadro) |
| `sfumatura` | number | 70 | Sfumatura del bordo (%) |
| `oscurita` | number | 0.75 | Oscurità fuori dal cono (0-1) |
| `xInizio` | number | 30 | Punto iniziale X (%) |
| `yInizio` | number | 25 | Punto iniziale Y (%) |
| `xFine` | number | 65 | Punto finale X (%) |
| `yFine` | number | 75 | Punto finale Y (%) |
| `colore` | color | "#f4efe6" | Colore del testo e delle forme |
| `coloreOggetto` | color | "#ff6a3d" | Colore degli oggetti |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#1a1c22" | Sfondo |

## 13. Limitazioni tecniche
- Il cerchio di luce è una maschera ellittica sfumata invertita su un velo nero: la zona dentro il cono resta alla luce piena, fuori scende alla «oscurità». Il blur radius 70 di Bart è reso dalla sfumatura (stimata 70%).
- L'«increased exposure» (bianco al 75%) e il bordo glow dello stroke non sono modellati: l'effetto è solo isolamento per oscuramento. CC Spotlight (From/To, Cone Angle) non esiste: il cono è un'ellisse.
- Il movimento del cursore è stimato: due punti con easing power2.inOut; per più tappe comporre più istanze.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `luce-puntatore-spot`, `luce-puntatore-spot--cono-largo-morbido`, `luce-puntatore-spot--salita-destra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/luce-puntatore-spot/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/luce-puntatore-spot/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cono-largo-morbido](../library/techniques/luce-puntatore-spot/previews/cono-largo-morbido/confronto.json)
- [confronto default](../library/techniques/luce-puntatore-spot/previews/default/confronto.json)
- [confronto salita-destra](../library/techniques/luce-puntatore-spot/previews/salita-destra/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9687 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cono-largo-morbido](../library/techniques/luce-puntatore-spot/previews/cono-largo-morbido/foglio.jpg) · [default](../library/techniques/luce-puntatore-spot/previews/default/foglio.jpg) · [salita-destra](../library/techniques/luce-puntatore-spot/previews/salita-destra/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

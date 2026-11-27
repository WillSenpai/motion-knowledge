---
id: motion-042
slug: opposite-direction-slide-swap
name: Scambio con scorrimenti opposti
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «opposite-direction-slide-swap»)"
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
keywords: ["scambio","con","scorrimenti","direzioni","opposte","opposite","direction","slide","swap"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Scambio con scorrimenti opposti

## Ricerca · scambio con scorrimenti direzioni opposte opposite direction slide swap

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-042`, categoria transizione. Due contenuti attraversano lo schermo in direzioni opposte: il primo esce a sinistra (o in alto), il secondo entra da destra (o dal basso). L'easing inOut mette la velocità massima a metà corsa, dove avviene il cambio di contenuto (dissolvenza incrociata brevissima), così lo scambio sembra un unico gesto. Si può scegliere l'asse (equivale a Separate Dimensions).

## 2. Obiettivo visivo
Due elementi o gruppi attraversano lo schermo in direzioni opposte (uno esce a sinistra, l'altro entra da destra, o incrocio verticale) con easing a campana o picco a sinistra; il cambio di contenuto avviene a metà corsa, quando il movimento è più veloce, così lo scambio sembra un unico gesto. Si può separare la dimensione X o Y per muovere un solo asse.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Il primo contenuto al centro, il secondo fuori quadro.
- Fine: Il secondo contenuto al centro, il primo uscito dal lato opposto.

## 5. Riferimenti e provenienza
- Master Realistic Edits in 10 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3yMu6A5u4Kc&t=150s (2:30–3:13)
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=301s (5:01–5:47)
- Make Minimalistic UI Animations to gain attention (bart-vfx) — https://www.youtube.com/watch?v=HCYJBOWvTRw&t=159s (2:39–3:47)
- How to actually edit in Documentary Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=PbBBClzQDUE&t=223s (3:43–4:26)
- Turn Your IG into Magnetic Animation in 2025 (bart-vfx) — https://www.youtube.com/watch?v=_ouYvlbiyOs&t=229s (3:49–4:31)
- The actual breakdown of Apple UI Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cXbcQuS2frM&t=844s (14:04–14:25)

In After Effects (dalla fonte):
- P per la position: keyframe in alto a sinistra e poi a circa 3 secondi nella posizione finale
- Selezionare i keyframe, easy ease e grafico con picco al centro (oppure ricreare il grafico a mano)
- Keyframe di position, poi tasto destro > Separate Dimensions, lasciando solo X
- Passare dal speed graph al value graph e deselezionare Y per vedere solo X
- Curva a forma di U: partenza veloce, centro piatto, fine veloce; poi accelerare il tempo
- Keyframe di Position su tutti i livelli selezionati con P
- Click destro sulle posizioni > Separate Dimensions, eliminare X
- Graph Editor in modalita Value Graph (non Speed): punto superiore verso il basso e inferiore verso l'alto, senza appiattire il centro
- Selezionare tutti i poster, premere P e creare keyframe di posizione.
- Tornare all'inizio e spostare i poster di destra, centro e sinistra in basso, quelli in alto in verso opposto.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppoA` (group, dentro `frame`)
- `testoA` (text, dentro `gruppoA`)
- `gruppoB` (group, dentro `frame`)
- `testoB` (text, dentro `gruppoB`)

## 7. Principio di animazione
Due elementi o gruppi attraversano lo schermo in direzioni opposte (uno esce a sinistra, l'altro entra da destra, o incrocio verticale) con easing a campana o picco a sinistra; il cambio di contenuto avviene a metà corsa, quando il movimento è più veloce, così lo scambio sembra un unico gesto. Si può separare la dimensione X o Y per muovere un solo asse.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `gruppoA.translate`: t=`0` → [`0`, `0`]; t=`1` → `direzione` (per opzione) (`easing`)
- `gruppoB.translate`: t=`0` → `direzione` (per opzione); t=`1` → [`0`, `0`] (`easing`)
- `gruppoA.opacity`: t=`0` → `1`; t=`0.42` → `1`; t=`0.58` → `0` (`linear`)
- `gruppoB.opacity`: t=`0` → `0`; t=`0.42` → `0`; t=`0.58` → `1` (`linear`)

## 10. Curve di easing
- `easing`: power3.inOut (alternative: power4.inOut, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "PRIMA" | Contenuto che esce |
| `testoB` | string | "DOPO" | Contenuto che entra |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `direzione` | enum | "orizzontale" | Asse dello scorrimento |
| `distanza` | number | 1300 | Distanza di corsa orizzontale (px; sull'asse verticale x1,4) |
| `easing` | easing | "power3.inOut" | Easing (velocità massima a metà) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `colorA` | color | "#f4efe6" | Colore del contenuto che esce |
| `colorB` | color | "#d97757" | Colore del contenuto che entra |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il cambio avviene tra il 42% e il 58% della durata, intorno al picco di velocità di power3.inOut: valori stimati.
- La curva a U / picco al centro dei tutorial è approssimata da una inOut GSAP; la forma esatta del Graph Editor non è replicata.
- Durata di 3 s nel tutorial (con tempo accelerato): qui 45 fotogrammi (1,5 s), stimati.
- Nei tutorial gli oggetti sono poster o gruppi con maschere: qui due testi, il contenuto va duplicato per usarli con altri elementi.
- La distanza verticale è la orizzontale moltiplicata per 1,4 (1920 contro 1080 di quadro).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `opposite-direction-slide-swap`, `opposite-direction-slide-swap--rapida`, `opposite-direction-slide-swap--verticale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/opposite-direction-slide-swap/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/opposite-direction-slide-swap/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/opposite-direction-slide-swap/previews/default/confronto.json)
- [confronto rapida](../library/techniques/opposite-direction-slide-swap/previews/rapida/confronto.json)
- [confronto verticale](../library/techniques/opposite-direction-slide-swap/previews/verticale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9981 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/opposite-direction-slide-swap/previews/default/foglio.jpg) · [rapida](../library/techniques/opposite-direction-slide-swap/previews/rapida/foglio.jpg) · [verticale](../library/techniques/opposite-direction-slide-swap/previews/verticale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

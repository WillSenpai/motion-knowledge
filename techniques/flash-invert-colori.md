---
id: motion-057
slug: flash-invert-colori
name: Flash di inversione colori
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «flash-invert-colori»)"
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
keywords: ["flash","inversione","colori","invert"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Flash di inversione colori

## Ricerca · flash inversione colori invert

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-057`, categoria effetto. Un livello di regolazione di un solo fotogramma con Invert inverte i colori sul colpo (testo chiaro su scuro diventa scuro su chiaro): sull'impatto di un beat. Il passaggio si può ammorbidire (Blend with Original da 0 a 100) o limitare a un cerchio o a un rettangolo arrotondato. Implementato con un riquadro bianco in fusione difference, che dà esattamente l'inverso dei colori sottostanti.

## 2. Obiettivo visivo
Un adjustment layer di un frame con Invert (e Tint), oppure a maschera circolare o contorno arrotondato, inverte i colori sul colpo; il blend con l'originale da 0 a 100 rende il passaggio morbido.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena normale (testo chiaro su fondo scuro).
- Fine: Scena normale: l'inversione dura un solo fotogramma (il 5) e poi sparisce.

## 5. Riferimenti e provenienza
- Perfect Transition for 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=6LUWine037A&t=68s (1:08–1:36)
- Master the Viral IG Effect (bart-vfx) — https://www.youtube.com/watch?v=99R13T6YZ4o&t=44s (0:44–0:44)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=729s (12:09–12:30)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=96s (1:36–2:21)
- This animation is not for beginners (bart-vfx) — https://www.youtube.com/watch?v=hrMDzK2v2bA&t=552s (9:12–10:19)
- Full 3D Animation Tutorial (Watch me edit) (bart-vfx) — https://www.youtube.com/watch?v=qsFpXYhL15A&t=470s (7:50–8:56)

In After Effects (dalla fonte):
- Aggiungere un terzo livello di regolazione trimmato a 1 frame, posizionato dietro gli altri livelli di regolazione
- Applicare l'effetto Invert
- Applicare l'effetto Tint sullo stesso livello per correggere la dominante rosa generata dall'inversione
- Layer > New > Adjustment Layer
- Effetto Invert applicato al livello
- Tint opzionale per colorare i testi se la scena non è in bianco e nero
- Nuovo adjustment layer in cima alla timeline, aggiungere Invert e Tint
- Tagliare il layer a un frame
- Applica Invert
- Keyframe Blend with Original a un frame dal layer, poi 100%

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `inversione` (shape, dentro `frame`)

## 7. Principio di animazione
Un adjustment layer di un frame con Invert (e Tint), oppure a maschera circolare o contorno arrotondato, inverte i colori sul colpo; il blend con l'originale da 0 a 100 rende il passaggio morbido.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `inversione.opacity`: t=`0` → `0`; t=`0.363636` → `0`; t=`0.454545` → `mescola` (`easing`); t=`0.545455` → `0` (`power3.in`); t=`1` → `0`

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FLASH" | Testo |
| `durationInFrames` | integer | 12 | Durata (fotogrammi) |
| `forma` | enum | "pieno" | Area dell'inversione |
| `mescola` | number | 1 | Blend with Original (0-1: 1 = inversione completa) |
| `easing` | easing | "power2.out" | Easing della salita del blend |
| `raggioRettangolo` | number | 120 | Angoli del rettangolo arrotondato (px) |
| `coloreChiaro` | color | "#27303f" | Scena (alto) |
| `coloreScuro` | color | "#0d1117" | Scena (basso) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#000000" | Sfondo |

## 13. Limitazioni tecniche
- Default da Bart: livello di 1 fotogramma, Blend with Original 100%. I keyframe sono posti per una durata di 12 fotogrammi (flash sul fotogramma 5): se si cambia la durata, il fotogramma del flash si sposta (t = 5 / (durata - 1)).
- L'inversione è un riquadro bianco in fusione difference: equivale a Invert su un adjustment layer. Il Tint che corregge la dominante rosa e il Tint per colorare i testi non sono modellati (qui non c'è dominante da correggere).
- Il cerchio (900 px) e il rettangolo arrotondato (820x1100 px, angoli parametrici) sono centrati: dimensioni stimate. La maschera è netta, non sfumata.
- Ritorno a 0 con power3.in (uscita). Il salto di un fotogramma si legge come flash perché il fotogramma 4 è a 0.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `flash-invert-colori`, `flash-invert-colori--cerchio`, `flash-invert-colori--rettangolo-morbido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/flash-invert-colori/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/flash-invert-colori/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cerchio](../library/techniques/flash-invert-colori/previews/cerchio/confronto.json)
- [confronto default](../library/techniques/flash-invert-colori/previews/default/confronto.json)
- [confronto rettangolo-morbido](../library/techniques/flash-invert-colori/previews/rettangolo-morbido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9937 · 21 fotogrammi diversi |
| Estetica | fogli guardati | sì (Fotogramma 5 (il flash) guardato in entrambi i motori (23/11): inversione visibile e uguale; i fogli precedenti non lo includevano) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cerchio](../library/techniques/flash-invert-colori/previews/cerchio/foglio.jpg) · [default](../library/techniques/flash-invert-colori/previews/default/foglio.jpg) · [rettangolo-morbido](../library/techniques/flash-invert-colori/previews/rettangolo-morbido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

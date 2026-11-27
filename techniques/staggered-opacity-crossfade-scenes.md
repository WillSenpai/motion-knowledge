---
id: motion-092
slug: staggered-opacity-crossfade-scenes
name: Dissolvenza incrociata sfalsata tra scene
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «staggered-opacity-crossfade-scenes»)"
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
keywords: ["dissolvenza","incrociata","sfalsata","tra","scene","staggered","opacity","crossfade","scenes"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Dissolvenza incrociata sfalsata tra scene

## Ricerca · dissolvenza incrociata sfalsata tra scene staggered opacity crossfade scenes

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-092`, categoria transizione. Le asset della scena A passano da 100 a 0 e quelle della scena B da 0 a 100 con tempi sfalsati: prima lo sfondo, poi il personaggio, poi il testo. Le scene si passano il testimone in ordine di profondità invece di sparire tutte insieme; la scena B entra con un leggero scorrimento. Ogni finestra di dissolvenza è un parametro (t 0-1).

## 2. Obiettivo visivo
Le asset della scena A passano da 100 a 0 e quelle della scena B da 0 a 100 con tempi sfalsati (prima lo sfondo, poi i personaggi, poi il testo): le scene si passano il testimone in ordine di profondità invece di sparire tutte insieme.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena A completa (sfondo, personaggio, testo), scena B invisibile.
- Fine: Scena B completa, scena A invisibile.

## 5. Riferimenti e provenienza
- My Techniques for Viral 3D Editing (bart-vfx) — https://www.youtube.com/watch?v=ADv2S5wsB54&t=315s (5:15–5:58)
- How to Actually Combine 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=_2nlM1UoWqo&t=261s (4:21–5:11)
- Master 3D Editing Under 20 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=sebd9Y_g3g4&t=547s (9:07–11:44)
- Master UI Animations in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=ybI9bjMJgqE&t=982s (16:22–17:29)

In After Effects (dalla fonte):
- Impostare i keyframe di opacita di tutti gli asset nello stesso momento, con valori 100 e 0
- Scalare il tempo: far partire prima gli asset di sfondo della scena A
- Spostare un asset della scena B (es. 'Motion Essence 9') leggermente avanti nel tempo
- Il testo in primo piano esce in un momento diverso
- Keyframe di Opacity sullo sfondo 1 da 100 a 0 percento
- Keyframe di Opacity sul personaggio 2 da 0 a 100 percento (T per trovare il parametro)
- Dissolvenza del testo secondario
- D sul layer, keyframe di opacità, tornare all'inizio e impostare 0%
- Tagliare e sfumare i testi sovrapposti per eliminare i tag fastidiosi
- Easy Ease sui keyframe di opacità, trascinare un keyframe per sincronizzare

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scenaA` (group, dentro `frame`)
- `sfondoA` (shape, dentro `scenaA`)
- `personaggioA` (shape, dentro `scenaA`)
- `testoA` (text, dentro `scenaA`)
- `scenaB` (group, dentro `frame`)
- `sfondoB` (shape, dentro `scenaB`)
- `personaggioB` (shape, dentro `scenaB`)
- `testoB` (text, dentro `scenaB`)

## 7. Principio di animazione
Le asset della scena A passano da 100 a 0 e quelle della scena B da 0 a 100 con tempi sfalsati (prima lo sfondo, poi i personaggi, poi il testo): le scene si passano il testimone in ordine di profondità invece di sparire tutte insieme.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `sfondoA.opacity`: t=`0` → `1`; t=`aSfondoDa` → `1`; t=`aSfondoA` → `0` (`easing`)
- `personaggioA.opacity`: t=`0` → `1`; t=`aPersDa` → `1`; t=`aPersA` → `0` (`easing`)
- `testoA.opacity`: t=`0` → `1`; t=`aTestoDa` → `1`; t=`aTestoA` → `0` (`easing`)
- `sfondoB.opacity`: t=`0` → `0`; t=`bSfondoDa` → `0`; t=`bSfondoA` → `1` (`easing`)
- `personaggioB.opacity`: t=`0` → `0`; t=`bPersDa` → `0`; t=`bPersA` → `1` (`easing`)
- `testoB.opacity`: t=`0` → `0`; t=`bTestoDa` → `0`; t=`bTestoA` → `1` (`easing`)
- `personaggioB.translate`: t=`0` → [`0`, `scorrimento`]; t=`bPersDa` → [`0`, `scorrimento`]; t=`bPersA` → [`0`, `0`] (`expo.out`)
- `testoB.translate`: t=`0` → [`0`, `scorrimento`]; t=`bTestoDa` → [`0`, `scorrimento`]; t=`bTestoA` → [`0`, `0`] (`expo.out`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `testoA` | string | "SCENA A" | Testo della scena A |
| `testoB` | string | "SCENA B" | Testo della scena B |
| `sfondoA` | color | "#2b3a67" | Sfondo A |
| `sfondoB` | color | "#c04a5d" | Sfondo B |
| `personaggioA` | color | "#f2b84b" | Personaggio A |
| `personaggioB` | color | "#6ad1c0" | Personaggio B |
| `easing` | easing | "power2.inOut" | Easing delle dissolvenze (Easy Ease) |
| `scorrimento` | number | 60 | Spostamento verticale in ingresso della scena B (px) |
| `aSfondoDa` | number | 0 | A · sfondo: inizio dissolvenza (t) |
| `aSfondoA` | number | 0.5 | A · sfondo: fine (t) |
| `aPersDa` | number | 0.15 | A · personaggio: inizio (t) |
| `aPersA` | number | 0.65 | A · personaggio: fine (t) |
| `aTestoDa` | number | 0.3 | A · testo: inizio (t) |
| `aTestoA` | number | 0.8 | A · testo: fine (t) |
| `bSfondoDa` | number | 0.1 | B · sfondo: inizio dissolvenza in entrata (t) |
| `bSfondoA` | number | 0.6 | B · sfondo: fine (t) |
| `bPersDa` | number | 0.3 | B · personaggio: inizio (t) |
| `bPersA` | number | 0.8 | B · personaggio: fine (t) |
| `bTestoDa` | number | 0.5 | B · testo: inizio (t) |
| `bTestoA` | number | 1 | B · testo: fine (t) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo del quadro |

## 13. Limitazioni tecniche
- Valori dal tutorial: opacità A 100 → 0, B 0 → 100, Easy Ease, ordine sfondo → personaggi → testo con finestre sfalsate. Le finestre di default (0-0,5 / 0,15-0,65 / 0,3-0,8 per A e 0,1-0,6 / 0,3-0,8 / 0,5-1 per B) sono stime: nel tutorial gli sfasamenti sono a occhio.
- Ogni livello ha inizio e fine esplicite (12 parametri in t) perché la spec non ha aritmetica sui tempi; i valori devono restare ordinati (inizio ≤ fine).
- Con i default a metà durata alcuni livelli di A e B sono contemporaneamente semi-visibili: si vede il fondo del quadro nei punti dove nessuno sfondo copre.
- Lo scorrimento della scena B è un'aggiunta (capacità translate della voce): con scorrimento 0 resta una dissolvenza pura.
- I tag da eliminare tagliando e sfumando i testi sovrapposti, il livello Bluetooth e F9 non sono modellati.
- Gli sfondi hanno zIndex -1 dentro il gruppo: senza, un elemento assoluto coprirebbe personaggio e testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `staggered-opacity-crossfade-scenes`, `staggered-opacity-crossfade-scenes--stretto`, `staggered-opacity-crossfade-scenes--testo-in-ritardo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/staggered-opacity-crossfade-scenes/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/staggered-opacity-crossfade-scenes/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/staggered-opacity-crossfade-scenes/previews/default/confronto.json)
- [confronto stretto](../library/techniques/staggered-opacity-crossfade-scenes/previews/stretto/confronto.json)
- [confronto testo-in-ritardo](../library/techniques/staggered-opacity-crossfade-scenes/previews/testo-in-ritardo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9914 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/staggered-opacity-crossfade-scenes/previews/default/foglio.jpg) · [stretto](../library/techniques/staggered-opacity-crossfade-scenes/previews/stretto/foglio.jpg) · [testo-in-ritardo](../library/techniques/staggered-opacity-crossfade-scenes/previews/testo-in-ritardo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

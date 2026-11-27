---
id: motion-167
slug: miniatura-sincronizzata-frame
name: Miniatura sincronizzata al frame
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «miniatura-sincronizzata-frame»)"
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
keywords: ["miniatura","sincronizzata","frame"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Miniatura sincronizzata al frame

## Ricerca · miniatura sincronizzata frame

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-167`, categoria ui. La miniatura cambia scala in Y con gli stessi tempi e la stessa curva del frame che si schiaccia e si apre, e compare con opacità da 0: il contenuto segue il contenitore invece di restare fermo. Equivale a keyframe di Scale (proporzioni sbloccate) allineati a quelli del frame.

## 2. Obiettivo visivo
La miniatura cambia scala in Y insieme al frame che si schiaccia e compare con opacità da 0, con motion blur per un passaggio morbido.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Frame schiacciato, miniatura compressa in Y e invisibile.
- Fine: Frame aperto, miniatura a scala 1 e opaca.

## 5. Riferimenti e provenienza
- Top 1% of Video Editors Use This Method | After Effects (bart-vfx) — https://www.youtube.com/watch?v=DWvQGvRl1lI&t=137s (2:17–3:01)

In After Effects (dalla fonte):
- Tasto S sulla miniatura, keyframe di Scale allineato con quello del frame
- Deseleziona Constrain Proportions e regola Y sulla posizione del frame
- Trim della miniatura all'ultimo keyframe; Shift+T per l'Opacity
- Keyframe di Opacity a 0 percento all'inizio
- Motion blur sulla composizione, con i valori copiati dalle impostazioni avanzate del comp (non dati nel digest)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cornice` (shape, dentro `frame`)
- `miniatura` (image, dentro `frame`)

## 7. Principio di animazione
La miniatura cambia scala in Y insieme al frame che si schiaccia e compare con opacità da 0, con motion blur per un passaggio morbido.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `cornice.height`: t=`0` → `altezzaIniziale`; t=`1` → `altezza` (`easing`)
- `miniatura.scale`: t=`0` → [`1`, `scalaYIniziale`]; t=`1` → [`1`, `1`] (`easing`)
- `miniatura.opacity`: t=`0` → `0`; t=`0.35` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `immagine` | string | "" | Miniatura: file o URL (vuoto = gradiente) |
| `larghezzaCornice` | number | 760 | Larghezza del frame (px) |
| `altezza` | number | 560 | Altezza finale del frame (px) |
| `altezzaIniziale` | number | 160 | Altezza schiacciata del frame (px) |
| `scalaYIniziale` | number | 0.18 | Scala Y iniziale della miniatura (altezza interna schiacciata / 480) |
| `coloreCornice` | color | "#26364a" | Colore del frame |

## 13. Limitazioni tecniche
- Il motion blur del comp (valori non dati nel digest) non è modellato.
- Stimati: altezza schiacciata 160 px e scala Y iniziale 0,18 (circa 80 px di contenuto su 480: tenerli coerenti se si cambia altezza); frame 760x560, miniatura 680x480.
- Dato dal digest: opacità iniziale 0%. Senza il parametro immagine si vede un gradiente.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `miniatura-sincronizzata-frame`, `miniatura-sincronizzata-frame--frame-alto`, `miniatura-sincronizzata-frame--lento`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/miniatura-sincronizzata-frame/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/miniatura-sincronizzata-frame/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/miniatura-sincronizzata-frame/previews/default/confronto.json)
- [confronto frame-alto](../library/techniques/miniatura-sincronizzata-frame/previews/frame-alto/confronto.json)
- [confronto lento](../library/techniques/miniatura-sincronizzata-frame/previews/lento/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9057 · 12 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/miniatura-sincronizzata-frame/previews/default/foglio.jpg) · [frame-alto](../library/techniques/miniatura-sincronizzata-frame/previews/frame-alto/foglio.jpg) · [lento](../library/techniques/miniatura-sincronizzata-frame/previews/lento/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

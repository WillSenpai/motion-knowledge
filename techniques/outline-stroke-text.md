---
id: motion-077
slug: outline-stroke-text
name: Testo solo contorno
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «outline-stroke-text»)"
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
keywords: ["testo","solo","contorno","outline","stroke","text"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo solo contorno

## Ricerca · testo solo contorno outline stroke text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-077`, categoria testo. Il testo ha solo lo stroke (riempimento disattivato). Entra da sinistra con coda lunga; sotto resta una copia piena che compare quando il contorno arriva al centro, e un alone (Deep Glow) si accende con il riempimento.

## 2. Obiettivo visivo
Il riempimento viene sostituito dallo stroke (testo solo contorno, a volte con opacità ridotta e scala maggiore); sotto può stare una copia piena che compare quando lo stroke arriva al centro, o un alone sfocato in basso.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Niente: il contorno non è ancora entrato.
- Fine: Contorno al centro con la copia piena e l'alone sotto.

## 5. Riferimenti e provenienza
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=687s (11:27–12:48)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=1262s (21:02–22:08)
- Use These 3 Text Effects to Grab Attention! (bart-vfx) — https://www.youtube.com/watch?v=SjHOJHyC4QM&t=0s (0:00–0:28)
- Simple Techniques I Use to Make Fire Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Wad0DnIHg3s&t=198s (3:18–3:40)
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=27s (0:27–0:56)

In After Effects (dalla fonte):
- White BG sotto il terzo soggetto, trim al suo livello
- Type tool, fill disattivato e stroke attivato con colore dal codice
- Keyframe di position con picco ripido a sinistra
- Duplicare il testo, cambiarlo in un secondo cognome e spostarlo da sinistra (X verso sinistra) con keyframe; ridurre lo stroke
- Ctrl+D sul layer testo '3 pointer'; sul layer inferiore attivare Stroke col colore del fill e disattivare il Fill; scalare un po'
- Keyframe di posizione dello stroke spostato di 3 frame verso destra; movimento da destra a sinistra
- Fill riattivato quando lo stroke arriva al centro, con trim; sfasamento di un frame
- Deep Glow applicato quando il fill si attiva
- Ctrl+T, scrivere 'stroke', ricentrare, ingrandire
- sostituire Fill con Stroke

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `blocco` (group, dentro `frame`)
- `pieno` (text, dentro `blocco`)
- `contorno` (text, dentro `blocco`)

## 7. Principio di animazione
Il riempimento viene sostituito dallo stroke (testo solo contorno, a volte con opacità ridotta e scala maggiore); sotto può stare una copia piena che compare quando lo stroke arriva al centro, o un alone sfocato in basso.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `contorno.translate`: t=`0` → [`distanza`, `0`]; t=`1` → [`0`, `0`] (`easing`)
- `contorno.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`)
- `pieno.opacity`: t=`0` → `0`; t=`0.7` → `0`; t=`1` → `1` (`power2.out`)
- `pieno.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`0.7` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `glow`, `0.8`] (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "STROKE" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `spessore` | number | 5 | Spessore del contorno (px) |
| `distanza` | number | 60 | Distanza di partenza da sinistra (% della larghezza del testo) |
| `glow` | number | 40 | Raggio dell'alone quando il riempimento si accende (px; 0 = nessuno) |
| `colorStroke` | color | "#ffffff" | Colore del contorno |
| `colorFill` | color | "#ffffff" | Colore del riempimento |
| `coloreGlow` | color | "#7aa8ff" | Colore dell'alone |
| `easing` | easing | "expo.out" | Easing dell'arrivo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Stroke con -webkit-text-stroke (centrato sul bordo del glifo).
- Lo sfasamento di 1 fotogramma e lo spostamento di 3 fotogrammi del lotto sono stimati nel 70% di durata in cui il riempimento resta spento.
- Deep Glow è a pagamento: l'alone è un drop-shadow, approssimazione.
- Lo stroke del secondo cognome da sinistra e la maschera sfumata in basso non sono modellati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `outline-stroke-text`, `outline-stroke-text--rosso`, `outline-stroke-text--spesso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/outline-stroke-text/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/outline-stroke-text/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/outline-stroke-text/previews/default/confronto.json)
- [confronto rosso](../library/techniques/outline-stroke-text/previews/rosso/confronto.json)
- [confronto spesso](../library/techniques/outline-stroke-text/previews/spesso/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9949 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/outline-stroke-text/previews/default/foglio.jpg) · [rosso](../library/techniques/outline-stroke-text/previews/rosso/foglio.jpg) · [spesso](../library/techniques/outline-stroke-text/previews/spesso/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

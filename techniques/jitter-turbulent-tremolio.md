---
id: motion-051
slug: jitter-turbulent-tremolio
name: Tremolio jitter con Turbulent Displace
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «jitter-turbulent-tremolio»)"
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
keywords: ["tremolio","jitter","con","turbulent","displace"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Tremolio jitter con Turbulent Displace

## Ricerca · tremolio jitter con turbulent displace

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-051`, categoria effetto. Cornice e testo tremano come disegnati a mano o futuristici: un Turbulent Displace con Amount e Size circa 11-15 il cui seme casuale cambia a scatti (Random Seed con espressione time*6, circa 6 cambi al secondo). Implementato con un filtro SVG feTurbulence + feDisplacementMap con seme animato; lo stesso filtro si applica a ogni elemento correlato.

## 2. Obiettivo visivo
Turbulent Displace con Amount e Size circa 11-15 e random seed o evolution a scatti fa tremare contorni, cornici e testo come disegnati a mano o futuristici; lo stesso valore, leggermente variato, si copia sugli elementi correlati.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cornice e testo già distorti dal primo fotogramma (seme 0): il tremolio è costante.
- Fine: Stessa distorsione con un altro seme: la forma cambia a scatti a ogni fotogramma in cui il seme intero avanza.

## 5. Riferimenti e provenienza
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=366s (6:06–6:28)
- Create Unique Handwritten Text in After Effects (bart-vfx) — https://www.youtube.com/watch?v=P6gIodnFam0&t=108s (1:48–2:46)
- Use that Viral Editing Trick for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=cxLqNIKZnMU&t=238s (3:58–4:39)
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=106s (1:46–2:27)
- 12 FPS for 3D Editing is Epic (Part 2 of Recreating Intro) (bart-vfx) — https://www.youtube.com/watch?v=m59_0u0J7Kc&t=160s (2:40–3:23)
- 5 Text Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=oveMo0zgiqI&t=784s (13:04–13:46)

In After Effects (dalla fonte):
- Livello di regolazione 'jitter' con Turbulent Displace
- Amount a 12 e Size a 12
- Evolution: Random Seed con Alt+click sullo stopwatch, espressione time*6
- applicare Turbulent Displace
- Amount tra 4 e 6 (valori provati dal relatore)
- Size 8, poi aumentata
- Complexity 2 (da 3)
- Evolution: Alt+clic su Random Seed, inserire 'time'; valore provato 20, scelto 5
- Adjustment Layer 'turbulent' con effetto Turbulent Displace
- Amount 12 e Size 12 (il video dice che l'aspetto di partenza non e quello voluto e lo porta a 12)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `contenuto` (group, dentro `frame`)
- `cornice` (shape, dentro `contenuto`)
- `testo` (text, dentro `contenuto`)

## 7. Principio di animazione
Turbulent Displace con Amount e Size circa 11-15 e random seed o evolution a scatti fa tremare contorni, cornici e testo come disegnati a mano o futuristici; lo stesso valore, leggermente variato, si copia sugli elementi correlati.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `ampiezza`; t=`1` → `ampiezza`
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenza`
- `fx.seed`: t=`0` → `0`; t=`1` → `variazioni`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "JITTER" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `ampiezza` | number | 15 | Ampiezza della distorsione (Amount, scala del filtro in px) |
| `frequenza` | number | 0.04 | Frequenza del rumore (Size: valore alto = rumore più fine) |
| `variazioni` | integer | 6 | Cambi di seme nella durata (time*6 = 6 al secondo: 6 in 30 fotogrammi) |
| `coloreCornice` | color | "#ffb27a" | Colore della cornice |
| `spessore` | number | 8 | Spessore della cornice (px) |
| `larghezzaCornice` | number | 800 | Larghezza della cornice (px) |
| `altezzaCornice` | number | 420 | Altezza della cornice (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Filtro SVG feTurbulence (fractalNoise, 2 ottave) + feDisplacementMap identico nei due motori; il seme è la traccia seed, intero per fotogramma (floor), senza casualità reale: il risultato è deterministico. In HyperFrames usa il campionatore.
- Stimati: Amount di After Effects non è in px del filtro SVG (feDisplacementMap sposta al massimo ±scala/2); default 15 per il valore citato (11-15). Size 12-15 di After Effects è reso con frequenza 0,04 (stima, regolabile). Complexity 1-3 non modellata: il filtro ha 2 ottave fisse.
- Il seme cresce da 0 a variazioni lungo la durata (espressione time*6 = 6 cambi al secondo, perciò 6 su 30 fotogrammi); con durate più lunghe alza «variazioni» in proporzione.
- Il filtro agisce sull'intero gruppo «contenuto»: per applicarlo a un altro elemento usa style.filter = "url(#fx)". Il valore si copia, leggermente variato, sugli elementi correlati con più filtri e semi diversi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `jitter-turbulent-tremolio`, `jitter-turbulent-tremolio--forte`, `jitter-turbulent-tremolio--sottile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/jitter-turbulent-tremolio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/jitter-turbulent-tremolio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/jitter-turbulent-tremolio/previews/default/confronto.json)
- [confronto forte](../library/techniques/jitter-turbulent-tremolio/previews/forte/confronto.json)
- [confronto sottile](../library/techniques/jitter-turbulent-tremolio/previews/sottile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9990 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/jitter-turbulent-tremolio/previews/default/foglio.jpg) · [forte](../library/techniques/jitter-turbulent-tremolio/previews/forte/foglio.jpg) · [sottile](../library/techniques/jitter-turbulent-tremolio/previews/sottile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

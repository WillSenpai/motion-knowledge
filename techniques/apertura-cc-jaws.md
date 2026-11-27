---
id: motion-177
slug: apertura-cc-jaws
name: Apertura a sipario (CC Jaws)
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «apertura-cc-jaws»)"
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
keywords: ["apertura","sipario","jaws","cc"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Apertura a sipario (CC Jaws)

## Ricerca · apertura sipario jaws cc

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-177`, categoria transizione. La scena è chiusa in una fessura al centro e si apre fino a coprire il quadro: CC Jaws con altezza che cresce da 0% e direzione 90 (apertura dai lati, come un sipario). Implementata con un ritaglio rettangolare animato (clip) sul gruppo della scena; la direzione può essere orizzontale o verticale.

## 2. Obiettivo visivo
CC Jaws con altezza che cresce da 0% e direzione 90 apre la scena dai lati come un sipario.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena invisibile: ritaglio di larghezza zero al centro (sul fondo scuro).
- Fine: Scena aperta a tutto quadro.

## 5. Riferimenti e provenienza
- Watch Me Edit 3D Animation From Scratch: BartVFX (bart-vfx) — https://www.youtube.com/watch?v=UzSu6cfVEC8&t=60s (1:00–1:22)

In After Effects (dalla fonte):
- Applicare CC Jaws allo sfondo
- Height a 0% (piatto), direction a 90
- Keyframe di apertura da 0%, spostare avanti e aprire lentamente

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scenaFondo` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)

## 7. Principio di animazione
CC Jaws con altezza che cresce da 0% e direzione 90 apre la scena dai lati come un sipario.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `scena.clip`: t=`0` → `orientamento` (per opzione); t=`1` → [`0`, `0`, `0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "APERTURA" | Testo della scena |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `orientamento` | enum | "orizzontale" | Direzione di apertura (orizzontale = dai lati, verticale = dall'alto e dal basso) |
| `easing` | easing | "power2.inOut" | Easing dell'apertura |
| `coloreScena` | color | "#d94a2b" | Colore della scena che si apre |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 160 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- CC Jaws ha denti (Overlap, Shape) e un bordo: qui è un ritaglio rettangolare netto, senza dentellatura.
- Nel tutorial l'apertura parte da 0%, si sposta avanti nel tempo e si apre «lentamente»: durata di 36 fotogrammi ed easing power2.inOut sono stimati.
- Direzione 90 (apertura dai lati) = parametro orientamento «orizzontale»; «verticale» è una variante non citata nel tutorial.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `apertura-cc-jaws`, `apertura-cc-jaws--lenta`, `apertura-cc-jaws--verticale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/apertura-cc-jaws/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/apertura-cc-jaws/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/apertura-cc-jaws/previews/default/confronto.json)
- [confronto lenta](../library/techniques/apertura-cc-jaws/previews/lenta/confronto.json)
- [confronto verticale](../library/techniques/apertura-cc-jaws/previews/verticale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.6200 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/apertura-cc-jaws/previews/default/foglio.jpg) · [lenta](../library/techniques/apertura-cc-jaws/previews/lenta/foglio.jpg) · [verticale](../library/techniques/apertura-cc-jaws/previews/verticale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

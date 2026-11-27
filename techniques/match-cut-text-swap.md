---
id: motion-128
slug: match-cut-text-swap
name: Match cut e cambio testo nascosto dal movimento
category: transizione
difficulty: intermediate
version: 1.0.1
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «match-cut-text-swap»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["match","cut","cambio","testo","nascosto","dal","movimento","text","swap"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Match cut e cambio testo nascosto dal movimento

## Ricerca · match cut cambio testo nascosto dal movimento text swap

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-128`, categoria transizione. Due parole sono allineate nella stessa posizione e si muovono nella stessa direzione: il taglio avviene a circa 23 fotogrammi, sul picco del movimento, così il cambio sembra un unico gesto. La parola uscente viene spostata lateralmente come ponte.

## 2. Obiettivo visivo
Due soggetti o parole sono allineati nella stessa posizione e con movimento nella stessa direzione: il taglio avviene quando combaciano (es. il numero della maglia) o a circa 23 frame sul movimento, così il cambio sembra un unico movimento; il soggetto uscente può essere tagliato e spostato lateralmente come ponte.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo A al centro; B fuori dal quadro, nascosto.
- Fine: Testo B al centro; A uscito.

## 5. Riferimenti e provenienza
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=277s (4:37–5:41)
- Learn Movement and Transitions for 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=DzSmyKPqCa0&t=267s (4:27–5:31)
- The Only Movement You Need To Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I3nEgsPc0mQ&t=625s (10:25–11:13)

In After Effects (dalla fonte):
- Secondo soggetto: T per abbassare l'opacità, 3D attivato, position copiata dal primo soggetto
- Vista custom 1 per verificare che le Z siano uguali; poi scala e rotazione Z per far combaciare il numero
- Riportare l'opacità al 100% e trim del primo soggetto insieme al logo
- Tagliare il layer quando scompare
- Ricentrare e spostare a sinistra con X
- Allontanare con Z
- Duplicare il null di controllo, keyframe, parent 3 a 4
- Duplicare le parole con Ctrl+C e Ctrl+V sopra, cambiare il testo e posizionarlo al centro
- Keyframe di posizione su entrambe, avanzare di 23 fotogrammi e spostare la nuova parola in direzione uguale
- Selezionare i keyframe, F9, Graph Editor e spingere la curva a sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppoA` (group, dentro `frame`)
- `testoA` (text, dentro `gruppoA`)
- `gruppoB` (group, dentro `frame`)
- `testoB` (text, dentro `gruppoB`)

## 7. Principio di animazione
Due soggetti o parole sono allineati nella stessa posizione e con movimento nella stessa direzione: il taglio avviene quando combaciano (es. il numero della maglia) o a circa 23 frame sul movimento, così il cambio sembra un unico movimento; il soggetto uscente può essere tagliato e spostato lateralmente come ponte.

## 8. Scomposizione temporale
Default: 46 fotogrammi a 30 fps (0-45).

## 9. Keyframe e trasformazioni
- `gruppoA.translate`: t=`0` → [`0`, `0`]; t=`1` → `direzione` (per opzione) (`easing`)
- `gruppoB.translate`: t=`0` → `direzione` (per opzione); t=`1` → [`0`, `0`] (`easing`)
- `gruppoA.opacity`: t=`0` → `1`; t=`0.488889` → `1`; t=`0.511111` → `0` (`linear`); t=`1` → `0`
- `gruppoB.opacity`: t=`0` → `0`; t=`0.488889` → `0`; t=`0.511111` → `1` (`linear`); t=`1` → `1`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "FORMA" | Testo A (uscente) |
| `testoB` | string | "FORMA" | Testo B (entrante) |
| `durationInFrames` | integer | 46 | Durata (fotogrammi) |
| `distanza` | number | 900 | Distanza di spostamento (px) |
| `direzione` | enum | "sinistra" | Direzione del movimento |
| `easing` | easing | "expo.out" | Easing del movimento |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `colorA` | color | "#f4efe6" | Colore A |
| `colorB` | color | "#ff8a3d" | Colore B |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valore dichiarato: taglio a circa 23 fotogrammi (t=0,5 su 46 fotogrammi = fotogramma 23). Il taglio è fisso a metà durata.
- Il match su un oggetto reale (numero della maglia, scala e rotazione Z in 3D) non è modellato: qui è un movimento 2D condiviso dalle due parole.
- Distanza e easing stimati; Graph Editor «curva a sinistra» ≈ expo.out.
- Il taglio dura un fotogramma: i keyframe sono sui fotogrammi 22 e 23 (a 46 fotogrammi). Con due keyframe sullo stesso fotogramma (0,5 e 0,52 arrotondati a 23) Remotion e HyperFrames mostravano valori diversi sul fotogramma del taglio (SSIM 0,95). Con durate diverse da 46 il taglio si sposta in proporzione.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `match-cut-text-swap`, `match-cut-text-swap--destra-corto`, `match-cut-text-swap--parole-diverse`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/match-cut-text-swap/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/match-cut-text-swap/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/match-cut-text-swap/previews/default/confronto.json)
- [confronto destra-corto](../library/techniques/match-cut-text-swap/previews/destra-corto/confronto.json)
- [confronto parole-diverse](../library/techniques/match-cut-text-swap/previews/parole-diverse/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9984 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Fogli guardati dopo la correzione v1.0.1 (23/11): i due motori coincidono anche sul fotogramma del taglio / testo finale pulito) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/match-cut-text-swap/previews/default/foglio.jpg) · [destra-corto](../library/techniques/match-cut-text-swap/previews/destra-corto/foglio.jpg) · [parole-diverse](../library/techniques/match-cut-text-swap/previews/parole-diverse/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.1 | 2026-11-27 | 1.0.1: taglio su due fotogrammi distinti (22-23): i due motori ora coincidono sul fotogramma del taglio |

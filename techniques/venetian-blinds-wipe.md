---
id: motion-159
slug: venetian-blinds-wipe
name: Tendina a veneziana
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «venetian-blinds-wipe»)"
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
keywords: ["tendina","veneziana","venetian","blinds","wipe"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Tendina a veneziana

## Ricerca · tendina veneziana venetian blinds wipe

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-159`, categoria transizione. Strisce orizzontali che si aprono come una veneziana: l'effetto Venetian Blinds di After Effects (direzione 90°, larghezza 90, feather 17) con il completamento animato da 18% a 65%. Usata come track matte mostra la notifica solo dentro le strisce, oppure su un adjustment layer di 2 fotogrammi fa da cambio scena. Qui le strisce sono 32 rettangoli di altezza animata (passo = larghezza) con un leggero blur sul gruppo per il feather.

## 2. Obiettivo visivo
Strisce orizzontali che si aprono (Venetian Blinds: direzione 90, larghezza circa 90, feather 17) animando il completamento; come track matte mostrano la notifica solo dentro il frame, oppure su un adjustment layer di 2 frame fanno da cambio scena.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Strisce aperte di aperturaIniziale (circa il 18% del passo), testo invisibile.
- Fine: Strisce aperte di aperturaFinale (65% del passo), testo visibile sopra.

## 5. Riferimenti e provenienza
- Create 3D Negative Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=MfyRctzGEy4&t=232s (3:52–4:12)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=443s (7:23–8:26)

In After Effects (dalla fonte):
- Creare un solid nero con effetto Venetian Blinds (trascritto come 'Van Etienne Blind'), aumentare transition completion
- Modes: track matte sulla notifica, direzione 90 gradi, aumentare la larghezza delle strisce
- Adjustment layer 'blinds' trim a 2 frame (detto 'Van Etienne blinds', effetto Venetian Blinds)
- Direction 90 gradi, Width 90, Feather 17
- Transition Completion impostato a 18 al primo keyframe, poi 65% un frame dopo
- Tasto T per l'opacita, 25%

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `strisce` (group, dentro `frame`)
- `striscia01` (shape, dentro `strisce`)
- `striscia02` (shape, dentro `strisce`)
- `striscia03` (shape, dentro `strisce`)
- `striscia04` (shape, dentro `strisce`)
- `striscia05` (shape, dentro `strisce`)
- `striscia06` (shape, dentro `strisce`)
- `striscia07` (shape, dentro `strisce`)
- `striscia08` (shape, dentro `strisce`)
- `striscia09` (shape, dentro `strisce`)
- `striscia10` (shape, dentro `strisce`)
- `striscia11` (shape, dentro `strisce`)
- `striscia12` (shape, dentro `strisce`)
- `striscia13` (shape, dentro `strisce`)
- `striscia14` (shape, dentro `strisce`)
- `striscia15` (shape, dentro `strisce`)
- `striscia16` (shape, dentro `strisce`)
- `striscia17` (shape, dentro `strisce`)
- `striscia18` (shape, dentro `strisce`)
- `striscia19` (shape, dentro `strisce`)
- `striscia20` (shape, dentro `strisce`)
- `striscia21` (shape, dentro `strisce`)
- `striscia22` (shape, dentro `strisce`)
- `striscia23` (shape, dentro `strisce`)
- `striscia24` (shape, dentro `strisce`)
- `striscia25` (shape, dentro `strisce`)
- `striscia26` (shape, dentro `strisce`)
- `striscia27` (shape, dentro `strisce`)
- `striscia28` (shape, dentro `strisce`)
- `striscia29` (shape, dentro `strisce`)
- `striscia30` (shape, dentro `strisce`)
- `striscia31` (shape, dentro `strisce`)
- `striscia32` (shape, dentro `strisce`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Strisce orizzontali che si aprono (Venetian Blinds: direzione 90, larghezza circa 90, feather 17) animando il completamento; come track matte mostrano la notifica solo dentro il frame, oppure su un adjustment layer di 2 frame fanno da cambio scena.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `striscia01.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia02.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia03.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia04.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia05.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia06.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia07.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia08.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia09.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia10.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia11.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia12.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia13.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia14.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia15.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia16.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia17.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia18.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia19.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia20.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia21.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia22.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia23.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia24.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia25.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia26.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia27.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia28.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia29.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia30.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia31.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `striscia32.height`: t=`0` → `aperturaIniziale`; t=`1` → `aperturaFinale` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.4` → `0`; t=`1` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "NOTIFICA" | Testo (compare quando le strisce si aprono) |
| `durationInFrames` | integer | 12 | Durata (fotogrammi) |
| `larghezza` | number | 90 | Passo delle strisce (px, larghezza Venetian Blinds) |
| `aperturaIniziale` | number | 16.2 | Apertura iniziale di ogni striscia (px; 16,2 = 18% di 90) |
| `aperturaFinale` | number | 58.5 | Apertura finale di ogni striscia (px; 58,5 = 65% di 90; uguale al passo = tutto aperto) |
| `sfumatura` | number | 6 | Feather (blur in px; stima per feather 17) |
| `easing` | easing | "expo.out" | Easing dell'apertura |
| `coloreStrisce` | color | "#ff6b57" | Colore delle strisce |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo (scena che le strisce coprono) |

## 13. Limitazioni tecniche
- Valori di Bart: direzione 90°, larghezza 90, feather 17, completamento da 18% a 65% in un fotogramma, opacità del livello 25% (non è chiaro su quale livello: non modellata).
- Nel tutorial il completamento salta da 18 a 65 in un fotogramma (adjustment layer di 2 fotogrammi): qui la durata è un parametro (default 12) e l'apertura segue un easing a coda lunga; con durationInFrames 2 si ottiene lo scatto originale.
- Il completamento è espresso in px di apertura per striscia (le spec non moltiplicano due parametri): 16,2 e 58,5 sono il 18% e il 65% del passo di 90 px. Cambiando il passo, cambiare anche l'apertura.
- Solo strisce orizzontali (direzione 90°). Le strisce sono 32 con top = indice × passo: con passo 60 coprono tutto il quadro; con passo maggiore le ultime escono dal quadro.
- Il feather è un blur() sul gruppo delle strisce (17 di After Effects → 6 px, stima): sfuma i bordi alti e bassi delle strisce.
- Il track matte sul contenuto non è replicato: le strisce sono colorate e il testo sta sopra. Per mascherare un contenuto con le strisce servirebbe una maschera a forma libera, che non esiste.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `venetian-blinds-wipe`, `venetian-blinds-wipe--aperta-tutta`, `venetian-blinds-wipe--strisce-larghe`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/venetian-blinds-wipe/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/venetian-blinds-wipe/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto aperta-tutta](../library/techniques/venetian-blinds-wipe/previews/aperta-tutta/confronto.json)
- [confronto default](../library/techniques/venetian-blinds-wipe/previews/default/confronto.json)
- [confronto strisce-larghe](../library/techniques/venetian-blinds-wipe/previews/strisce-larghe/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9926 · 10 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [aperta-tutta](../library/techniques/venetian-blinds-wipe/previews/aperta-tutta/foglio.jpg) · [default](../library/techniques/venetian-blinds-wipe/previews/default/foglio.jpg) · [strisce-larghe](../library/techniques/venetian-blinds-wipe/previews/strisce-larghe/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

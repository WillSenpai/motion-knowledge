---
id: motion-105
slug: cerchio-espansione-impatto
name: Cerchio che si espande come impatto
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «cerchio-espansione-impatto»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["cerchio","che","espande","come","impatto","espansione"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Cerchio che si espande come impatto

## Ricerca · cerchio che espande come impatto espansione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-105`, categoria forma. Un cerchio bianco si espande da zero fino a riempire lo schermo con picco di velocità all'inizio (onda d'urto o flash dopo il click): maschera circolare in espansione più un anello che si allarga. Il lampo poi svanisce e la scena torna visibile.

## 2. Obiettivo visivo
Un cerchio (nero, bianco o con bordo turbolento) si espande da zero fino a riempire lo schermo con picco di velocità a sinistra, come onda d'urto o flash dopo il click; l'espansione della maschera dà il lampo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena visibile; il cerchio ha raggio 0.
- Fine: Flash svanito: scena visibile, anello e onda trasparenti.

## 5. Riferimenti e provenienza
- I Edited 3D GPS Map and showed you how | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=2uqByzETpYU&t=289s (4:49–5:55)
- Your Edits need that Trending UI style (bart-vfx) — https://www.youtube.com/watch?v=dxObKpp2_3o&t=413s (6:53–7:38)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=41s (0:41–1:27)

In After Effects (dalla fonte):
- Ellipse tool al centro, fill nero, rinominato circle, sotto l'auto
- Keyframe di size da zero, poi scala più grande; aumentare lo stroke width per più impatto
- Selezionare i keyframe, F9 e graph editor con picco a sinistra per l'impatto iniziale
- Track matte su car BG per non uscire dal rettangolo
- Nuovo solido bianco sotto la mappa
- Ellisse come maschera
- Keyframe di Expansion della maschera, partendo da un valore molto piccolo
- Espansione fino a riempire lo schermo
- Ellisse, Inverted, keyframe della Mask Expansion, il cerchio si chiude
- Applica Turbulent Displace (il relatore dice «Turbulent Displays») e aumenta Complexity

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scenaFondo` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `anello` (shape, dentro `frame`)
- `onda` (group, dentro `frame`)
- `ondaFondo` (shape, dentro `onda`)

## 7. Principio di animazione
Un cerchio (nero, bianco o con bordo turbolento) si espande da zero fino a riempire lo schermo con picco di velocità a sinistra, come onda d'urto o flash dopo il click; l'espansione della maschera dà il lampo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `onda.clipCircle`: t=`0` → [`0`, `centroX`, `centroY`]; t=`0.6` → [`raggioFinale`, `centroX`, `centroY`] (`easing`)
- `onda.opacity`: t=`0` → `1`; t=`0.6` → `1`; t=`1` → `0` (`power3.in`)
- `anello.scale`: t=`0` → `0`; t=`0.8` → `scalaAnello` (`easing`)
- `anello.opacity`: t=`0` → `1`; t=`0.5` → `1`; t=`0.8` → `0` (`power3.in`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "IMPACT" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing dell'espansione (picco a sinistra) |
| `raggioFinale` | number | 75 | Raggio finale del cerchio (% del riferimento: 75 copre gli angoli) |
| `centroX` | number | 50 | Centro X (%) |
| `centroY` | number | 50 | Centro Y (%) |
| `coloreOnda` | color | "#ffffff" | Colore dell'onda (bianco o nero) |
| `spessoreAnello` | number | 16 | Spessore dell'anello (px) |
| `scalaAnello` | number | 5 | Scala finale dell'anello |
| `coloreScena` | color | "#1c3b6b" | Scena: colore |

## 13. Limitazioni tecniche
- Il cerchio è un clip-path circle(): il raggio è in % del riferimento sqrt((w²+h²)/2) ≈ 1553 px, quindi 75 copre gli angoli dal centro. Il picco di velocità a sinistra viene dall'easing expo.out.
- L'anello è un div con bordo (400 px, scala da 0): approssima il cerchio con stroke del tutorial.
- Non modellato: il bordo turbolento (Turbulent Displace con Complexity/Amount/Size): il clip-path ha il bordo netto. Il track matte su «car BG» e la variante con maschera invertita che si chiude non sono modellati a parte.
- Valori stimati: durata 30 fotogrammi, il flash svanisce dal 60% (il tutorial non dà durate), spessore anello 16 px, scala anello 5, colore della scena. Dal tutorial: size iniziale 0.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `cerchio-espansione-impatto`, `cerchio-espansione-impatto--decentrato`, `cerchio-espansione-impatto--nero`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/cerchio-espansione-impatto/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/cerchio-espansione-impatto/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto decentrato](../library/techniques/cerchio-espansione-impatto/previews/decentrato/confronto.json)
- [confronto default](../library/techniques/cerchio-espansione-impatto/previews/default/confronto.json)
- [confronto nero](../library/techniques/cerchio-espansione-impatto/previews/nero/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9941 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [decentrato](../library/techniques/cerchio-espansione-impatto/previews/decentrato/foglio.jpg) · [default](../library/techniques/cerchio-espansione-impatto/previews/default/foglio.jpg) · [nero](../library/techniques/cerchio-espansione-impatto/previews/nero/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

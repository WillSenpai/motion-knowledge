---
id: motion-047
slug: turbulent-forme-liquide
name: Forme liquide con Turbulent Displace
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «turbulent-forme-liquide»)"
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
keywords: ["forme","liquide","con","turbulent","displace"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Forme liquide con Turbulent Displace

## Ricerca · forme liquide con turbulent displace

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-047`, categoria effetto. Una forma piatta con bordo sfumato (feather) viene deformata da un rumore frattale (Turbulent Displace): il bordo diventa nuvola, onda, nebbia. L'amount cresce da 0 e il rumore scorre lentamente.

## 2. Obiettivo visivo
Turbulent Displace (size 50, complexity alta, evolution time*50) deforma bordi di forme piatte in nuvole, onde, nebbia, punte o cerchi liquidi; un feather sul bordo toglie la linea dura. Modalità Bulge o Twist Smoother cambiano la deformazione.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Forma liscia e sfumata, non deformata (amount 0).
- Fine: Bordi deformati dal rumore: forma liquida con ampiezza amount.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=863s (14:23–15:50)
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=210s (3:30–4:14)
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=387s (6:27–7:32)
- This Transition Will Change Your Editing Game! (bart-vfx) — https://www.youtube.com/watch?v=ECE0Z-mvjQo&t=59s (0:59–1:54)
- How to create wavy transitions (bart-vfx) — https://www.youtube.com/watch?v=VttQYJtTREY&t=76s (1:16–2:01)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=103s (1:43–2:07)

In After Effects (dalla fonte):
- Solid bianco pre-comp, maschera con pen tool a forma di nuvola, Feather a 150
- Turbulent Displace: size 50, complexity 10 (copia nel layer principale con complexity 2.5 e amount 70)
- Alt+clic sullo stopwatch di evolution con espressione time * 15 per il movimento
- Il valore dell'amount di 70 è stato scelto per l'effetto più realistico
- Feather della forma a 120 per eliminare la linea dura
- Effetto Turbulent Displace sull'onda
- Alt+clic sul cronometro di Evolution
- Espressione time*100
- Allungare i keyframe di Transition Completion per rallentare l'onda
- F9 e Graph Editor per renderla più netta all'inizio

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `zona` (shape, dentro `frame`)
- `forma` (shape, dentro `zona`)

## 7. Principio di animazione
Turbulent Displace (size 50, complexity alta, evolution time*50) deforma bordi di forme piatte in nuvole, onde, nebbia, punte o cerchi liquidi; un feather sul bordo toglie la linea dura. Modalità Bulge o Twist Smoother cambiano la deformazione.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `0`; t=`1` → `amount` (`easing`)
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenza` (`power1.inOut`)
- `fx.seed`: t=`0` → `seme`; t=`1` → `seme`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `forma` | enum | "nuvola" | Forma di partenza |
| `easing` | easing | "power2.inOut" | Easing dell'ampiezza |
| `amount` | number | 70 | Amount (spostamento, px) |
| `frequenza` | number | 0.012 | Frequenza del rumore (più bassa = macchie più grandi) |
| `feather` | number | 120 | Feather (sfocatura del bordo, px) |
| `seme` | number | 3 | Seme del rumore |
| `color` | color | "#ffffff" | Colore della forma |
| `background` | color | "#1b2a44" | Sfondo |

## 13. Limitazioni tecniche
- Filtro displace (feTurbulence fractalNoise a 2 ottave + feDisplacementMap), identico nei due motori. Il bordo sfumato viene dal blur() applicato PRIMA del filtro: forma sfocata e poi deformata, come maschera con feather + Turbulent Displace.
- Complexity (10, 7, 2,5) non è un parametro: le ottave sono fisse. Size 50 di After Effects diventa una frequenza stimata (0,012): non c'è una conversione esatta.
- Evolution con espressione time*15 / time*100 non è modellata come evoluzione vera: il seme è fisso (cambiarlo a ogni fotogramma farebbe sfarfallare) e il movimento è una lenta variazione della frequenza (+40%), che deforma e fa scorrere le macchie.
- Le modalità Bulge e Twist Smoother non sono modellate: il rumore sposta sempre su X e Y come in Turbulent. Amount 70 (valore di Bart «più realistico»; altrove 120) stimato in px; feather 120 di Bart.
- Le forme (nuvola, onda, cerchio) sono rettangoli arrotondati: una maschera a forma libera con la penna non esiste. Se la deformazione taglia i bordi, ridurre feather o amount (la regione del filtro è limitata al riquadro «zona», 420 px attorno alla forma).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `turbulent-forme-liquide`, `turbulent-forme-liquide--nebbia`, `turbulent-forme-liquide--onda-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/turbulent-forme-liquide/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/turbulent-forme-liquide/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/turbulent-forme-liquide/previews/default/confronto.json)
- [confronto nebbia](../library/techniques/turbulent-forme-liquide/previews/nebbia/confronto.json)
- [confronto onda-forte](../library/techniques/turbulent-forme-liquide/previews/onda-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9971 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/turbulent-forme-liquide/previews/default/foglio.jpg) · [nebbia](../library/techniques/turbulent-forme-liquide/previews/nebbia/foglio.jpg) · [onda-forte](../library/techniques/turbulent-forme-liquide/previews/onda-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

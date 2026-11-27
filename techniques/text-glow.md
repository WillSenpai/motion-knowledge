---
id: motion-009
slug: text-glow
name: Text Glow
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 36 video (voce di catalogo «glow-testo-forme»)"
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
keywords: ["alone","aureola","bagliore","forme","glow","logo","luce","luminoso","neon","splendore","testo","text"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Text Glow

## Ricerca · alone aureola bagliore forme glow logo luce luminoso neon splendore testo text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-009`, categoria effetto. Alone luminoso attorno al testo che cresce da 0: raggio ampio ed esposizione bassa per un bagliore discreto che stacca il testo dallo sfondo (Glow o Deep Glow di After Effects). Con un valore troppo forte il testo sparisce, per questo l'intensità è limitata.

## 2. Obiettivo visivo
Alone luminoso attorno a testo, linee, forme o logo (Deep Glow a pagamento o Glow standard): raggio ampio (1500-2000) ed esposizione bassa (0.1-0.6) per un bagliore discreto che separa dallo sfondo. Un valore troppo forte cancella il contenuto; con blend Add il glow somma luce senza coprire. Resa web con drop-shadow o blur additivo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo senza alone.
- Fine: Testo con alone del colore scelto, raggio e intensità dai parametri.

## 5. Riferimenti e provenienza
- Boost Your Edits with This Must-Have Effect (bart-vfx) — https://www.youtube.com/watch?v=4BqeKvrP-N8&t=360s (6:00–6:21)
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=506s (8:26–8:48)
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=454s (7:34–7:55)
- How to create 3D Timeline Effect (bart-vfx) — https://www.youtube.com/watch?v=7AlUAz5cuBE&t=195s (3:15–3:55)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=793s (13:13–13:39)
- Learn Movement and Transitions for 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=DzSmyKPqCa0&t=158s (2:38–3:24)

In After Effects (dalla fonte):
- Aggiungere Deep Glow al layer dell'onda
- Deep Glow sul layer bar loading
- Light sweep spostato a destra e larghezza ridotta
- Glow applicato al livello del soggetto (balance)
- Intensità regolabile dai parametri dell'effetto
- Deep Glow sul tunnel e aumentare il radius
- Glow sulle timeline, copia e incolla su altri tre layer
- Tornare indietro e ridurre glow intensity perché troppo intenso
- Applicare Deep Glow al livello della ricerca o dell'intro
- Impostare Radius a 2000 e Exposure a 0.2

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Alone luminoso attorno a testo, linee, forme o logo (Deep Glow a pagamento o Glow standard): raggio ampio (1500-2000) ed esposizione bassa (0.1-0.6) per un bagliore discreto che separa dallo sfondo. Un valore troppo forte cancella il contenuto; con blend Add il glow somma luce senza coprire. Resa web con drop-shadow o blur additivo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `testo.shadow`: t=`0` → [`0`, `0`, `raggio`, `0`]; t=`1` → [`0`, `0`, `raggio`, `intensita`] (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GLOW" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.out" | Easing della crescita |
| `raggio` | number | 60 | Raggio del bagliore (px) |
| `intensita` | number | 0.7 | Intensità (0-1) |
| `coloreGlow` | color | "#ffb27a" | Colore del bagliore |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- drop-shadow con offset 0 = bagliore. I valori restano discreti (Bart: raggio 1500-2000 ed esposizione 0,1-0,6 in Deep Glow, che su un testo da 170 px corrispondono a un raggio di 40-80 px).
- Deep Glow è un plugin a pagamento: l'aspetto è un'approssimazione con strumenti web.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-glow`, `text-glow--blu`, `text-glow--neon-sottile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-glow/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-glow/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu](../library/techniques/text-glow/previews/blu/confronto.json)
- [confronto default](../library/techniques/text-glow/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9974 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio blu: alone che cresce; colore dei pixel dell'alone uguale nei due motori (33,45,59 contro 34,44,59)) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu](../library/techniques/text-glow/previews/blu/foglio.jpg) · [default](../library/techniques/text-glow/previews/default/foglio.jpg)

## 19. Problemi noti
- Plugin a pagamento (Deep Glow) approssimato con drop-shadow: l'aspetto è simile ma non identico a quello del plugin.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

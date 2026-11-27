---
id: motion-031
slug: tint-ricolorazione
name: Tint Ricolorazione
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 9 video (voce di catalogo «tint-ricolorazione»)"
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
keywords: ["tint","hue","shift","per","ricolorare","ricolorazione"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Tint Ricolorazione

## Ricerca · tint hue shift per ricolorare ricolorazione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-031`, categoria effetto. Tint di After Effects (Map White to un colore): la scena (sfondo e testo) viene ricolorata con un solo controllo; l'Amount to Tint passa dal pieno a 0 e rivela il colore originale. Resa con due veli a fusione (color e multiply) dello stesso colore, la cui opacità segue l'Amount.

## 2. Obiettivo visivo
Tint (map white to colore), Hue/Saturation o Levels uniformano o sostituiscono i colori di testo, sfondo e asset: un solo controllo cambia tinta; l'Amount keyframato dal pieno a zero rivela il colore originale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena ricolorata con Amount iniziale (pieno): monocroma nel colore scelto.
- Fine: Con Amount finale 0 la scena ritrova i colori originali.

## 5. Riferimenti e provenienza
- Your Edits Look Cheap? Let's fix it (bart-vfx) — https://www.youtube.com/watch?v=DTKFn7jA6_4&t=171s (2:51–3:11)
- The Only Movement You Need To Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I3nEgsPc0mQ&t=777s (12:57–13:18)
- I Will Recreate the First Reel That Pops Up on my Instagram Feed (bart-vfx) — https://www.youtube.com/watch?v=PIVW7eS1kZ8&t=369s (6:09–6:29)
- How to Actually Combine 3D Scenes (bart-vfx) — https://www.youtube.com/watch?v=_2nlM1UoWqo&t=23s (0:23–0:44)
- Make Eye-Catching 3D Lists in After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpI6ako87Uk&t=130s (2:10–2:56)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=541s (9:01–9:23)

In After Effects (dalla fonte):
- Precomp 'frame plus text' dei due livelli
- Effetto Tint applicato
- Map White impostato su un colore: rosso suggerito; giallo come alternativa premium
- Applicare Tint, mappare il bianco su un rosso
- Keyframe di Amount to Tint (valore pieno di partenza), avanzare di qualche fotogramma e portarlo a 0%
- Copiare l'effetto sulle altre parole e cambiare la mappa del nero per le parole nere
- Aggiungere effetto Tint al background
- Colore rosso
- Eliminare il layer luce point
- Tint applicato ai livelli di sfondo e personaggio, con colori allineati

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `testoScuro` (text, dentro `scena`)
- `tintaColore` (shape, dentro `scena`)
- `tintaMappa` (shape, dentro `scena`)

## 7. Principio di animazione
Tint (map white to colore), Hue/Saturation o Levels uniformano o sostituiscono i colori di testo, sfondo e asset: un solo controllo cambia tinta; l'Amount keyframato dal pieno a zero rivela il colore originale.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `tintaColore.opacity`: t=`0` → `amountIniziale`; t=`1` → `amountFinale` (`easing`)
- `tintaMappa.opacity`: t=`0` → `amountIniziale`; t=`1` → `amountFinale` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "TINT" | Parola chiara |
| `testo2` | string | "SHIFT" | Parola scura |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'Amount |
| `coloreTint` | color | "#e02424" | Map White to (Bart: rosso, in altri casi verde o giallo) |
| `amountIniziale` | number | 1 | Amount to Tint iniziale (0-1) |
| `amountFinale` | number | 0 | Amount to Tint finale (0-1; 0 rivela i colori originali) |
| `coloreA` | color | "#2d9cdb" | Scena: colore in alto |
| `coloreB` | color | "#f2c94c" | Scena: colore in basso |
| `coloreScuro` | color | "#10161f" | Colore della parola scura |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 210 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Tint è approssimato da due veli dello stesso colore: «color» (azzera la tinta originale tenendo la luminosità, come il passaggio in bianco e nero di Tint) e «multiply» (il bianco diventa il colore, il nero resta nero). L'opacità di entrambi è l'Amount.
- Non espresso: Map Black to personalizzato (qui il nero resta nero; Bart lo cambia solo per le parole nere), Hue/Saturation e Levels.
- Valori di Bart: Map White to rosso (verde e giallo in altri casi), Amount da pieno a 0% in pochi fotogrammi. Durata, easing, scena dimostrativa e colori sono valori stimati.
- Gli ultimi due elementi sono veli position:absolute sopra il testo, voluti; sfondoScena ha zIndex -1.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tint-ricolorazione`, `tint-ricolorazione--giallo-inverso`, `tint-ricolorazione--verde-parziale`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tint-ricolorazione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tint-ricolorazione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/tint-ricolorazione/previews/default/confronto.json)
- [confronto giallo-inverso](../library/techniques/tint-ricolorazione/previews/giallo-inverso/confronto.json)
- [confronto verde-parziale](../library/techniques/tint-ricolorazione/previews/verde-parziale/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9714 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/tint-ricolorazione/previews/default/foglio.jpg) · [giallo-inverso](../library/techniques/tint-ricolorazione/previews/giallo-inverso/foglio.jpg) · [verde-parziale](../library/techniques/tint-ricolorazione/previews/verde-parziale/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

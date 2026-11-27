---
id: motion-222
slug: rotoscope-text-behind-subject
name: Testo dietro il soggetto (rotoscopia)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «rotoscope-text-behind-subject»)"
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
keywords: ["rotoscopia","del","soggetto","testo","dietro","rotoscope","text","behind","subject"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Testo dietro il soggetto (rotoscopia)

## Ricerca · rotoscopia del soggetto testo dietro rotoscope text behind subject

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-222`, categoria effetto. Il soggetto isolato con Rotobrush (ritaglio con alpha) sta sopra il testo, che a sua volta sta sopra lo sfondo: il testo passa dietro la testa. Il testo viene scalato per coprire la zona dietro il soggetto. Si usano due immagini: sfondo e soggetto con alpha; senza immagini, una sagoma di fallback.

## 2. Obiettivo visivo
Rotobrush su un frame (poi Freeze) o sulla clip isola il soggetto; bordo ripulito con Shift Edge, Chatter e Feather. Il testo inserito tra il soggetto ritagliato e lo sfondo passa dietro la testa; un singolo frame congelato dà un ritaglio fermo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfondo con soggetto; il testo è invisibile.
- Fine: Testo grande tra sfondo e soggetto: le lettere centrali sono coperte dalla testa e dal corpo.

## 5. Riferimenti e provenienza
- Make Your Videos Pop With That Shadow Trick (bart-vfx) — https://www.youtube.com/watch?v=CgaCC9IBpaw&t=23s (0:23–1:05)
- Get More Views with 3 Easy Hook Tricks (bart-vfx) — https://www.youtube.com/watch?v=KBatNPKypYA&t=116s (1:56–3:02)
- BartVFX 3D Viral Reel Recreated (bart-vfx) — https://www.youtube.com/watch?v=Od7ERuG9mX4&t=0s (0:00–1:00)
- Reveal and Attach Objects in After Effects (bart-vfx) — https://www.youtube.com/watch?v=wLonEjHmLbc&t=44s (0:44–2:10)

In After Effects (dalla fonte):
- Trim della clip a un frame; doppio clic sul layer; strumento Rotobrush
- Trascinare sul corpo del soggetto; Alt per deselezionare; attenzione alle scarpe
- Freeze, poi tornare alla finestra principale
- Shift Edge a -50 per eliminare le macchie bianche
- Precomposizione del layer (nome 'Man'), poi Time Freeze Frame
- Doppio click sul layer, Rotobrush sul corpo, attenzione ai bordi della testa
- Congelare il frame (Freeze Frame) e duplicare il layer
- Sul layer originale eliminare il Rotobrush
- Testo tra i due layer, spostato in avanti nel tempo
- Scalare il testo per coprire la zona dietro la testa

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoImg` (image, dentro `scena`)
- `testo` (text, dentro `scena`)
- `soggettoImg` (image, dentro `scena`)

## 7. Principio di animazione
Rotobrush su un frame (poi Freeze) o sulla clip isola il soggetto; bordo ripulito con Shift Edge, Chatter e Feather. Il testo inserito tra il soggetto ritagliato e lo sfondo passa dietro la testa; un singolo frame congelato dà un ritaglio fermo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `testo.scale`: t=`0` → `scalaIniziale`; t=`1` → `scalaFinale` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.2` → `1` (`power2.out`)
- `testo.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `16`, `40`, `ombra`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BEHIND" | Testo |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `sfondo` | string | "" | Sfondo: file o URL (vuoto = gradiente) |
| `soggetto` | string | "" | Soggetto con alpha (PNG ritagliato) o URL (vuoto = sagoma a gradiente) |
| `scalaIniziale` | number | 0.8 | Scala iniziale del testo |
| `scalaFinale` | number | 1.15 | Scala finale del testo (copre la zona dietro la testa) |
| `easing` | easing | "expo.out" | Easing del testo |
| `ombra` | number | 0.4 | Ombra del testo sullo sfondo (0-1) |

## 13. Limitazioni tecniche
- La rotoscopia (Rotobrush, Freeze, Refine Edge) non è un'operazione di rendering: la sagoma del soggetto arriva come immagine PNG con alpha nel parametro «soggetto». Senza file una sagoma generica (testa, spalle) mostra l'ordine dei livelli sfondo → testo → soggetto.
- Shift Edge -15 / -50, Chatter 50%, Feather 5 sono controlli del ritaglio e non sono modellati: l'alpha del PNG dev'essere già pulita. Un frame congelato = un'immagine fissa (nessun movimento del soggetto).
- Stimati: scala del testo 0,8 → 1,15 (Bart «scala il testo per coprire la zona dietro la testa» senza valori), durata 30 fotogrammi, expo.out, ombra 0,4.
- Con il testo di default («BEHIND», 300 px) la testa di fallback copre le lettere centrali: se cambi testo o dimensione, controlla che la sagoma ne copra una parte.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rotoscope-text-behind-subject`, `rotoscope-text-behind-subject--testo-lungo-ombra`, `rotoscope-text-behind-subject--veloce-power4`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rotoscope-text-behind-subject/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rotoscope-text-behind-subject/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/rotoscope-text-behind-subject/previews/default/confronto.json)
- [confronto testo-lungo-ombra](../library/techniques/rotoscope-text-behind-subject/previews/testo-lungo-ombra/confronto.json)
- [confronto veloce-power4](../library/techniques/rotoscope-text-behind-subject/previews/veloce-power4/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9938 · 6 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/rotoscope-text-behind-subject/previews/default/foglio.jpg) · [testo-lungo-ombra](../library/techniques/rotoscope-text-behind-subject/previews/testo-lungo-ombra/foglio.jpg) · [veloce-power4](../library/techniques/rotoscope-text-behind-subject/previews/veloce-power4/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

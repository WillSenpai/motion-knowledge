---
id: motion-029
slug: sfondo-sfocato-scurito
name: Sfondo Sfocato e Scurito
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 10 video (voce di catalogo «sfondo-sfocato-scurito»)"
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
keywords: ["sfondo","scurito","sfocato","per","dare","risalto"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Sfondo Sfocato e Scurito

## Ricerca · sfondo scurito sfocato per dare risalto

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-029`, categoria effetto. Lo sfondo viene scurito (Exposure negativa, circa -2) e sfocato (Gaussian Blur 10-50) mentre fa un leggero zoom, per togliere attenzione a ciò che sta dietro e far risaltare il testo in primo piano, che resta nitido e luminoso.

## 2. Obiettivo visivo
Exposure negativa (circa -2) e Gaussian Blur (10-50) sul video o sullo sfondo, spesso animati insieme allo zoom, tolgono attenzione allo sfondo e fanno risaltare testo o soggetto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfondo nitido e luminoso, testo in primo piano.
- Fine: Sfondo sfocato, scurito e leggermente ingrandito; testo nitido.

## 5. Riferimenti e provenienza
- Making Animation in 10 minutes (Editing Challenge) (bart-vfx) — https://www.youtube.com/watch?v=BMkp7LLVqvY&t=131s (2:11–2:33)
- Slow It Down (3D Editing) (bart-vfx) — https://www.youtube.com/watch?v=H5rGPLmVjhs&t=399s (6:39–6:59)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=21s (0:21–0:43)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=424s (7:04–7:25)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=254s (4:14–5:00)
- Use that Viral Editing Trick for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=cxLqNIKZnMU&t=299s (4:59–6:01)

In After Effects (dalla fonte):
- Aggiungi exposure allo sfondo e abbassalo
- Nuovo adjustment layer con Exposure
- Keyframe e riduzione dell'esposizione dopo qualche frame
- Applicare Exposure allo sfondo (wallpaper) e impostare il valore a -4.
- Bloccare il livello dello sfondo per non modificarlo mentre si lavora sul vetro.
- Keyframe di Exposure sul solido rosso, poi abbassato fino al nero
- Valore 17 detto a voce senza proprietà chiara; motion blur provato e scartato
- Sfondo: duplica uno screenshot come layer sotto il testo
- Applica Fast Box Blur e aumenta la sfocatura
- Applica Exposure e abbassa il valore

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sfondo` (group, dentro `frame`)
- `sfondoColore` (shape, dentro `sfondo`)
- `cardUno` (shape, dentro `sfondo`)
- `cardDue` (shape, dentro `sfondo`)
- `cardTre` (shape, dentro `sfondo`)
- `cardQuattro` (shape, dentro `sfondo`)
- `scurimento` (shape, dentro `frame`)
- `primoPiano` (group, dentro `frame`)
- `testo` (text, dentro `primoPiano`)

## 7. Principio di animazione
Exposure negativa (circa -2) e Gaussian Blur (10-50) sul video o sullo sfondo, spesso animati insieme allo zoom, tolgono attenzione allo sfondo e fanno risaltare testo o soggetto.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `sfondo.blur`: t=`0` → `0`; t=`1` → `sfocatura` (`easing`)
- `sfondo.scale`: t=`0` → `1`; t=`1` → `zoom` (`easing`)
- `scurimento.opacity`: t=`0` → `0`; t=`1` → `scurimento` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FOCUS" | Testo in primo piano |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `sfocatura` | number | 30 | Sfocatura dello sfondo (px; Bart 10-50, tipico 30) |
| `scurimento` | number | 0.75 | Scurimento dello sfondo (0-1; 0,75 equivale a Exposure -2: 1 - 2^-2) |
| `zoom` | number | 1.1 | Zoom dello sfondo (1 = nessuno; deve coprire i bordi sfocati) |
| `coloreA` | color | "#3a6ea5" | Sfondo: colore A |
| `coloreB` | color | "#e08a3c" | Sfondo: colore B |
| `coloreCard` | color | "#f4efe6" | Sfondo: colore delle card |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Exposure è resa con un velo nero di opacità 1 - 2^EV (-2 EV = 0,75); non è una vera esposizione lineare ma il risultato visivo è vicino.
- Lo sfondo (screenshot o wallpaper nel tutorial) è qui un gradiente con card dimostrative; per un contenuto reale sostituire gli elementi nel gruppo «sfondo». Il testo sta in un gruppo a parte, non sfocato.
- Valori di Bart: Exposure -2 (anche -1 e -4 in altri casi), Gaussian Blur 50, 30 o 10-15; il valore finale 9 detto a voce senza proprietà chiara non è modellato. Qui sfocatura 30 e scurimento 0,75 (default stimati).
- sfondoColore ha zIndex -1 (un elemento position:absolute coprirebbe le card dello stesso gruppo).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `sfondo-sfocato-scurito`, `sfondo-sfocato-scurito--forte`, `sfondo-sfocato-scurito--leggera`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/sfondo-sfocato-scurito/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/sfondo-sfocato-scurito/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/sfondo-sfocato-scurito/previews/default/confronto.json)
- [confronto forte](../library/techniques/sfondo-sfocato-scurito/previews/forte/confronto.json)
- [confronto leggera](../library/techniques/sfondo-sfocato-scurito/previews/leggera/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9948 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/sfondo-sfocato-scurito/previews/default/foglio.jpg) · [forte](../library/techniques/sfondo-sfocato-scurito/previews/forte/foglio.jpg) · [leggera](../library/techniques/sfondo-sfocato-scurito/previews/leggera/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

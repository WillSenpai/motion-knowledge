---
id: motion-220
slug: apertura-dof-animata
name: Apertura della profondità di campo animata
category: camera
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «apertura-dof-animata»)"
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
keywords: ["apertura","della","profondità","campo","animata","dof"]
tags: [motion-design, after-effects-inspired, camera]
generated_by: genera-note
updated: 2026-11-27
---
# Apertura della profondità di campo animata

## Ricerca · apertura della profondità campo animata dof

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-220`, categoria camera. L'Aperture della camera è animata (0 → 200/300, oppure 150 → 0) con piano di fuoco fisso sul soggetto (logo o pulsante): sfondo e primo piano passano da nitidi a sfocati, o viceversa, e guidano lo sguardo. Approssimazione 2D: blur animato sui livelli fuori fuoco.

## 2. Obiettivo visivo
L'Aperture della camera è animata (0 → 200/300, o 150 → 0) con piano di fuoco fisso sul logo o sul pulsante: la scena passa da nitida a sfocata e viceversa, guidando lo sguardo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfocatura iniziale (default 0): tutto nitido.
- Fine: Sfondo e testo sfocati; il soggetto resta a fuoco.

## 5. Riferimenti e provenienza
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=885s (14:45–15:30)
- How to Animate Storytelling Visuals (IShowSpeed at WrestleMania) (bart-vfx) — https://www.youtube.com/watch?v=TAVb4EzhP1M&t=1182s (19:42–20:24)
- Creating UI Animation that feels 3D (bart-vfx) — https://www.youtube.com/watch?v=jczP2euorYc&t=612s (10:12–11:14)

In After Effects (dalla fonte):
- Camera options: attivare depth of field
- Aperture a 0 con keyframe, poi 300 più avanti, poi 600
- Focus distance regolato dalla vista custom sulla barra
- Camera options: attivare Depth of Field
- Aperture a 0 con stopwatch, avanzare e impostare 200
- Focus distance sul logo nella Custom View 1, poi Aperture a 300
- Camera options: Depth of Field attivato, Aperture 150
- Keyframe di aperture a 0 all'inizio, con timing dell'effetto
- Focus distance impostato sul pulsante 'subscribe' (vista laterale)
- Aperture ridotta a 50

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondo` (image, dentro `scena`)
- `griglia` (shape, dentro `scena`)
- `soggetto` (image, dentro `scena`)
- `testo` (text, dentro `scena`)

## 7. Principio di animazione
L'Aperture della camera è animata (0 → 200/300, o 150 → 0) con piano di fuoco fisso sul logo o sul pulsante: la scena passa da nitida a sfocata e viceversa, guidando lo sguardo.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `sfondo.blur`: t=`0` → `sfocaturaIniziale`; t=`1` → `sfocaturaFinale` (`easing`)
- `griglia.blur`: t=`0` → `sfocaturaIniziale`; t=`1` → `sfocaturaFinale` (`easing`)
- `testo.blur`: t=`0` → `sfocaturaIniziale`; t=`1` → `sfocaturaFinale` (`easing`)
- `sfondo.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)
- `soggetto.blur`: t=`0` → `0`; t=`1` → `0`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `immagine` | string | "" | Sfondo: file o URL (vuoto = gradiente) |
| `soggetto` | string | "" | Soggetto a fuoco: file o URL (vuoto = sagoma a gradiente) |
| `sfocaturaIniziale` | number | 0 | Sfocatura iniziale (px; Aperture 0 = nitido) |
| `sfocaturaFinale` | number | 20 | Sfocatura finale (px; Aperture 200-300 ≈ 20-30 px) |
| `scalaFinale` | number | 1.05 | Scala finale dello sfondo (1 = fermo) |
| `easing` | easing | "power2.inOut" | Easing dell'apertura |

## 13. Limitazioni tecniche
- Il piano di fuoco è fisso sul soggetto (blur 0 costante); l'Aperture animata diventa il blur di sfondo e testo, dal valore iniziale al finale. Imposta iniziale > finale per l'effetto inverso (150 → 0).
- Aperture → px: 0 = 0 px, 200 ≈ 20 px, 300 ≈ 30 px (stimato, 1 unità ≈ 0,1 px). Valori del tutorial: 0 → 300 → 600 / 50, 0 → 200, 150 → 0.
- Non modellato: il wiggle(1, 12) sul Point of Interest e il passaggio intermedio a 300 con ritorno a 50 (si ottiene componendo due istanze).
- Il testo è a distanza uguale allo sfondo (fuori dal piano del soggetto): è sfocato quanto lo sfondo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `apertura-dof-animata`, `apertura-dof-animata--forte-expo`, `apertura-dof-animata--sfocato-a-nitido`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/apertura-dof-animata/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/apertura-dof-animata/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/apertura-dof-animata/previews/default/confronto.json)
- [confronto forte-expo](../library/techniques/apertura-dof-animata/previews/forte-expo/confronto.json)
- [confronto sfocato-a-nitido](../library/techniques/apertura-dof-animata/previews/sfocato-a-nitido/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9942 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/apertura-dof-animata/previews/default/foglio.jpg) · [forte-expo](../library/techniques/apertura-dof-animata/previews/forte-expo/foglio.jpg) · [sfocato-a-nitido](../library/techniques/apertura-dof-animata/previews/sfocato-a-nitido/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

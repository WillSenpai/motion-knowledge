---
id: motion-138
slug: blur-flash-transizione
name: Blur flash su adjustment layer
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «blur-flash-transizione»)"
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
keywords: ["blur","flash","adjustment","layer","transizione"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Blur flash su adjustment layer

## Ricerca · blur flash adjustment layer transizione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-138`, categoria transizione. Un adjustment layer con Gaussian Blur e Levels si attiva appena prima dello stacco e torna a fuoco: la sfocatura sale al picco e poi scende (keyframe copiati e invertiti nel tempo), mentre un lampo bianco accompagna il picco, spostato leggermente prima della metà come dopo una modifica nel Graph Editor. Sul picco il contenuto cambia da una scena all'altra.

## 2. Obiettivo visivo
Un adjustment layer con Gaussian Blur (e Levels) si attiva appena prima dello stacco e torna a fuoco, con keyframe copiati e invertiti nel tempo, per un flash di sfocatura e luminosità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena A a fuoco, nessun lampo.
- Fine: Scena B a fuoco: il picco di sfocatura e di luce è passato.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=969s (16:09–16:31)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=472s (7:52–8:55)

In After Effects (dalla fonte):
- Adjustment layer rinominato Blur, con Gaussian Blur
- Keyframe di blur prima della transizione, poi copiati e incollati più avanti
- Keyframe Assistant > Time Reverse Keyframes per il passaggio da sfocato a nitido
- Creare un livello di regolazione chiamato Levels plus blur con Levels e Gaussian Blur
- Creare keyframe di Histogram e Blurriness e portare la sfocatura e la luminosita' al massimo
- Copiare i keyframe, incollarli nel punto del taglio e applicare Keyframe Assistant > Time Reverse
- Applicare F9 e nel Graph Editor spostare il picco a sinistra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoA` (shape, dentro `scena`)
- `sfondoB` (shape, dentro `scena`)
- `a` (text, dentro `scena`)
- `b` (text, dentro `scena`)
- `lampo` (shape, dentro `frame`)

## 7. Principio di animazione
Un adjustment layer con Gaussian Blur (e Levels) si attiva appena prima dello stacco e torna a fuoco, con keyframe copiati e invertiti nel tempo, per un flash di sfocatura e luminosità.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `scena.blur`: t=`0` → `0`; t=`picco` → `sfocatura` (`easingEntrata`); t=`1` → `0` (`easingUscita`)
- `lampo.opacity`: t=`0` → `0`; t=`picco` → `luminosita` (`easingEntrata`); t=`1` → `0` (`easingUscita`)
- `a.opacity`: t=`0` → `1`; t=`picco` → `1`; t=`picco` → `0`; t=`1` → `0`
- `sfondoA.opacity`: t=`0` → `1`; t=`picco` → `1`; t=`picco` → `0`; t=`1` → `0`
- `b.opacity`: t=`0` → `0`; t=`picco` → `0`; t=`picco` → `1`; t=`1` → `1`
- `sfondoB.opacity`: t=`0` → `0`; t=`picco` → `0`; t=`picco` → `1`; t=`1` → `1`

## 10. Curve di easing
- `easingEntrata`: power3.in (alternative: power2.in, expo.in)
- `easingUscita`: power3.out (alternative: expo.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "SCENA A" | Testo scena A |
| `testoB` | string | "SCENA B" | Testo scena B |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `picco` | number | 0.45 | Posizione del picco e del taglio (0-1 della durata) |
| `sfocatura` | number | 60 | Sfocatura al picco (px) |
| `luminosita` | number | 0.6 | Lampo bianco al picco (0-1) |
| `easingEntrata` | easing | "power3.in" | Easing di salita |
| `easingUscita` | easing | "power3.out" | Easing di discesa |
| `coloreA` | color | "#f4efe6" | Colore testo A |
| `coloreB` | color | "#ffb27a" | Colore testo B |
| `coloreSfondoA` | color | "#14233f" | Sfondo scena A |
| `coloreSfondoB` | color | "#3a1530" | Sfondo scena B |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |

## 13. Limitazioni tecniche
- Il tutorial non dà valori numerici: sfocatura 60 px, lampo 0,6, picco al 45% (un po' a sinistra della metà, come «sposta il picco a sinistra» nel Graph Editor) ed easing power3 sono stimati.
- Levels con Histogram al massimo è reso da un velo bianco con opacità animata, non da una curva di livelli.
- Le due scene sono due testi con due sfondi che si scambiano di colpo sul picco, dove il blur nasconde il taglio; il blur sta sul gruppo, quindi funziona anche con altro contenuto.
- Il «Time Reverse Keyframes» è incorporato: i keyframe vanno 0 → picco → 0.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `blur-flash-transizione`, `blur-flash-transizione--picco-forte-tardivo`, `blur-flash-transizione--solo-sfocatura`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/blur-flash-transizione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/blur-flash-transizione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/blur-flash-transizione/previews/default/confronto.json)
- [confronto picco-forte-tardivo](../library/techniques/blur-flash-transizione/previews/picco-forte-tardivo/confronto.json)
- [confronto solo-sfocatura](../library/techniques/blur-flash-transizione/previews/solo-sfocatura/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9979 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/blur-flash-transizione/previews/default/foglio.jpg) · [picco-forte-tardivo](../library/techniques/blur-flash-transizione/previews/picco-forte-tardivo/foglio.jpg) · [solo-sfocatura](../library/techniques/blur-flash-transizione/previews/solo-sfocatura/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

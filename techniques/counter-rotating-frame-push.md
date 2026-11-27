---
id: motion-164
slug: counter-rotating-frame-push
name: Controller con rotazioni contrarie su cornice
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «counter-rotating-frame-push»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - null-controller-globale
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["controller","con","rotazioni","contrarie","cornice","counter","rotating","frame","push"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Controller con rotazioni contrarie su cornice

## Ricerca · controller con rotazioni contrarie cornice counter rotating frame push

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-164`, categoria effetto. Due null in catena ruotano in direzioni opposte (da +8° a -8° il primo, da -8° a +8° il secondo) con spostamenti laterali contrari: poiché ruotano attorno a perni diversi, la cornice non si inclina ma scivola di lato come se spingesse contro il bordo, poi si assesta con un'apertura finale a coda lunga.

## 2. Obiettivo visivo
Due null in catena ruotano in direzioni opposte (circa da -8 a 8 gradi, poi invertite) con spostamenti laterali contrari e keyframe contrari sovrapposti: il contenitore sembra spingere contro il bordo prima di aprirsi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Primo controller ruotato di +8° e spostato a destra, secondo di -8° e spostato a sinistra.
- Fine: Entrambi i controller a 0°, posizione [0, 0]: cornice a riposo.

## 5. Riferimenti e provenienza
- How to create Animated Messages for Instagram | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=wKRW5QTLs7k&t=72s (1:12–2:25)

In After Effects (dalla fonte):
- Due null object 'frame controller' con parent in catena e frame agganciato al primo
- Alt+Shift+B e Alt+Shift+R per keyframe di Position e Rotation
- Rotazione del primo a +8 con X spostato a destra; del secondo a -8 con X a sinistra
- Copia dei keyframe e incollati dietro quelli originali, poi trascinati sovrapposti
- F9 su tutti i keyframe e allungamento con Alt sull'ultimo
- Seleziona i due frame controller, premi R
- Rotazione del primo da 8 a -8 e nel mezzo da -8 a 8

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `controller1` (group, dentro `frame`)
- `controller2` (group, dentro `controller1`)
- `cornice` (shape, dentro `controller2`)
- `testo` (text, dentro `cornice`)

## 7. Principio di animazione
Due null in catena ruotano in direzioni opposte (circa da -8 a 8 gradi, poi invertite) con spostamenti laterali contrari e keyframe contrari sovrapposti: il contenitore sembra spingere contro il bordo prima di aprirsi.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `controller1.rotate`: t=`0` → `rotazione`; t=`quotaSpinta` → `rotazione` (`easingSpinta`); t=`1` → `0` (`easingApertura`)
- `controller2.rotate`: t=`0` → `rotazione`; t=`quotaSpinta` → `rotazione` (`easingSpinta`); t=`1` → `0` (`easingApertura`)
- `controller1.translate`: t=`0` → [`spostamento`, `0`]; t=`quotaSpinta` → [`spostamento`, `0`] (`easingSpinta`); t=`1` → [`0`, `0`] (`easingApertura`)
- `controller2.translate`: t=`0` → [`spostamento`, `0`]; t=`quotaSpinta` → [`spostamento`, `0`] (`easingSpinta`); t=`1` → [`0`, `0`] (`easingApertura`)

## 10. Curve di easing
- `easingSpinta`: power2.inOut (alternative: power3.inOut, sine.inOut)
- `easingApertura`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PUSH" | Testo |
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `rotazione` | number | 8 | Rotazione dei due controller (°, uno +, l'altro -) |
| `spostamento` | number | 40 | Spostamento laterale contrario (px) |
| `quotaSpinta` | number | 0.45 | Quota della durata in cui avviene l'inversione (0-1) |
| `easingSpinta` | easing | "power2.inOut" | Easing dell'inversione |
| `easingApertura` | easing | "expo.out" | Easing dell'apertura finale |
| `coloreCornice` | color | "#e8b04a" | Colore della cornice |
| `color` | color | "#0b0909" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#1c1a1a" | Sfondo |

## 13. Limitazioni tecniche
- Il primo controller ruota attorno al punto 50% 90% del quadro, il secondo attorno al centro: la somma delle rotazioni è sempre 0 (la cornice non si inclina) ma il perno diverso produce lo scivolamento laterale. I perni sono una stima.
- Valore citato: rotazione 8°. Stimati: spostamento laterale (40 px), tempo dell'inversione (45% della durata), colori, dimensione della cornice. I keyframe sovrapposti copiati/incollati dal tutorial sono resi con un keyframe di inversione + apertura finale.
- Rispetto a «null-controller-spinta» qui ci sono due controller in catena con rotazioni opposte, non uno solo con rimbalzo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `counter-rotating-frame-push`, `counter-rotating-frame-push--forte`, `counter-rotating-frame-push--veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/counter-rotating-frame-push/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/counter-rotating-frame-push/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[null-controller-globale]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/counter-rotating-frame-push/previews/default/confronto.json)
- [confronto forte](../library/techniques/counter-rotating-frame-push/previews/forte/confronto.json)
- [confronto veloce](../library/techniques/counter-rotating-frame-push/previews/veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9981 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/counter-rotating-frame-push/previews/default/foglio.jpg) · [forte](../library/techniques/counter-rotating-frame-push/previews/forte/foglio.jpg) · [veloce](../library/techniques/counter-rotating-frame-push/previews/veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

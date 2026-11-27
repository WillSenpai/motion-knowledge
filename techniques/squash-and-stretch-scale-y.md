---
id: motion-158
slug: squash-and-stretch-scale-y
name: Schiacciamento e allungamento con scala su Y
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «squash-and-stretch-scale-y»)"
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
keywords: ["schiacciamento","allungamento","con","scala","squash","and","stretch","scale","y"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Schiacciamento e allungamento con scala su Y

## Ricerca · schiacciamento allungamento con scala squash and stretch scale y

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-158`, categoria effetto. Un blocco cade dall'alto: durante la caduta è allungato e stretto, all'impatto si schiaccia (basso e largo) e poi torna alla forma con una coda lunga. Il fondo del blocco resta appoggiato al suolo. Equivale al frame compresso con Ctrl+K e alla scala solo su Y dei tutorial.

## 2. Obiettivo visivo
Il soggetto si deforma durante il movimento: frame compresso in altezza/larghezza in caduta con motion blur, o scala solo in Y che schiaccia l'elemento all'impatto mentre un null lo fa seguire un altro elemento.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Blocco allungato e stretto sopra il bordo superiore (fuori quadro).
- Fine: Blocco a riposo, appoggiato sul suolo, con le dimensioni a riposo.

## 5. Riferimenti e provenienza
- I wanted to share it with you for a while (bart-vfx) — https://www.youtube.com/watch?v=N4Gvpjj850o&t=204s (3:24–4:25)
- Smooth Movement + Bounce = Insane Edits | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=Zg4QAyt-izY&t=453s (7:33–9:24)

In After Effects (dalla fonte):
- Ridurre la scala del personaggio e precomporlo, spostando tutti gli attributi nella nuova composizione.
- Dentro la precomposizione, usare Ctrl+K per regolare il frame: comprimere la larghezza e allungare l'altezza.
- Creare keyframe di Position (P) dall'alto verso il basso in circa 2 secondi.
- Selezionare i keyframe, applicare easy ease e attivare il motion blur (il livello precomposto va riattivato dopo la precomposizione).
- Null sopra il cappello, agganciato con Shift+pick whip e poi parentato senza Shift
- Keyframe di posizione, mid graph; scala giu con espressione copiata e Y-only (togliere constrain proportions)
- Cappello diviso con Ctrl+Shift+D al momento giusto e il layer superiore posizionato sopra il rettangolo
- Null rinominato hat controller e parentato alla frame

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `terra` (shape, dentro `frame`)
- `blocco` (shape, dentro `frame`)
- `testo` (text, dentro `blocco`)

## 7. Principio di animazione
Il soggetto si deforma durante il movimento: frame compresso in altezza/larghezza in caduta con motion blur, o scala solo in Y che schiaccia l'elemento all'impatto mentre un null lo fa seguire un altro elemento.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `blocco.translate`: t=`0` → [`0`, `caduta`]; t=`impatto` → [`0`, `0`] (`easingCaduta`); t=`1` → [`0`, `0`]
- `blocco.width`: t=`0` → `larghezzaCaduta`; t=`inizioImpatto` → `larghezzaCaduta`; t=`impatto` → `larghezzaImpatto` (`power2.in`); t=`1` → `larghezza` (`easingRitorno`)
- `blocco.height`: t=`0` → `altezzaCaduta`; t=`inizioImpatto` → `altezzaCaduta`; t=`impatto` → `altezzaImpatto` (`power2.in`); t=`1` → `altezza` (`easingRitorno`)

## 10. Curve di easing
- `easingCaduta`: power2.in (alternative: power3.in, power1.in)
- `easingRitorno`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BOB" | Testo del blocco |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `caduta` | number | 1100 | Altezza di caduta (px) |
| `inizioImpatto` | number | 0.44 | Inizio dello schiacciamento (frazione della durata) |
| `impatto` | number | 0.5 | Momento dell'impatto (frazione della durata) |
| `easingCaduta` | easing | "power2.in" | Easing della caduta |
| `easingRitorno` | easing | "expo.out" | Easing del ritorno alla forma |
| `larghezza` | number | 300 | Larghezza a riposo (px) |
| `altezza` | number | 300 | Altezza a riposo (px) |
| `larghezzaCaduta` | number | 230 | Larghezza in caduta (px, più stretto) |
| `altezzaCaduta` | number | 400 | Altezza in caduta (px, allungato) |
| `larghezzaImpatto` | number | 400 | Larghezza all'impatto (px, più largo) |
| `altezzaImpatto` | number | 170 | Altezza all'impatto (px, schiacciato) |
| `raggio` | number | 56 | Raggio degli angoli (px) |
| `quotaTerra` | number | 420 | Quota del suolo dal bordo inferiore (px) |
| `coloreBlocco` | color | "#ff6b57" | Colore del blocco |
| `coloreTerra` | color | "rgba(255,255,255,0.35)" | Colore del suolo |
| `color` | color | "#fff6ea" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 70 | Dimensione del testo (px) |
| `background` | color | "#0e1118" | Sfondo |

## 13. Limitazioni tecniche
- La deformazione usa width e height (la scala dell'adapter è uniforme), ancorate al fondo del blocco: il blocco si schiaccia verso il suolo.
- Durata di 2 s (60 fotogrammi) dal tutorial; le proporzioni di allungamento e schiacciamento, il momento dell'impatto e le curve sono stimate.
- Il motion blur in caduta non è modellato (il filtro directional-blur non è collegato a questa tecnica).
- Il null «hat controller» che fa seguire il cappello e la divisione del layer con Ctrl+Shift+D non sono modellati: la tecnica deforma un solo elemento.
- Il testo non si deforma: resta alla sua dimensione dentro il blocco, che lo ritaglia con overflow hidden.
- Il valore all'impatto è il massimo schiacciamento: da lì il blocco ritorna alla forma a riposo (non rimbalza).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `squash-and-stretch-scale-y`, `squash-and-stretch-scale-y--caduta-lenta-pesante`, `squash-and-stretch-scale-y--palla`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/squash-and-stretch-scale-y/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/squash-and-stretch-scale-y/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto caduta-lenta-pesante](../library/techniques/squash-and-stretch-scale-y/previews/caduta-lenta-pesante/confronto.json)
- [confronto default](../library/techniques/squash-and-stretch-scale-y/previews/default/confronto.json)
- [confronto palla](../library/techniques/squash-and-stretch-scale-y/previews/palla/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [caduta-lenta-pesante](../library/techniques/squash-and-stretch-scale-y/previews/caduta-lenta-pesante/foglio.jpg) · [default](../library/techniques/squash-and-stretch-scale-y/previews/default/foglio.jpg) · [palla](../library/techniques/squash-and-stretch-scale-y/previews/palla/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

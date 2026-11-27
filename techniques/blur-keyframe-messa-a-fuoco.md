---
id: motion-038
slug: blur-keyframe-messa-a-fuoco
name: Blur Keyframe Messa A Fuoco
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «blur-keyframe-messa-a-fuoco»)"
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
keywords: ["sfocatura","animata","messa","fuoco","blur","keyframe","a"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Blur Keyframe Messa A Fuoco

## Ricerca · sfocatura animata messa fuoco blur keyframe a

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-038`, categoria effetto. Sfocatura animata (Gaussian o Fast Box Blur keyframato, da circa 30-60 a 0, Repeat Edge Pixels spento): il testo esce dalla sfocatura e va a fuoco. In fase out il percorso si inverte e il testo si dissolve nello sfondo.

## 2. Obiettivo visivo
Gaussian o Fast Box Blur keyframato (da circa 30-60 a 0, Repeat Edge Pixels spento) fa uscire testo, emoji o oggetti dalla sfocatura mettendoli a fuoco, o li dissolve nello sfondo; copre il cambio e dà effetto liquido.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fase in: testo invisibile e sfocato di blurIniziale px.
- Fine: Fase in: testo nitido, sfocatura 0, opacità 1.

## 5. Riferimenti e provenienza
- This Editing Method Makes Any Reel Look Premium (bart-vfx) — https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=533s (8:53–9:13)
- Make Minimalistic UI Animations to gain attention (bart-vfx) — https://www.youtube.com/watch?v=HCYJBOWvTRw&t=1253s (20:53–21:55)
- 5 Design Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Sw9Mm78dKlo&t=138s (2:18–2:18)
- These Minimalistic Animations Take Over Instagram! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=WD1fG3W21Ps&t=568s (9:28–9:49)
- How to actually edit Viral 3D Reels (bart-vfx) — https://www.youtube.com/watch?v=aBG8Or7xBng&t=570s (9:30–9:53)
- How to make iMessage Text Bubble Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=gr-znnBnhpk&t=557s (9:17–10:37)

In After Effects (dalla fonte):
- Selezionare il video, aggiungere Gaussian Blur
- Keyframe della sfocatura, avanzare nel tempo e portarla a 50
- Estendere il movimento, F9 sui keyframe, motion blur attivato
- Gaussian Blur sul testo con keyframe, Repeat Edge Pixels disattivato, sfasato dallo zoom
- Deep Glow sul testo con Exposure a 0.3
- Motion Blur attivato sui livelli animati (screenshot, rotazione, testo)
- sfocare il testo fino a farlo sparire nello sfondo
- usare il blur per transizioni o depth of field in 3D
- Adjustment layer blur sopra lo sfondo e sotto avatar e freccia
- Gaussian Blur con keyframe di Blurriness, poi portato a circa 13

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Gaussian o Fast Box Blur keyframato (da circa 30-60 a 0, Repeat Edge Pixels spento) fa uscire testo, emoji o oggetti dalla sfocatura mettendoli a fuoco, o li dissolve nello sfondo; copre il cambio e dà effetto liquido.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `testo.blur`: t=`0` → `blurIniziale`; t=`1` → `0` (`easing`)
- `testo.opacity`: t=`0` → `0`; t=`0.4` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut)
- `exitEasing`: power3.in (alternative: power4.in, power2.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FOCUS" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `blurIniziale` | number | 30 | Sfocatura iniziale (px; 30-60 nei tutorial) |
| `easing` | easing | "expo.out" | Easing della messa a fuoco |
| `phase` | enum | "in" | Fase: messa a fuoco (in) o dissolvenza nella sfocatura (out) |
| `exitEasing` | easing | "power3.in" | Easing di uscita (fase out) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il blur CSS non ripete i pixel dei bordi (come Repeat Edge Pixels spento nei tutorial).
- Valori di Bart: sfocatura da 30 a 0 (da 50, 60, 35 o 13 secondo l'uso). Durata, easing e dissolvenza in opacità sono stimati.
- Non modellati: il motion blur sui livelli animati, il Deep Glow con esposizione 0,3 sul testo e lo sfasamento dallo zoom.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `blur-keyframe-messa-a-fuoco`, `blur-keyframe-messa-a-fuoco--forte-60`, `blur-keyframe-messa-a-fuoco--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/blur-keyframe-messa-a-fuoco/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/blur-keyframe-messa-a-fuoco/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/blur-keyframe-messa-a-fuoco/previews/default/confronto.json)
- [confronto forte-60](../library/techniques/blur-keyframe-messa-a-fuoco/previews/forte-60/confronto.json)
- [confronto uscita](../library/techniques/blur-keyframe-messa-a-fuoco/previews/uscita/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9977 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/blur-keyframe-messa-a-fuoco/previews/default/foglio.jpg) · [forte-60](../library/techniques/blur-keyframe-messa-a-fuoco/previews/forte-60/foglio.jpg) · [uscita](../library/techniques/blur-keyframe-messa-a-fuoco/previews/uscita/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

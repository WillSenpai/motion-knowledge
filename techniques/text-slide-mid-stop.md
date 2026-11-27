---
id: motion-182
slug: text-slide-mid-stop
name: Testo con sosta a metà percorso
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «text-slide-mid-stop»)"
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
keywords: ["testo","con","sosta","metà","percorso","text","slide","mid","stop"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo con sosta a metà percorso

## Ricerca · testo con sosta metà percorso text slide mid stop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-182`, categoria testo. Il testo sale da sotto il quadro, si ferma al centro dello schermo e poi riparte verso l'alto: nella curva di velocità della posizione Y c'è un tratto piatto (velocità zero) a metà. Parte veloce, frena fino al centro, sosta, poi accelera in uscita. Quattro keyframe di traslazione con un tratto di sosta tra il secondo e il terzo.

## 2. Obiettivo visivo
Con Separate Dimensions si dà alla Y un tratto piatto nella curva di velocità: il testo parte veloce, si ferma al centro dello schermo e poi riparte.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo sotto il quadro (2040 px sotto il centro).
- Fine: Testo sopra il quadro (1460 px sopra il centro).

## 5. Riferimenti e provenienza
- Graphs Explained (Key to Smooth Edits) (bart-vfx) — https://www.youtube.com/watch?v=XUhVorNjIGE&t=287s (4:47–8:10)

In After Effects (dalla fonte):
- Keyframe di posizione: Y in basso, poi Y in alto, Easy Ease (F9 per gli Easy Ease sui keyframe selezionati)
- Tasto destro sulla posizione > Separate Dimensions, poi tenere Ctrl e selezionare Z e X per tenere solo la curva Y
- Nel Value Graph (Ctrl + rotella per ingrandire) mostrare le maniglie gialle; il primo keyframe viene trascinato in basso, il secondo in alto
- Appiattire il tratto centrale in modo che la velocita sia zero dove il testo si ferma
- Spostare la curva in alto o in basso finche il punto di stop non coincide con il centro; poi ritoccare per evitare il rimbalzo indietro

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Con Separate Dimensions si dà alla Y un tratto piatto nella curva di velocità: il testo parte veloce, si ferma al centro dello schermo e poi riparte.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `testo.translate`: t=`0` → [`0`, `partenza`]; t=`inizioSosta` → [`0`, `0`] (`easingArrivo`); t=`fineSosta` → [`0`, `0`]; t=`1` → [`0`, `arrivo`] (`easingUscita`)

## 10. Curve di easing
- `easingArrivo`: power4.out (alternative: expo.out, power3.out)
- `easingUscita`: power3.in (alternative: power2.in, expo.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SOSTA" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `partenza` | number | 2040 | Distanza di partenza sotto il centro (px): Y 3000 in AE = 3000 - 960 |
| `arrivo` | number | -1460 | Posizione finale rispetto al centro (px): Y -500 in AE = -500 - 960 |
| `inizioSosta` | number | 0.35 | Quando il testo arriva al centro (0-1 della durata) |
| `fineSosta` | number | 0.6 | Quando il testo riparte (0-1 della durata) |
| `easingArrivo` | easing | "power4.out" | Easing dell'arrivo (parte veloce, frena) |
| `easingUscita` | easing | "power3.in" | Easing dell'uscita (accelera) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il valore di posizione Y di After Effects (3000 → -500, centro del quadro 960) è convertito in scostamenti dal centro: +2040 e -1460 px.
- Il tutorial disegna la curva a mano nel Value Graph: qui è resa con arrivo power4.out, sosta e uscita power3.in (nessun rimbalzo indietro). Posizione e durata della sosta (35%-60% di 90 fotogrammi) sono stimate.
- Durante la sosta il testo è fermo sul centro: con pochi fotogrammi il tratto piatto si riduce a pochi fotogrammi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-slide-mid-stop`, `text-slide-mid-stop--sosta-lunga`, `text-slide-mid-stop--veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-slide-mid-stop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-slide-mid-stop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/text-slide-mid-stop/previews/default/confronto.json)
- [confronto sosta-lunga](../library/techniques/text-slide-mid-stop/previews/sosta-lunga/confronto.json)
- [confronto veloce](../library/techniques/text-slide-mid-stop/previews/veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9966 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/text-slide-mid-stop/previews/default/foglio.jpg) · [sosta-lunga](../library/techniques/text-slide-mid-stop/previews/sosta-lunga/foglio.jpg) · [veloce](../library/techniques/text-slide-mid-stop/previews/veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

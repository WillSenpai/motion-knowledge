---
id: motion-074
slug: desaturazione-selettiva-isolamento
name: Desaturazione selettiva e isolamento
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «desaturazione-selettiva-isolamento»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["desaturazione","selettiva","isolamento"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Desaturazione selettiva e isolamento

## Ricerca · desaturazione selettiva isolamento

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-074`, categoria effetto. La scena passa in bianco e nero tranne un elemento chiave (qui un bottone rosso): il colore guida l'occhio. Come in After Effects, il livello sotto resta a colori e sopra c'è una copia in bianco e nero (Black and White / Tint) con una maschera ellittica invertita e sfumata che lascia un foro attorno all'elemento. L'opacità della copia grigia entra da 0 a 1.

## 2. Obiettivo visivo
Bianco e nero o desaturazione (Lumetri Hue vs Saturation, Tint, Black and White) su tutto tranne un elemento chiave (canestro, bottone, occhi rossi, polaroid, nastro): il colore guida l'occhio dove serve.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena a colori.
- Fine: Scena in bianco e nero con un foro sfumato a colori attorno all'elemento chiave.

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=860s (14:20–14:48)
- Turn Your IG into Magnetic Animation in 2025 (bart-vfx) — https://www.youtube.com/watch?v=_ouYvlbiyOs&t=333s (5:33–5:54)
- You won't believe the results! (bart-vfx) — https://www.youtube.com/watch?v=o9WsUnpWj_Y&t=599s (9:59–10:19)
- Full 3D Animation Tutorial (Watch me edit) (bart-vfx) — https://www.youtube.com/watch?v=qsFpXYhL15A&t=278s (4:38–5:00)
- BartVFX 3D Viral Reel Recreated (bart-vfx) — https://www.youtube.com/watch?v=Od7ERuG9mX4&t=107s (1:47–2:33)

In After Effects (dalla fonte):
- Layer del canestro duplicato; Tint applicato al layer inferiore
- Ellipse tool per la maschera sul layer
- Tasto F e sfumatura della feather
- Lumetri Color su un livello sopra gli altri
- Curves, Hue vs Saturation
- Quattro punti sulla curva e abbassamento dei colori vicini a quello del follow
- Copiare l'effetto Black and White sui livelli video.
- Duplicare il livello video con Ctrl+Shift+D e trimmarlo.
- Applicare Black and White al duplicato sottostante e rimuoverlo dalla copia dove serve.
- Aggiungere Lumetri Color al layer del drago

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `colore` (group, dentro `frame`)
- `coloreSfondo` (shape, dentro `colore`)
- `coloreVerde` (shape, dentro `colore`)
- `coloreGiallo` (shape, dentro `colore`)
- `coloreBottone` (shape, dentro `colore`)
- `coloreTesto` (text, dentro `colore`)
- `grigia` (group, dentro `frame`)
- `grigiaSfondo` (shape, dentro `grigia`)
- `grigiaVerde` (shape, dentro `grigia`)
- `grigiaGiallo` (shape, dentro `grigia`)
- `grigiaBottone` (shape, dentro `grigia`)
- `grigiaTesto` (text, dentro `grigia`)

## 7. Principio di animazione
Bianco e nero o desaturazione (Lumetri Hue vs Saturation, Tint, Black and White) su tutto tranne un elemento chiave (canestro, bottone, occhi rossi, polaroid, nastro): il colore guida l'occhio dove serve.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `grigia.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `grigia.maskInv`: t=`0` → [`centroX`, `centroY`, `raggioX`, `raggioY`, `sfumatura`]; t=`1` → [`centroX`, `centroY`, `raggioX`, `raggioY`, `sfumatura`]

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FOCUS" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#000000" | Sfondo |
| `centroX` | number | 50 | Elemento chiave: posizione X (% del quadro) |
| `centroY` | number | 60 | Elemento chiave: posizione Y (% del quadro) |
| `raggioX` | number | 28 | Foro: raggio orizzontale (% della larghezza) |
| `raggioY` | number | 16 | Foro: raggio verticale (% dell'altezza) |
| `sfumatura` | number | 40 | Feather del foro (%) |
| `grigio` | number | 1 | Quantità di bianco e nero (0-1; 1 = tutto grigio) |
| `intensita` | number | 1 | Opacità finale della copia grigia (0-1) |
| `easing` | easing | "power2.inOut" | Easing della desaturazione |
| `coloreChiave` | color | "#e0262b" | Colore dell'elemento chiave (rosso) |
| `coloreVerde` | color | "#2fa36b" | Colore del quadrato |
| `coloreGiallo` | color | "#f2c230" | Colore del cerchio |
| `coloreA` | color | "#1f6fa5" | Sfondo (alto) |
| `coloreB` | color | "#16264a" | Sfondo (basso) |

## 13. Limitazioni tecniche
- Lumetri Hue vs Saturation (quattro punti sulla curva) non è modellato: il bianco e nero è un grayscale() CSS su una copia della scena; il foro è una maschera ellittica invertita e sfumata (le maschere sono sempre ellittiche, niente forma libera).
- Il foro deve coprire l'elemento: raggioX/raggioY sono % del quadro (28% × 16% ≈ 300 × 307 px, con feather 40 resta pieno il 60% interno) e vanno aggiornati se si sposta l'elemento (centroX/centroY).
- Nessun valore numerico di Bart se non i 4 punti della curva: i raggi, il feather e il colore dei vari elementi sono stimati. Tint, Black and White e Hue vs Saturation danno gli stessi grigi solo in modo approssimato.
- Per un contenuto diverso duplicare gli elementi nel gruppo «grigia» (stessi elementi, stesso ordine). L'elemento chiave è nei due gruppi con gli stessi parametri di posizione.
- La maschera della copia grigia è statica: non segue un elemento in movimento (l'animazione in tutorial è sul colore, non sulla maschera).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `desaturazione-selettiva-isolamento`, `desaturazione-selettiva-isolamento--foro-alto-parziale`, `desaturazione-selettiva-isolamento--foro-largo-sfumato`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/desaturazione-selettiva-isolamento/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/desaturazione-selettiva-isolamento/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/desaturazione-selettiva-isolamento/previews/default/confronto.json)
- [confronto foro-alto-parziale](../library/techniques/desaturazione-selettiva-isolamento/previews/foro-alto-parziale/confronto.json)
- [confronto foro-largo-sfumato](../library/techniques/desaturazione-selettiva-isolamento/previews/foro-largo-sfumato/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9919 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/desaturazione-selettiva-isolamento/previews/default/foglio.jpg) · [foro-alto-parziale](../library/techniques/desaturazione-selettiva-isolamento/previews/foro-alto-parziale/foglio.jpg) · [foro-largo-sfumato](../library/techniques/desaturazione-selettiva-isolamento/previews/foro-largo-sfumato/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

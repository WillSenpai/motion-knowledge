---
id: motion-108
slug: halftone-retino
name: Retino halftone
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «halftone-retino»)"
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
keywords: ["retino","halftone"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Retino halftone

## Ricerca · retino halftone

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-108`, categoria effetto. Scompone la scena in punti stampati la cui dimensione segue la luminosità (halftone Boris FX, RGB, HD Scale circa 3) e lo miscela con l'originale, con ombre blu per il look moody. Implementato con una copia in grigio moltiplicata per un reticolo di punti radiali e poi un forte contrasto che fa da soglia.

## 2. Obiettivo visivo
Halftone (Boris FX, RGB, HD Scale circa 3) su adjustment layer scompone l'immagine in punti stampati; con curves e tritone o ombre blu dà un look grafico e moody.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena originale con ombre blu, senza retino.
- Fine: Retino a punti miscelato con l'originale all'intensità scelta.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=1034s (17:14–17:55)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=1212s (20:12–21:59)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=628s (10:28–10:51)

In After Effects (dalla fonte):
- Adjustment layer Lumetri Color: ombre spostate verso i blu, poi ridotte un poco
- Adjustment layer halftone con BCC Halftone, color scheme su RGB (in alternativa, si può usare solo Lumetri)
- Creare un livello di regolazione e applicare Halftone (plugin Boris FX, opzionale)
- Impostare il colore su RGB e HD Scale a 3
- Creare un livello con Curves e abbassare le ombre
- Creare un livello con Tritone e miscelarlo con l'originale al 50%
- Nuovo livello di regolazione 'halftone'
- Effetto Halftone (Boris FX): Color Scheme su RGB
- HD Scale a 3

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `originale` (group, dentro `frame`)
- `orFondo` (shape, dentro `originale`)
- `orAlto` (text, dentro `originale`)
- `orTesto` (text, dentro `originale`)
- `orBasso` (text, dentro `originale`)
- `ombreBlu` (shape, dentro `originale`)
- `retino` (group, dentro `frame`)
- `grigio` (group, dentro `retino`)
- `grFondo` (shape, dentro `grigio`)
- `grAlto` (text, dentro `grigio`)
- `grTesto` (text, dentro `grigio`)
- `grBasso` (text, dentro `grigio`)
- `punti` (shape, dentro `retino`)

## 7. Principio di animazione
Halftone (Boris FX, RGB, HD Scale circa 3) su adjustment layer scompone l'immagine in punti stampati; con curves e tritone o ombre blu dà un look grafico e moody.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `retino.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DOTS" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing della dissolvenza del retino |
| `passo` | number | 18 | Passo del reticolo (px; HD Scale 3 stimato) |
| `soglia` | number | 18 | Contrasto di soglia (più alto = punti netti) |
| `luminosita` | number | 1.5 | Luminosità della copia (dimensione dei punti) |
| `intensita` | number | 0.5 | Intensità del retino sopra l'originale (tritone 50%) |
| `coloreOmbre` | color | "#0e2a66" | Colore delle ombre (blu) |
| `forzaOmbre` | number | 0.6 | Forza delle ombre colorate |
| `coloreChiaro` | color | "#e8d9b8" | Scena: colore chiaro |
| `coloreScuro` | color | "#2a2f45" | Scena: colore scuro |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE del BCC Halftone (plugin Boris FX a pagamento): il punto più grande dove la copia è più chiara nasce dal prodotto (multiply) tra la scena in grigio sfocata e un reticolo di gradienti radiali, poi contrast() alto fa da soglia. Il reticolo è ortogonale (nessun angolo di retino), il colore è bianco/nero, non CMYK; «Color Scheme RGB» non è modellato.
- Le zone chiare ottengono punti grandi e le scure punti piccoli (retino «bianco su nero»): non una stampa a inchiostro.
- Valori del tutorial: HD Scale 3 (nessuna unità in px: il passo di 18 px è stimato), tritone miscelato al 50%, ombre spostate verso il blu e poi ridotte. Curves sulle ombre e Tritone non sono modellati a parte (si veda tritone-mappa-colori). Colori e scena sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `halftone-retino`, `halftone-retino--fine`, `halftone-retino--forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/halftone-retino/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/halftone-retino/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/halftone-retino/previews/default/confronto.json)
- [confronto fine](../library/techniques/halftone-retino/previews/fine/confronto.json)
- [confronto forte](../library/techniques/halftone-retino/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9947 · 5 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/halftone-retino/previews/default/foglio.jpg) · [fine](../library/techniques/halftone-retino/previews/fine/foglio.jpg) · [forte](../library/techniques/halftone-retino/previews/forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

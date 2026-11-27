---
id: motion-087
slug: vignette-linee-tv
name: Vignetta con linee TV
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «vignette-linee-tv»)"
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
keywords: ["vignetta","con","linee","vignette","tv"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Vignetta con linee TV

## Ricerca · vignetta con linee vignette tv

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-087`, categoria effetto. Vignetta e linee TV sopra la scena, come nel tutorial: un livello di regolazione Vignette scurisce i bordi e un solido con Grid (Width 6, Border 1, nero) in Soft Light aggiunge la texture a scansione di uno schermo vecchio. Le due componenti compaiono in dissolvenza insieme: il centro resta leggibile, i bordi si scuriscono e le righe attraversano tutto il quadro.

## 2. Obiettivo visivo
Vignetta più linee TV o griglia nera sottile in Soft Light scuriscono i bordi e aggiungono texture a scansione da schermo vecchio.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena pulita, senza vignetta né linee.
- Fine: Bordi scuriti dalla vignetta e linee orizzontali sottili su tutta la scena.

## 5. Riferimenti e provenienza
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=727s (12:07–12:51)
- Slow It Down (3D Editing) (bart-vfx) — https://www.youtube.com/watch?v=H5rGPLmVjhs&t=379s (6:19–6:39)
- Watch Me Edit 3D Animation From Scratch: BartVFX (bart-vfx) — https://www.youtube.com/watch?v=UzSu6cfVEC8&t=754s (12:34–13:21)
- Steal My Editing Workflow (bart-vfx) — https://www.youtube.com/watch?v=ghKIjJfIGyo&t=586s (9:46–10:27)

In After Effects (dalla fonte):
- Creare un livello di regolazione Vignette, aumentare Amount ed alzare Highlights per rendere visibili le ombre
- Creare un solid Grid con effetto Grid, Width Slider, Border a 1 e colore nero
- Impostare Width della griglia a 6
- Impostare la modalita' di fusione su Soft Light
- Adjustment layer con Vignette
- Linee TV aggiunte sopra la scena
- Nuovo adjustment layer con effetto Vignette
- Solido TV lines con preset di linee
- Curve per aggiungere ombre; precomp con deep glow proposto ma non confermato
- Vignette sopra la scena

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `vignetta` (shape, dentro `scena`)
- `linee` (shape, dentro `scena`)

## 7. Principio di animazione
Vignetta più linee TV o griglia nera sottile in Soft Light scuriscono i bordi e aggiungono texture a scansione da schermo vecchio.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `vignetta.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `linee.opacity`: t=`0` → `0`; t=`1` → `opacitaLinee` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "TV" | Testo della scena |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `intensita` | number | 0.85 | Intensità della vignetta (0-1, Amount) |
| `inizio` | number | 35 | Raggio dove inizia il buio (%) |
| `coloreVignetta` | color | "#000000" | Colore della vignetta |
| `passo` | number | 6 | Passo delle linee TV (px; Width 6) |
| `spessore` | number | 1 | Spessore della linea (px; Border 1) |
| `coloreLinee` | color | "#000000" | Colore delle linee |
| `modalita` | enum | "soft-light" | Metodo di fusione delle linee |
| `opacitaLinee` | number | 0.6 | Opacità finale delle linee (0-1) |
| `easing` | easing | "power2.inOut" | Easing della dissolvenza |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorSfondo1` | color | "#c9d2e3" | Scena: colore alto |
| `colorSfondo2` | color | "#6c7b99" | Scena: colore basso |
| `background` | color | "#000000" | Sfondo del quadro |

## 13. Limitazioni tecniche
- Valori dal tutorial: Width della griglia 6, Border 1, colore nero, Soft Light. Passo 6 px e spessore 1 px sono applicati direttamente su 1080x1920 (il tutorial lavora su HD): sono stime di resa.
- Opacità delle linee 0,6 e intensità della vignetta 0,85 sono stimate. «valore_iniziale» 25 e «valore_finale» 15 della voce non hanno un parametro chiaro nei passi (probabilmente Amount/Highlights): non modellati.
- Vignette di After Effects con Highlights alzati (Pin Highlights) non è modellata: il gradiente radiale scurisce anche le luci vicino ai bordi.
- Curves per alzare i neri, esposizione, deep glow e Warp con preset TV lines (citati come varianti) non sono modellati.
- sfondoScena ha zIndex -1: un elemento position:absolute viene disegnato sopra i fratelli non posizionati; vignetta e linee stanno sopra il testo di proposito (sono livelli di regolazione).
- mix-blend-mode soft-light sulle linee nere scurisce poco: con la scena chiara l'effetto è visibile; per più contrasto usare overlay o multiply.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `vignette-linee-tv`, `vignette-linee-tv--linee-fitte-overlay`, `vignette-linee-tv--vignetta-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/vignette-linee-tv/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/vignette-linee-tv/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/vignette-linee-tv/previews/default/confronto.json)
- [confronto linee-fitte-overlay](../library/techniques/vignette-linee-tv/previews/linee-fitte-overlay/confronto.json)
- [confronto vignetta-forte](../library/techniques/vignette-linee-tv/previews/vignetta-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9932 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/vignette-linee-tv/previews/default/foglio.jpg) · [linee-fitte-overlay](../library/techniques/vignette-linee-tv/previews/linee-fitte-overlay/foglio.jpg) · [vignetta-forte](../library/techniques/vignette-linee-tv/previews/vignetta-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

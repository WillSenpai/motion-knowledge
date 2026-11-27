---
id: motion-213
slug: mosaico-pixelazione
name: Mosaico di blocchi
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «mosaico-pixelazione»)"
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
keywords: ["mosaico","blocchi","pixelazione"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Mosaico di blocchi

## Ricerca · mosaico blocchi pixelazione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-213`, categoria effetto. Mosaic di After Effects con blocchi orizzontali e verticali uguali (80x80 su 1080 px = blocchi da circa 14 px): immagine e testo si pixelizzano per un buildup digitale o una texture a bassa risoluzione. Il filtro è statico: l'effetto entra o esce con una dissolvenza tra l'originale nitido e la copia a blocchi.

## 2. Obiettivo visivo
Mosaic con blocchi orizzontali e verticali collegati (80x80) pixelizza immagine o testo per un buildup digitale o una texture a bassa risoluzione, a volte con glow.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Con «entra»: immagine e testo nitidi (la copia a blocchi è trasparente).
- Fine: Con «entra»: tutto a blocchi (la copia a blocchi è opaca e copre l'originale).

## 5. Riferimenti e provenienza
- Simple Techniques I Use to Make Fire Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Wad0DnIHg3s&t=220s (3:40–4:43)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=49s (0:49–1:14)
- Stop Making Flat Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=nLrhFft-lS8&t=109s (1:49–2:12)

In After Effects (dalla fonte):
- Effetto Mosaic
- Blocchi verticali collegati a quelli orizzontali (parent) per controllarli con un solo valore
- Valore del mosaico intorno a 200
- Effetto Glow con radius aumentato
- Mosaic sull'adjustment layer
- Horizontal Blocks 80, Vertical Blocks 80
- Applicare Mosaic al livello di testo.
- Collegare (parent) i blocchi verticali a quelli orizzontali, per controllarli con una sola proprietà.
- Impostare il valore a 250.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxMosaico` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (image, dentro `scena`)
- `testo` (text, dentro `scena`)
- `mosaico` (group, dentro `frame`)
- `sfondoMosaico` (image, dentro `mosaico`)
- `testoMosaico` (text, dentro `mosaico`)

## 7. Principio di animazione
Mosaic con blocchi orizzontali e verticali collegati (80x80) pixelizza immagine o testo per un buildup digitale o una texture a bassa risoluzione, a volte con glow.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `mosaico.opacity`: t=`0` → `direzione` (per opzione); t=`1` → `direzione` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "PIXEL" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `blocco` | number | 14 | Lato del blocco (px; 80 blocchi su 1080 px ≈ 14) |
| `direzione` | enum | "entra" | Mosaico: entra (nitido → a blocchi) o esce (a blocchi → nitido) |
| `easing` | easing | "power2.inOut" | Easing della dissolvenza |
| `immagine` | string | "" | Immagine: file o URL (vuoto = gradiente con strisce) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 300 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Mosaic di AE conta i blocchi (80 orizzontali = 80 verticali, collegati con un solo parent); qui si dà il lato del blocco in px (1080/80 ≈ 14 px, stimato). Il valore 200-250 citato per il «Mosaic» del testo è un'altra scala del plugin e non ha corrispondenza diretta: per blocchi più grossi alzare «blocco».
- Il filtro pixelate è statico (nessuna traccia): niente buildup progressivo dei blocchi. Si anima solo l'opacità della copia a blocchi, che si dissolve sull'originale.
- L'effetto con glow («radius aumentato») non è modellato: usare in coppia una tecnica di glow esistente (es. glow-da-duplicato-sfocato).
- Contenuto dimostrativo: strisce diagonali e testo grande, per mostrare i blocchi anche sui bordi. Per un'immagine reale usare il parametro «immagine».

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `mosaico-pixelazione`, `mosaico-pixelazione--blocchi-grandi`, `mosaico-pixelazione--esce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/mosaico-pixelazione/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/mosaico-pixelazione/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blocchi-grandi](../library/techniques/mosaico-pixelazione/previews/blocchi-grandi/confronto.json)
- [confronto default](../library/techniques/mosaico-pixelazione/previews/default/confronto.json)
- [confronto esce](../library/techniques/mosaico-pixelazione/previews/esce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9949 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blocchi-grandi](../library/techniques/mosaico-pixelazione/previews/blocchi-grandi/foglio.jpg) · [default](../library/techniques/mosaico-pixelazione/previews/default/foglio.jpg) · [esce](../library/techniques/mosaico-pixelazione/previews/esce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

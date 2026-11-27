---
id: motion-056
slug: tritone-mappa-colori
name: Tritone: mappatura a tre colori
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «tritone-mappa-colori»)"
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
keywords: ["tritone","mappatura","tre","colori","mappa"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Tritone: mappatura a tre colori

## Ricerca · tritone mappatura tre colori mappa

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-056`, categoria effetto. Il contenuto a colori (logo, sfondo) si trasforma in un tritone: ombre bluastre, mezzitoni marroni, luci bianche, per adattarlo a una palette o dare un look vintage (effetto Tritone di After Effects). Implementato con una copia in scala di grigi e tre strati di fusione (color, multiply, lighten) con dissolvenza dall'originale.

## 2. Obiettivo visivo
Tritone assegna colori a ombre, mezzitoni e luci di logo o sfondo (mezzitoni dal marrone al bianco, ombre bluastre) per adattarli alla palette; spesso seguito da glow o sweep.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Contenuto a colori originale.
- Fine: Contenuto in scala di grigi rimappato: ombre, mezzitoni e luci nei tre colori scelti (intensità 1).

## 5. Riferimenti e provenienza
- Creating 3D Scene from Scratch (bart-vfx) — https://www.youtube.com/watch?v=7uu3rbpD2vM&t=612s (10:12–10:36)
- Use these Effects to create Banger Animations (bart-vfx) — https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=665s (11:05–11:48)
- I made PlayStation AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=KIwWPYDEMsc&t=514s (8:34–9:16)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=128s (2:08–2:29)
- How to create Glass Effect in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=Pcpr6hhqB_M&t=355s (5:55–6:18)
- You need these seamless transition for UI Animations (bart-vfx) — https://www.youtube.com/watch?v=YyWOrPP9plg&t=181s (3:01–3:44)

In After Effects (dalla fonte):
- Precomporre di nuovo il logo
- Applicare Tritone: mediotoni da marrone a bianco, ombre bluastre
- Applicare Deep Glow, aumentare il Radius ed impostare Exposure a 0.3
- Applicare CC Light Sweep in cima allo stack, colore bianco, Edge Thickness a 1, Sweep Intensity a 20 e larghezza aumentata
- Applicare Tritone al livello dello sfondo per un look vintage
- Creare un livello di regolazione Lumetri Color
- Nelle Curves abbassare le ombre e aggiungere una curva a S per le alte luci
- Nelle Color Wheels impostare le ombre su un colore blu
- Livello di regolazione con effetto Tritone, scegliere un colore più chiaro per la parte bassa dello sfondo
- Sul cerchio applicare CC Light Sweep, intensità a 0, ridurre lo spessore del bordo e aumentare la larghezza

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `originale` (group, dentro `frame`)
- `originaleSfondo` (shape, dentro `originale`)
- `originaleDisco` (shape, dentro `originale`)
- `originaleTesto` (text, dentro `originale`)
- `tritone` (group, dentro `frame`)
- `grigio` (group, dentro `tritone`)
- `grigioSfondo` (shape, dentro `grigio`)
- `grigioDisco` (shape, dentro `grigio`)
- `grigioTesto` (text, dentro `grigio`)
- `mezzi` (shape, dentro `tritone`)
- `luci` (shape, dentro `tritone`)
- `ombre` (shape, dentro `tritone`)

## 7. Principio di animazione
Tritone assegna colori a ombre, mezzitoni e luci di logo o sfondo (mezzitoni dal marrone al bianco, ombre bluastre) per adattarli alla palette; spesso seguito da glow o sweep.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `tritone.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LOGO" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `intensita` | number | 1 | Intensità del tritone (opacità finale) |
| `coloreOmbre` | color | "#1b2f7a" | Colore delle ombre (bluastro) |
| `forzaOmbre` | number | 0.7 | Forza delle ombre (opacità dello strato lighten) |
| `coloreMezzi` | color | "#9a6334" | Colore dei mezzitoni (marrone) |
| `coloreLuci` | color | "#ffffff" | Colore delle luci (bianco = invariate) |
| `easing` | easing | "power2.inOut" | Easing della transizione |
| `coloreA` | color | "#b0203f" | Contenuto: colore alto |
| `coloreB` | color | "#0b5f78" | Contenuto: colore basso |
| `coloreDisco` | color | "#ffd23f" | Contenuto: colore del disco |
| `color` | color | "#14110f" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE: non esiste una mappa di gradiente per luminosità. Si usa il contenuto in grayscale(1) con tre strati di fusione: «color» (mezzitoni, mantiene la luminosità del livello sotto), «multiply» (tinta delle luci, bianco = invariate) e «lighten» (alza i canali scuri verso il colore delle ombre, a opacità forzaOmbre per non virare troppo i mezzitoni). Le tre tinte non sono mappate esattamente su 0 / 50% / 100% di luminosità.
- La dissolvenza è tra il livello originale e il livello tritone (opacità), non una variazione continua dei colori.
- Valori del tutorial: nessun codice colore numerico (mezzitoni da marrone a bianco, ombre bluastre, hex non letto). I colori e la scena dimostrativa sono stimati.
- Non modellati: Deep Glow (exposure 0,3), CC Light Sweep (edge thickness 1-2, intensità 0-20), Lumetri Color, Vignette (opacità 30): sono effetti a parte della libreria (text-glow, light-sweep-*, vignette-bordi).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tritone-mappa-colori`, `tritone-mappa-colori--freddo`, `tritone-mappa-colori--sfumato`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tritone-mappa-colori/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tritone-mappa-colori/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/tritone-mappa-colori/previews/default/confronto.json)
- [confronto freddo](../library/techniques/tritone-mappa-colori/previews/freddo/confronto.json)
- [confronto sfumato](../library/techniques/tritone-mappa-colori/previews/sfumato/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9897 · 9 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso default guardato (21/11): effetto visibile e uguale nei due motori; SSIM sotto 0,995 per differenze di antialiasing/sfumatura) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/tritone-mappa-colori/previews/default/foglio.jpg) · [freddo](../library/techniques/tritone-mappa-colori/previews/freddo/foglio.jpg) · [sfumato](../library/techniques/tritone-mappa-colori/previews/sfumato/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

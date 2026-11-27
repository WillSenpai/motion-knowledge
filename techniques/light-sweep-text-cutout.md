---
id: motion-145
slug: light-sweep-text-cutout
name: Light sweep sul testo in cut out
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «light-sweep-text-cutout»)"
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
keywords: ["light","sweep","sul","testo","cut","out","text","cutout"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Light sweep sul testo in cut out

## Ricerca · light sweep sul testo cut out text cutout

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-145`, categoria effetto. Testo trasparente (cut out: si vede il soggetto attraverso le lettere) con un sottile bordo; un riflesso morbido lo attraversa e illumina solo i margini delle lettere, non il riempimento. CC Light Sweep con Light Reception su Cut Out, forma Smooth, larghezza e intensità aumentate. Un bagliore leggero stacca le cifre dallo sfondo.

## 2. Obiettivo visivo
CC Light Sweep con Light Reception su Cut Out lascia trasparente il testo: il riflesso attraversa solo i margini delle lettere.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo trasparente con solo il bordo tenue: banda di luce fuori dal testo, a destra.
- Fine: Banda uscita a sinistra; il bordo torna tenue.

## 5. Riferimenti e provenienza
- How to Actually Stylize Your Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=8w9MPl3e9lE&t=427s (7:07–8:53)
- That Search Bar needs to be in your Project Panel | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=HDgtlmVBut0&t=313s (5:13–5:33)

In After Effects (dalla fonte):
- Digitare i valori 31.1 / PTS, 4.3 / REB, 6.6 / AST con lo Type Tool, con il font Articulate o simile
- Abbassare la dimensione del PTS e impostare lo stile a Regular
- Applicare CC Light Sweep al testo SGA, Light Reception su Cutout, forma Smooth, aumentare Width e Intensity
- Impostare Edge Thickness a 0
- Mettere il testo sotto il Glow e in modalita' Overlay sopra il soggetto
- CC Light Sweep sul layer di testo
- Light Reception su Cut Out
- Edge Thickness a 0
- Sweep intensity aumentata
- Shape su Smooth e larghezza aumentata

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `soggetto` (shape, dentro `frame`)
- `luce` (text, dentro `frame`)
- `interno` (text, dentro `frame`)
- `bordo` (text, dentro `frame`)

## 7. Principio di animazione
CC Light Sweep con Light Reception su Cut Out lascia trasparente il testo: il riflesso attraversa solo i margini delle lettere.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `luce.bgPos`: t=`0` → [`100`, `50`]; t=`1` → [`0`, `50`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power3.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "31.1 PTS\n4.3 REB\n6.6 AST" | Testo (a capo con \n) |
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `spessore` | number | 3 | Spessore del bordo luminoso (px) |
| `coloreBordo` | color | "#ffffff55" | Colore del bordo a riposo |
| `luce` | color | "#ffffff" | Colore della luce |
| `bagliore` | number | 10 | Raggio del bagliore (px) |
| `coloreBagliore` | color | "#ffffff66" | Colore del bagliore |
| `bandaInizio` | number | 38 | Inizio della banda (% del gradiente) |
| `bandaFine` | number | 62 | Fine della banda (%) |
| `coloreChiaro` | color | "#d98a4f" | Soggetto: colore chiaro |
| `coloreScuro` | color | "#1a2548" | Soggetto: colore scuro |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 105 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: Light Reception = Cut Out, Edge Thickness 0, forma Smooth, larghezza e intensità aumentate (senza numeri), dimensione dei numeri 105. Spessore del bordo (3 px), bagliore (10 px), colori e banda del gradiente sono stimati.
- Il gradiente è largo il 300% del testo: con background-position da 100% a 0% la banda lo attraversa tutta.
- Il testo è trasparente (si vede il soggetto). La luce è un testo con gradiente ritagliato sul glifo (background-clip: text) e stroke doppio dello spessore; sopra, una copia «interno» ridisegna il soggetto dentro le lettere, così resta acceso solo il margine esterno (metà dello stroke). Il bordo tenue con bagliore sta in cima.
- Il livello «interno» ripete il gradiente del soggetto: se il soggetto è un'altra immagine va cambiato anche lì, con lo stesso riquadro a tutto quadro (testo e soggetto devono avere la stessa geometria).
- Il testo di esempio (tre statistiche, font Articulate) usa Arial Black: un altro font va caricato in entrambi i motori.
- Per il passaggio ripetuto si usano due segmenti in una ricetta.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `light-sweep-text-cutout`, `light-sweep-text-cutout--caldo`, `light-sweep-text-cutout--stretto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/light-sweep-text-cutout/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/light-sweep-text-cutout/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto caldo](../library/techniques/light-sweep-text-cutout/previews/caldo/confronto.json)
- [confronto default](../library/techniques/light-sweep-text-cutout/previews/default/confronto.json)
- [confronto stretto](../library/techniques/light-sweep-text-cutout/previews/stretto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9949 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [caldo](../library/techniques/light-sweep-text-cutout/previews/caldo/foglio.jpg) · [default](../library/techniques/light-sweep-text-cutout/previews/default/foglio.jpg) · [stretto](../library/techniques/light-sweep-text-cutout/previews/stretto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-058
slug: grana-rumore-monocromatico
name: Grana monocromatica (Noise)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 6 video (voce di catalogo «grana-rumore-monocromatico»)"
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
keywords: ["grana","monocromatica","noise","rumore","monocromatico"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Grana monocromatica (Noise)

## Ricerca · grana monocromatica noise rumore monocromatico

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-058`, categoria effetto. Grana vintage monocromatica (Noise con Use Color Noise spento, amount 7-15) sopra scena e testo: fonde testo e sfondo e toglie l'aspetto digitale. La grana cambia a ogni fotogramma. Implementata con un filtro SVG feTurbulence in scala di grigi, fuso in overlay.

## 2. Obiettivo visivo
Noise monocromatico (Use Color Noise spento, amount 7-15, o solid in Dissolve a bassa opacità) aggiunge grana vintage e fonde testo e sfondo.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena con la grana già presente (monocromatica, seme 1).
- Fine: Stessa grana con seme diverso: la grana cambia a ogni fotogramma.

## 5. Riferimenti e provenienza
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=549s (9:09–9:32)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=171s (2:51–2:51)
- Turn Your IG into Magnetic Animation in 2025 (bart-vfx) — https://www.youtube.com/watch?v=_ouYvlbiyOs&t=312s (5:12–5:33)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=141s (2:21–2:42)
- Stop Making Flat Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=nLrhFft-lS8&t=283s (4:43–5:04)
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=305s (5:05–5:49)

In After Effects (dalla fonte):
- Adjustment layer 'noise' con Noise: Amount 8, Use Color Noise disattivato
- Adjustment layer rinominato 'noise' con effetto Noise
- Valore portato a 7
- Use Color Noise disattivato
- Nuovo livello di regolazione chiamato noise con effetto Noise
- Amount impostato al 10%
- Applica Noise
- Amount 70%
- Applicare Noise al testo.
- Impostare Amount a circa 10.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxGrana` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `granaLivello` (shape, dentro `frame`)

## 7. Principio di animazione
Noise monocromatico (Use Color Noise spento, amount 7-15, o solid in Dissolve a bassa opacità) aggiunge grana vintage e fonde testo e sfondo.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29); movimento a scatti con `posterizeFps`.

## 9. Keyframe e trasformazioni
- `granaLivello.opacity`: t=`0` → `rumore`; t=`1` → `rumore`
- `fxGrana.baseFrequency`: t=`0` → `grana`; t=`1` → `grana`
- `fxGrana.seed`: t=`0` → `1`; t=`1` → `durationInFrames`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRANA" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `rumore` | number | 8 | Noise Amount (%) |
| `grana` | number | 0.8 | Finezza della grana (frequenza) |
| `fusione` | enum | "overlay" | Fusione della grana |
| `posterizeFps` | number | 0 | Posterize Time (fps; 0 = la grana cambia a ogni fotogramma) |
| `coloreChiaro` | color | "#8a7a63" | Scena (alto) |
| `coloreScuro` | color | "#3b3027" | Scena (basso) |
| `color` | color | "#f1e2bf" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#000000" | Sfondo |

## 13. Limitazioni tecniche
- Valori di Bart: Noise Amount 7-10 (8 di default), Use Color Noise spento; 70 e 15 compaiono come casi estremi. L'opacità della grana è Noise x 0,06 (stimata: il Noise di After Effects e feTurbulence non hanno la stessa scala).
- Il seme avanza di circa 1 a fotogramma (grana viva come in After Effects). Con posterizeFps > 0 cambia a scatti.
- La variante del solido bianco/scuro in fusione Dissolve (opacità 18%) non è modellata: si approssima con fusione overlay o soft-light.
- Il filtro grana ha regione limitata al livello che lo usa (a tutto quadro). La grana agisce su tutta la scena, non solo sul testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `grana-rumore-monocromatico`, `grana-rumore-monocromatico--a-scatti`, `grana-rumore-monocromatico--pesante`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/grana-rumore-monocromatico/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/grana-rumore-monocromatico/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto a-scatti](../library/techniques/grana-rumore-monocromatico/previews/a-scatti/confronto.json)
- [confronto default](../library/techniques/grana-rumore-monocromatico/previews/default/confronto.json)
- [confronto pesante](../library/techniques/grana-rumore-monocromatico/previews/pesante/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9909 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Fogli e ritagli a piena risoluzione guardati (23/11): grana visibile e identica nei due motori dopo la correzione del seme (floor su frame frazionari); il dithering del gradiente lascia SSIM 0,990-0,993) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [a-scatti](../library/techniques/grana-rumore-monocromatico/previews/a-scatti/foglio.jpg) · [default](../library/techniques/grana-rumore-monocromatico/previews/default/foglio.jpg) · [pesante](../library/techniques/grana-rumore-monocromatico/previews/pesante/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

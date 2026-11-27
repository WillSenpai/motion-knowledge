---
id: motion-211
slug: posterize-noise-sauce
name: Posterize, grana e glow (sauce)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «posterize-noise-sauce»)"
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
keywords: ["posterize","grana","glow","sauce","noise"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Posterize, grana e glow (sauce)

## Ricerca · posterize grana glow sauce noise

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-211`, categoria effetto. Livello di regolazione «sauce»: Noise monocromatico (14% che scende a 12%) sotto un Posterize a 12 livelli per canale, più un glow sulle zone chiare. La grana nasconde le bande del posterize e l'immagine diventa stilizzata e luminosa. Il glow è una copia sfocata in Screen sopra l'immagine già posterizzata.

## 2. Obiettivo visivo
Adjustment layer con Noise monocromatico (10-14%) e Posterize a 12-14 livelli, più Deep Glow sulle zone chiare: la grana nasconde le bande e l'immagine diventa stilizzata e luminosa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Immagine posterizzata con grana al 14% e nessun glow.
- Fine: Stessa immagine con grana al 12% e glow sulle zone chiare.

## 5. Riferimenti e provenienza
- I made SPOTIFY AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=4Bv00LnTXQ4&t=952s (15:52–16:33)
- I made After Effects AD and showed you how (Full Tutorial) (bart-vfx) — https://www.youtube.com/watch?v=hG32mk5VVp4&t=617s (10:17–11:40)

In After Effects (dalla fonte):
- Adjustment layer rinominato sauce, con Noise: 14% e poi 10%, Use Color Noise disattivato
- Posterize con valore 12
- Deep Glow con radius aumentato e exposure ridotto; threshold regolato in Input
- Livello di regolazione 'sauce' con Posterize a 12, poi 14
- Effetto Noise sopra, valore 14 poi 12, Use Color Noise disattivato
- Deep Glow sul logo con intensita 0.5 e raggio ridotto; raggio impostato a 2000 in un passaggio
- Bit depth portata da 8 a 32 bit per evitare il color banding

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxPoster` (filter, dentro `frame`)
- `fxGrana` (filter, dentro `frame`)
- `stack` (group, dentro `frame`)
- `scena` (group, dentro `stack`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `granaLivello` (shape, dentro `scena`)
- `glow` (text, dentro `stack`)

## 7. Principio di animazione
Adjustment layer con Noise monocromatico (10-14%) e Posterize a 12-14 livelli, più Deep Glow sulle zone chiare: la grana nasconde le bande e l'immagine diventa stilizzata e luminosa.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `granaLivello.opacity`: t=`0` → `rumoreIniziale`; t=`1` → `rumoreFinale` (`easing`)
- `fxGrana.baseFrequency`: t=`0` → `0.8`; t=`1` → `0.8`
- `fxGrana.seed`: t=`0` → `1`; t=`1` → `durationInFrames`
- `glow.opacity`: t=`0` → `0`; t=`1` → `intensitaGlow` (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SAUCE" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `livelli` | integer | 12 | Posterize: livelli per canale (12-14 nel tutorial) |
| `rumoreIniziale` | number | 14 | Noise iniziale (%) |
| `rumoreFinale` | number | 12 | Noise finale (%) |
| `intensitaGlow` | number | 0.5 | Intensità del glow (0-1) |
| `raggioGlow` | number | 40 | Raggio del glow (px) |
| `easing` | easing | "power2.out" | Easing del glow e della grana |
| `coloreAlto` | color | "#7a4bc2" | Scena (alto) |
| `coloreBasso` | color | "#140a26" | Scena (basso) |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Ordine come nel tutorial: grana sotto, Posterize sopra, glow in cima. La grana sta dentro il gruppo posterizzato: i livelli di Posterize agiscono anche su di lei e spezzano le bande.
- Il filtro posterize è statico (livelli per canale, uguale in AE e qui): il passaggio da 12 a 14 del tutorial si ottiene cambiando il parametro «livelli», non animandolo.
- Stimato: l'opacità della grana è Noise × 0,03 (il Noise di After Effects e feTurbulence non hanno la stessa scala); la grana cambia seme a ogni fotogramma (grana viva), monocromatica (Use Color Noise spento).
- Deep Glow (a pagamento) è approssimato da una copia sfocata del testo in Screen: raggio 2000 e exposure ridotto del tutorial diventano un blur di 40 px e un'opacità 0,5 (valore «intensità 0.5 sul logo»). Il threshold in Input non è modellato: il glow nasce da tutto il testo.
- Bit depth a 32 bit: serve ad AE per evitare il color banding, qui non ha equivalente (le pipeline web lavorano a 8 bit per canale).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `posterize-noise-sauce`, `posterize-noise-sauce--livelli-bassi`, `posterize-noise-sauce--senza-glow`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/posterize-noise-sauce/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/posterize-noise-sauce/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/posterize-noise-sauce/previews/default/confronto.json)
- [confronto livelli-bassi](../library/techniques/posterize-noise-sauce/previews/livelli-bassi/confronto.json)
- [confronto senza-glow](../library/techniques/posterize-noise-sauce/previews/senza-glow/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9278 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Fogli e mappa delle differenze guardati (23/11): resa uguale a occhio; SSIM basso (0,93 / 0,78) per le soglie del posterize con grana e per la scena quasi nera, dove differenze minime pesano molto) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/posterize-noise-sauce/previews/default/foglio.jpg) · [livelli-bassi](../library/techniques/posterize-noise-sauce/previews/livelli-bassi/foglio.jpg) · [senza-glow](../library/techniques/posterize-noise-sauce/previews/senza-glow/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

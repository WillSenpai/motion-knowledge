---
id: motion-245
slug: lettere-a-rullo-alternate
name: Lettere che rotolano in verso alternato
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «lettere-a-rullo-alternate»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["lettere","che","rotolano","verso","alternato","rullo","alternate","slot machine","scorrono","colonna","rolling text","offset","a"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere che rotolano in verso alternato

## Ricerca · lettere che rotolano verso alternato rullo alternate slot machine scorrono colonna rolling text offset a

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-245`, categoria testo. Ogni lettera scorre in una propria finestra come un rullo (effetto Offset di After Effects): le dispari arrivano dall'alto, le pari dal basso e si fermano insieme con una forte frenata, mentre un sipario si apre dal centro, la scena si stringe da 125% a 100% e tre bagliori avvolgono il testo.

## 2. Obiettivo visivo
Ogni lettera (isolata da una maschera) scorre come un rullo con l'effetto Offset: le dispari arrivano dall'alto (-2000), le pari dal basso (+2200) e tutte si fermano insieme a 4 s con forte frenata; apertura con barre CC Jaws in 5 frame, zoom 125 → 100%, tre Glow (default, 500, 1000 a 0,2).

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sipario chiuso sulla linea centrale, rulli all'inizio della corsa, scala 125%.
- Fine: Parola composta e ferma, scala 100%.

## 5. Riferimenti e provenienza
- Rolling Text Animation Tutorial in After Effects | Scrolling Text | No Plugins (smertimba-testi) — https://www.youtube.com/watch?v=g0bK8ug-7PM&t=0s (0:00–7:15)

In After Effects (dalla fonte):
- Precomp testo, Crop Comp to Region of Interest
- Duplicato per ogni lettera, maschera rettangolare per lettera
- Effect Offset: Shift Center To, keyframe finale a 4 s
- Inizio: Y -2000 lettere 1,3,5,7; +2200 lettere 2,4,6
- F9, maniglie a sinistra
- Adjustment: CC Jaws height 0, completion 100 → 0 in 5 f
- CC Force Motion Blur 16 samples sopra CC Jaws
- Precomp scala 125 → 100 (0-4 s)
- Glow + Glow 500 + Glow 1000 intensità 0.2

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxMoto` (filter, dentro `frame`)
- `zoom` (group, dentro `frame`)
- `jaws` (group, dentro `zoom`)
- `glow` (group, dentro `jaws`)
- `riga` (group, dentro `glow`)
- `maschera1` (mask, dentro `riga`)
- `ingombro1` (text, dentro `maschera1`)
- `rullo1` (repeater, dentro `maschera1`)
- `maschera2` (mask, dentro `riga`)
- `ingombro2` (text, dentro `maschera2`)
- `rullo2` (repeater, dentro `maschera2`)
- `maschera3` (mask, dentro `riga`)
- `ingombro3` (text, dentro `maschera3`)
- `rullo3` (repeater, dentro `maschera3`)
- `maschera4` (mask, dentro `riga`)
- `ingombro4` (text, dentro `maschera4`)
- `rullo4` (repeater, dentro `maschera4`)
- `maschera5` (mask, dentro `riga`)
- `ingombro5` (text, dentro `maschera5`)
- `rullo5` (repeater, dentro `maschera5`)
- `maschera6` (mask, dentro `riga`)
- `ingombro6` (text, dentro `maschera6`)
- `rullo6` (repeater, dentro `maschera6`)
- `maschera7` (mask, dentro `riga`)
- `ingombro7` (text, dentro `maschera7`)
- `rullo7` (repeater, dentro `maschera7`)

## 7. Principio di animazione
Ogni lettera (isolata da una maschera) scorre come un rullo con l'effetto Offset: le dispari arrivano dall'alto (-2000), le pari dal basso (+2200) e tutte si fermano insieme a 4 s con forte frenata; apertura con barre CC Jaws in 5 frame, zoom 125 → 100%, tre Glow (default, 500, 1000 a 0,2).

## 8. Scomposizione temporale
Default: 120 fotogrammi a 30 fps (0-119).

## 9. Keyframe e trasformazioni
- `jaws.clip`: t=`0` → [`50`, `0`, `50`, `0`]; t=`0.042` → [`0`, `0`, `0`, `0`] (`power2.inOut`)
- `zoom.scale`: t=`0` → `scalaIniziale`; t=`1` → `1` (`power2.inOut`)
- `fxMoto.stdDeviation`: t=`0` → [`0`, `scia`]; t=`0.6` → [`0`, `0`] (`power2.out`)
- `rullo1.translate`: t=`0` → [`0`, `offsetDispari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo2.translate`: t=`0` → [`0`, `offsetPari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo3.translate`: t=`0` → [`0`, `offsetDispari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo4.translate`: t=`0` → [`0`, `offsetPari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo5.translate`: t=`0` → [`0`, `offsetDispari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo6.translate`: t=`0` → [`0`, `offsetPari`]; t=`1` → [`0`, `0`] (`easing`)
- `rullo7.translate`: t=`0` → [`0`, `offsetDispari`]; t=`1` → [`0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `lettera1` | string | "R" | Lettera 1 |
| `lettera2` | string | "O" | Lettera 2 |
| `lettera3` | string | "L" | Lettera 3 |
| `lettera4` | string | "L" | Lettera 4 |
| `lettera5` | string | "I" | Lettera 5 |
| `lettera6` | string | "N" | Lettera 6 |
| `lettera7` | string | "G" | Lettera 7 |
| `durationInFrames` | integer | 120 | Durata (fotogrammi) |
| `passo` | number | 165 | Altezza della finestra e passo del rullo (px) |
| `copie` | integer | 16 | Copie per rullo |
| `offsetDispari` | number | 2000 | Corsa delle lettere dispari, dall'alto (px) |
| `offsetPari` | number | 2200 | Corsa delle lettere pari, dal basso (px) |
| `easing` | easing | "power4.out" | Frenata del rullo |
| `scalaIniziale` | number | 1.25 | Scala iniziale |
| `scia` | number | 18 | Scia verticale iniziale (px) |
| `glow1` | number | 8 | Bagliore stretto (px) |
| `glow2` | number | 30 | Bagliore medio (px) |
| `glow3` | number | 70 | Bagliore ampio (px) |
| `coloreGlow` | color | "#ffb27a66" | Colore dei bagliori (con alpha) |
| `color` | color | "#f4efe6" | Colore delle lettere |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Numero di lettere fisso a 7 (un parametro per lettera): un text-split non può alternare il verso della corsa.
- Il wrap di Offset è reso con copie ripetute: servono copie ≥ max(offsetDispari, offsetPari) / passo + 2; passo ≈ 1.1 × dimensione.
- Raggi dei Glow (default, 500, 1000 in AE) ridotti a 8, 30 e 70 px come stima; l'intensità è data dall'alpha del colore.
- CC Force Motion Blur approssimato con sfocatura direzionale verticale che si annulla al 60% della durata; CC Jaws con height 0 reso con un ritaglio rettangolare nei primi 5 fotogrammi (su 120).
- Per parole più corte mettere uno spazio nelle lettere non usate: un valore vuoto ripristina la lettera di default.
- Stime: passo, dimensione, copie, scia, easing.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lettere-a-rullo-alternate`, `lettere-a-rullo-alternate--frenata-expo`, `lettere-a-rullo-alternate--parola-neon`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lettere-a-rullo-alternate/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lettere-a-rullo-alternate/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lettere-a-rullo-alternate/previews/default/confronto.json)
- [confronto frenata-expo](../library/techniques/lettere-a-rullo-alternate/previews/frenata-expo/confronto.json)
- [confronto parola-neon](../library/techniques/lettere-a-rullo-alternate/previews/parola-neon/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9960 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio guardato; lettere che scorrono in colonna in verso alternato e si fermano su ROLLING, con bagliore) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lettere-a-rullo-alternate/previews/default/foglio.jpg) · [frenata-expo](../library/techniques/lettere-a-rullo-alternate/previews/frenata-expo/foglio.jpg) · [parola-neon](../library/techniques/lettere-a-rullo-alternate/previews/parola-neon/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

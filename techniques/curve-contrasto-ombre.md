---
id: motion-073
slug: curve-contrasto-ombre
name: Curve: contrasto e ombre abbassate
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «curve-contrasto-ombre»)"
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
keywords: ["curve","contrasto","ombre","abbassate"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Curve: contrasto e ombre abbassate

## Ricerca · curve contrasto ombre abbassate

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-073`, categoria effetto. Un livello di regolazione Curves con ombre abbassate (o curva a S leggera) aumenta contrasto e atmosfera cupa; l'opacità del livello entra da 0 con Easy Ease e una grana monocromatica (Noise Amount 12) dà la resa pellicola. Resa con una copia della scena con contrast() e brightness() sopra l'originale, che entra in dissolvenza, più un livello di grana.

## 2. Obiettivo visivo
Curves con ombre abbassate o curva a S leggera aumentano contrasto e atmosfera cupa; l'opacità del layer può entrare con keyframe da 0 e una grana si aggiunge per la resa pellicola.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena originale con la sola grana (la curva è a opacità 0).
- Fine: Scena con ombre abbassate e contrasto alzato, con grana.

## 5. Riferimenti e provenienza
- Animation That Works for You Forever | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=5nX_ru8QBqA&t=634s (10:34–10:55)
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=995s (16:35–17:20)
- Master That Editing Style in 10 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=aa2G0AK_NEI&t=438s (7:18–7:40)
- How to actually make Banger Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=gyo7An-3XrM&t=141s (2:21–2:42)
- Revealing My Secrets to 3D Intro Animation (bart-vfx) — https://www.youtube.com/watch?v=ro5HD25Lwdw&t=408s (6:48–7:10)

In After Effects (dalla fonte):
- Adjustment layer 'curves' con Curves: ombre abbassate
- Keyframe di opacity con T, all'inizio 0; Keyframe Assistant > Easy Ease
- Adjustment layer curves con una S-curve
- Adjustment layer noise, Amount 12
- Deselezionare Use Color Noise per avere un rumore monocromatico
- Applica Curves
- Trascina in basso la curva delle ombre
- Trascina in basso le ombre
- Curves sul logo: alzate le ombre; presets provati ma scartati

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxGrana` (filter, dentro `frame`)
- `scena` (group, dentro `frame`)
- `scenaSfondo` (shape, dentro `scena`)
- `scenaSole` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `curve` (group, dentro `frame`)
- `curveSfondo` (shape, dentro `curve`)
- `curveSole` (shape, dentro `curve`)
- `curveTesto` (text, dentro `curve`)
- `granaLivello` (shape, dentro `frame`)

## 7. Principio di animazione
Curves con ombre abbassate o curva a S leggera aumentano contrasto e atmosfera cupa; l'opacità del layer può entrare con keyframe da 0 e una grana si aggiunge per la resa pellicola.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `curve.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `granaLivello.opacity`: t=`0` → `rumore`; t=`1` → `rumore`
- `fxGrana.baseFrequency`: t=`0` → `grana`; t=`1` → `grana`
- `fxGrana.seed`: t=`0` → `1`; t=`1` → `durationInFrames`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "MOOD" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `color` | color | "#f1e2bf" | Colore del testo |
| `background` | color | "#000000" | Sfondo |
| `contrasto` | number | 1.25 | Contrasto (curva a S / ombre abbassate) |
| `luminosita` | number | 0.9 | Luminosità (sotto 1 = ombre abbassate) |
| `intensita` | number | 1 | Opacità finale del livello Curves (0-1) |
| `rumore` | number | 12 | Noise Amount (Bart: 12; 0 = nessuna grana) |
| `grana` | number | 0.8 | Finezza della grana (frequenza) |
| `fusione` | enum | "overlay" | Fusione della grana |
| `easing` | easing | "power2.inOut" | Easing dell'opacità (Easy Ease) |
| `coloreChiaro` | color | "#8a7a63" | Scena (alto) |
| `coloreScuro` | color | "#3b3027" | Scena (basso) |
| `coloreSole` | color | "#d9b36c" | Colore del disco chiaro |

## 13. Limitazioni tecniche
- Curves non è modellato punto per punto: la curva a S / ombre abbassate è approssimata da contrast() e brightness() CSS sulla copia della scena. Valori stimati: contrasto 1,25 e luminosità 0,9 (Bart non dà numeri, solo «trascina in basso le ombre»).
- Il livello Curves è una copia opaca della scena sovrapposta, che entra in dissolvenza (opacità 0 → 1 con Easy Ease). Per un contenuto diverso vanno duplicati gli elementi nel gruppo «curve».
- Valori di Bart: opacità iniziale 0, Noise Amount 12 con Use Color Noise spento (grana monocromatica). L'opacità della grana è Noise × 0,06 (stimata, vedi grana-rumore-monocromatico); il seme avanza di 1 a fotogramma.
- Non modellate: le curve del logo con ombre alzate e i preset provati e scartati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `curve-contrasto-ombre`, `curve-contrasto-ombre--ombre-profonde`, `curve-contrasto-ombre--s-leggera`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/curve-contrasto-ombre/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/curve-contrasto-ombre/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/curve-contrasto-ombre/previews/default/confronto.json)
- [confronto ombre-profonde](../library/techniques/curve-contrasto-ombre/previews/ombre-profonde/confronto.json)
- [confronto s-leggera](../library/techniques/curve-contrasto-ombre/previews/s-leggera/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.5911 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio guardato (22/11): resa uguale a occhio; al fotogramma 4 SSIM 0,59 (PSNR 31 dB) per la grana casuale che i due motori generano diversamente) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/curve-contrasto-ombre/previews/default/foglio.jpg) · [ombre-profonde](../library/techniques/curve-contrasto-ombre/previews/ombre-profonde/foglio.jpg) · [s-leggera](../library/techniques/curve-contrasto-ombre/previews/s-leggera/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

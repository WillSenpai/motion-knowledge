---
id: motion-089
slug: text-drop-shadow-glow
name: Testo con ombra e alone
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «text-drop-shadow-glow»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo","con","ombra","alone","text","drop","shadow","glow"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo con ombra e alone

## Ricerca · testo con ombra alone text drop shadow glow

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-089`, categoria testo. Due righe di testo che si staccano dallo sfondo: Drop Shadow esterna intensa (Distance 0, Softness 150, opacità 100%; rossa sulla parola evidenziata), una copia tenue al 20% con alone (Deep Glow) e un Fast Box Blur leggero (0,8). L'ingresso anticipa l'opacità: ciascuna riga passa da trasparente e sfocata a nitida mentre l'ombra cresce; la seconda riga è sfalsata.

## 2. Obiettivo visivo
Ombra esterna intensa (anche rossa) più una copia tenue, blur leggero e Deep Glow separano il testo dallo sfondo; l'opacità animata ne anticipa l'ingresso.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Righe invisibili, sfocate, senza ombra.
- Fine: Due righe nitide (sfocatura 0,8) con ombra morbida attorno e alone tenue; la seconda in rosso con ombra rossa.

## 5. Riferimenti e provenienza
- 3 Editing Tricks to Stand Out on Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=-U2IxcHq16w&t=20s (0:20–2:12)
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3dCImrHBHD0&t=1520s (25:20–26:05)
- Use that Viral Editing Trick for Instagram Reels (bart-vfx) — https://www.youtube.com/watch?v=cxLqNIKZnMU&t=41s (0:41–1:49)
- Steal that 3D Animation to get views on Instagram (bart-vfx) — https://www.youtube.com/watch?v=h9iER4TgUDg&t=942s (15:42–16:23)

In After Effects (dalla fonte):
- Type tool: scrivere '3', poi Ctrl+D e scrivere 'editing' e 'mistakes'
- Scalare con il tasto S, non avvicinarsi al bordo dello schermo
- Colore della parola 'mistakes': rosso
- Effetto Drop Shadow: opacita alta, Distance 0, Softness 150; copiare l'effetto su 'mistakes'
- Opacita: tasto T, cronometro, tornare indietro e impostare 0; sfalsare i livelli
- Exposure: cronometro, keyframe e abbassare il valore; poi Gaussian Blur con keyframe da aumentare
- Drop Shadow con colore rosso, opacità 100%, distanza aumentata
- Fast Box Blur con valore 0.8
- Deep Glow con exposure 0.25 e raggio aumentato
- Disattivare gli effetti durante l'animazione per ridurre gli scatti

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `riga1` (shape, dentro `scena`)
- `copia1` (text, dentro `riga1`)
- `testo1` (text, dentro `riga1`)
- `riga2` (shape, dentro `scena`)
- `copia2` (text, dentro `riga2`)
- `testo2` (text, dentro `riga2`)

## 7. Principio di animazione
Ombra esterna intensa (anche rossa) più una copia tenue, blur leggero e Deep Glow separano il testo dallo sfondo; l'opacità animata ne anticipa l'ingresso.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `testo1.opacity`: t=`0` → `0`; t=`fineRiga1` → `1` (`easing`)
- `testo1.blur`: t=`0` → `sfocaturaIngresso`; t=`fineRiga1` → `fastBoxBlur` (`easing`)
- `testo1.shadow`: t=`0` → [`0`, `0`, `morbidezza`, `0`]; t=`fineRiga1` → [`0`, `distanza`, `morbidezza`, `opacitaOmbra`] (`easing`)
- `copia1.opacity`: t=`0` → `0`; t=`fineRiga1` → `opacitaCopia` (`easing`)
- `copia1.shadow`: t=`0` → [`0`, `0`, `8`, `0`]; t=`fineRiga1` → [`0`, `0`, `raggioGlow`, `intensitaGlow`] (`easing`)
- `testo2.opacity`: t=`0` → `0`; t=`inizioRiga2` → `0`; t=`1` → `1` (`easing`)
- `testo2.blur`: t=`0` → `sfocaturaIngresso`; t=`inizioRiga2` → `sfocaturaIngresso`; t=`1` → `fastBoxBlur` (`easing`)
- `testo2.shadow`: t=`0` → [`0`, `0`, `morbidezza`, `0`]; t=`inizioRiga2` → [`0`, `0`, `morbidezza`, `0`]; t=`1` → [`0`, `distanza2`, `morbidezza`, `opacitaOmbra`] (`easing`)
- `copia2.opacity`: t=`0` → `0`; t=`inizioRiga2` → `0`; t=`1` → `opacitaCopia` (`easing`)
- `copia2.shadow`: t=`0` → [`0`, `0`, `8`, `0`]; t=`inizioRiga2` → [`0`, `0`, `8`, `0`]; t=`1` → [`0`, `0`, `raggioGlow`, `intensitaGlow`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testo1` | string | "editing" | Prima riga |
| `testo2` | string | "mistakes" | Seconda riga (parola evidenziata) |
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `color` | color | "#ffffff" | Colore della prima riga |
| `colore2` | color | "#e5202a" | Colore della parola evidenziata (rosso) |
| `coloreOmbra1` | color | "#000000" | Colore dell'ombra della prima riga |
| `coloreOmbra2` | color | "#e5202a" | Colore dell'ombra della seconda riga (rosso) |
| `morbidezza` | number | 150 | Morbidezza dell'ombra (Softness, px) |
| `distanza` | number | 0 | Distanza ombra prima riga (px; Distance 0) |
| `distanza2` | number | 14 | Distanza ombra seconda riga (px; «aumentata») |
| `opacitaOmbra` | number | 1 | Opacità dell'ombra (0-1; 100%) |
| `opacitaCopia` | number | 0.2 | Opacità della copia tenue (0-1; 20%) |
| `raggioGlow` | number | 45 | Raggio del bagliore (px; Deep Glow) |
| `intensitaGlow` | number | 0.8 | Intensità del bagliore (0-1) |
| `coloreGlow` | color | "#ffffff" | Colore del bagliore |
| `sfocaturaIngresso` | number | 24 | Sfocatura iniziale (px; Gaussian Blur) |
| `fastBoxBlur` | number | 0.8 | Sfocatura finale leggera (px; Fast Box Blur 0.8) |
| `fineRiga1` | number | 0.55 | Fine ingresso prima riga (t 0-1) |
| `inizioRiga2` | number | 0.25 | Inizio ingresso seconda riga (t 0-1) |
| `easing` | easing | "expo.out" | Easing dell'ingresso |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `background` | color | "#6b7a99" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: Distance 0, Softness 150, opacità ombra 100 e 20, Fast Box Blur 0,8, Deep Glow exposure 0,25 (intensità 0,8 e 0,7 sul secondo testo). Distanza dell'ombra rossa 14 px, sfocatura iniziale 24 px e raggio del bagliore 45 px sono stime.
- La copia tenue è un secondo testo identico sovrapposto (griglia a una cella) con opacità 0,2 e drop-shadow chiaro: approssima Deep Glow, che è un plugin a pagamento. Il bagliore non ha Exposure: solo raggio e intensità.
- Il drop-shadow CSS ha una sola ombra per elemento: l'ombra «intensa» è sul testo, il bagliore sulla copia.
- Il valore 3 della cornice bianca (scala 105), il font Gabriola dell'ultima riga e l'Exposure animata non sono modellati.
- Sfondo medio (#6b7a99) di proposito: un'ombra nera su fondo scuro non si vedrebbe.
- Sulla seconda riga la distanza dell'ombra è «aumentata» (non quantificata nel parlato).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-drop-shadow-glow`, `text-drop-shadow-glow--ingresso-lento`, `text-drop-shadow-glow--ombra-nera-forte`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-drop-shadow-glow/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-drop-shadow-glow/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/text-drop-shadow-glow/previews/default/confronto.json)
- [confronto ingresso-lento](../library/techniques/text-drop-shadow-glow/previews/ingresso-lento/confronto.json)
- [confronto ombra-nera-forte](../library/techniques/text-drop-shadow-glow/previews/ombra-nera-forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9966 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/text-drop-shadow-glow/previews/default/foglio.jpg) · [ingresso-lento](../library/techniques/text-drop-shadow-glow/previews/ingresso-lento/foglio.jpg) · [ombra-nera-forte](../library/techniques/text-drop-shadow-glow/previews/ombra-nera-forte/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-184
slug: per-letter-color-cycle
name: Colore diverso per lettera
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «per-letter-color-cycle»)"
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
keywords: ["colore","diverso","per","lettera","letter","color","cycle"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Colore diverso per lettera

## Ricerca · colore diverso per lettera letter color cycle

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-184`, categoria testo. Ogni lettera di una parola minuscola riceve un colore diverso della palette in sequenza (rosso, giallo, blu, verde, rosso) per un effetto ritmico. Le lettere entrano a cascata; con `ciclo` la palette scorre di una lettera alla volta e si richiude sui colori di partenza.

## 2. Obiettivo visivo
Ogni lettera di una parola riceve un colore diverso della palette, in sequenza, per un effetto ritmico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere invisibili, leggermente abbassate.
- Fine: Parola intera, ogni lettera del suo colore (con `ciclo` i colori sono tornati a quelli di partenza).

## 5. Riferimenti e provenienza
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=300s (5:00–5:22)

In After Effects (dalla fonte):
- Scrivi il testo in minuscolo
- Colora le lettere in sequenza

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riga` (group, dentro `frame`)
- `l1` (text, dentro `riga`)
- `l2` (text, dentro `riga`)
- `l3` (text, dentro `riga`)
- `l4` (text, dentro `riga`)
- `l5` (text, dentro `riga`)

## 7. Principio di animazione
Ogni lettera di una parola riceve un colore diverso della palette, in sequenza, per un effetto ritmico.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `l1.opacity`: t=`0` → `0`; t=`0.6` → `1` (`easing`)
- `l1.translate`: t=`0` → [`0`, `40`]; t=`0.6` → [`0`, `0`] (`easing`)
- `l1.color`: t=`0` → `colore1`; t=`0.2` → `colore2` (`power2.inOut`); t=`0.4` → `colore3` (`power2.inOut`); t=`0.6` → `colore4` (`power2.inOut`); t=`0.8` → `colore5` (`power2.inOut`); t=`1` → `colore1` (`power2.inOut`)
- `l2.opacity`: t=`0` → `0`; t=`0.1` → `0`; t=`0.7` → `1` (`easing`)
- `l2.translate`: t=`0` → [`0`, `40`]; t=`0.1` → [`0`, `40`]; t=`0.7` → [`0`, `0`] (`easing`)
- `l2.color`: t=`0` → `colore2`; t=`0.2` → `colore3` (`power2.inOut`); t=`0.4` → `colore4` (`power2.inOut`); t=`0.6` → `colore5` (`power2.inOut`); t=`0.8` → `colore1` (`power2.inOut`); t=`1` → `colore2` (`power2.inOut`)
- `l3.opacity`: t=`0` → `0`; t=`0.2` → `0`; t=`0.8` → `1` (`easing`)
- `l3.translate`: t=`0` → [`0`, `40`]; t=`0.2` → [`0`, `40`]; t=`0.8` → [`0`, `0`] (`easing`)
- `l3.color`: t=`0` → `colore3`; t=`0.2` → `colore4` (`power2.inOut`); t=`0.4` → `colore5` (`power2.inOut`); t=`0.6` → `colore1` (`power2.inOut`); t=`0.8` → `colore2` (`power2.inOut`); t=`1` → `colore3` (`power2.inOut`)
- `l4.opacity`: t=`0` → `0`; t=`0.3` → `0`; t=`0.9` → `1` (`easing`)
- `l4.translate`: t=`0` → [`0`, `40`]; t=`0.3` → [`0`, `40`]; t=`0.9` → [`0`, `0`] (`easing`)
- `l4.color`: t=`0` → `colore4`; t=`0.2` → `colore5` (`power2.inOut`); t=`0.4` → `colore1` (`power2.inOut`); t=`0.6` → `colore2` (`power2.inOut`); t=`0.8` → `colore3` (`power2.inOut`); t=`1` → `colore4` (`power2.inOut`)
- `l5.opacity`: t=`0` → `0`; t=`0.4` → `0`; t=`1` → `1` (`easing`)
- `l5.translate`: t=`0` → [`0`, `40`]; t=`0.4` → [`0`, `40`]; t=`1` → [`0`, `0`] (`easing`)
- `l5.color`: t=`0` → `colore5`; t=`0.2` → `colore1` (`power2.inOut`); t=`0.4` → `colore2` (`power2.inOut`); t=`0.6` → `colore3` (`power2.inOut`); t=`0.8` → `colore4` (`power2.inOut`); t=`1` → `colore5` (`power2.inOut`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `lettera1` | string | "r" | Lettera 1 |
| `lettera2` | string | "i" | Lettera 2 |
| `lettera3` | string | "t" | Lettera 3 |
| `lettera4` | string | "m" | Lettera 4 |
| `lettera5` | string | "o" | Lettera 5 |
| `colore1` | color | "#e63946" | Colore lettera 1 (rosso) |
| `colore2` | color | "#ffd23f" | Colore lettera 2 (giallo) |
| `colore3` | color | "#2f6fed" | Colore lettera 3 (blu) |
| `colore4` | color | "#2ec27e" | Colore lettera 4 (verde) |
| `colore5` | color | "#e63946" | Colore lettera 5 (rosso) |
| `ciclo` | boolean | false | Fai scorrere la palette sulle lettere (si richiude sul punto di partenza) |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power3.out" | Easing dell'entrata |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 240 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Una lettera e un colore per parametro (5 lettere, colore1…colore5): il motore non assegna colori per indice di carattere.
- La sequenza dei colori è nel lotto (rosso, giallo, blu, verde, rosso); le tonalità esatte, la parola («ritmo»), la cascata di entrata e il ciclo della palette sono stime o aggiunte.
- Il ciclo (`ciclo` = true) è un'aggiunta: a ogni segmento di 6 la lettera prende il colore della vicina; la palette fa un giro completo e finisce sul colore di partenza.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `per-letter-color-cycle`, `per-letter-color-cycle--altra-parola`, `per-letter-color-cycle--ciclo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/per-letter-color-cycle/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/per-letter-color-cycle/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto altra-parola](../library/techniques/per-letter-color-cycle/previews/altra-parola/confronto.json)
- [confronto ciclo](../library/techniques/per-letter-color-cycle/previews/ciclo/confronto.json)
- [confronto default](../library/techniques/per-letter-color-cycle/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9986 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [altra-parola](../library/techniques/per-letter-color-cycle/previews/altra-parola/foglio.jpg) · [ciclo](../library/techniques/per-letter-color-cycle/previews/ciclo/foglio.jpg) · [default](../library/techniques/per-letter-color-cycle/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

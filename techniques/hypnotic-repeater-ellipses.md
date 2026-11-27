---
id: motion-203
slug: hypnotic-repeater-ellipses
name: Ellissi concentriche ipnotiche (Repeater)
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: voce di catalogo «hypnotic-repeater-ellipses» (1 video); Repeater con 10 copie"
source_license: tecnica ricostruita da tutorial; nessun materiale del video incluso
status_remotion: validated
status_hyperframes: validated
requires: []
related:
  - freeform-mask-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["repeater","ripetitore","ellissi","cerchi concentrici","spirale","ipnotico","copie","anelli","hypnotic","ellipses"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Ellissi concentriche ipnotiche (Repeater)

## Ricerca · repeater ripetitore ellissi cerchi concentrici spirale ipnotico copie anelli hypnotic ellipses

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-203`, categoria forma. Un'ellisse è replicata con il Repeater di After Effects in N copie concentriche: ogni copia ha scala, rotazione e opacità incrementate di un passo rispetto alla precedente. La scala si apre e la rotazione scorre con curve lente, così gli anelli si dispongono a spirale. Ora esprimibile con l'elemento `repeater` (count) e le tracce con `step`.

## 2. Obiettivo visivo
Il Repeater replica una forma in N copie; ogni copia riceve la trasformazione (scala, rotazione, opacità) incrementata di un passo. Animare la prima copia fa muovere tutte con uno sfasamento fisso, a spirale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Le copie sono tutte invisibili (opacità 0 della prima, scale 0,1).
- Fine: Anelli concentrici a spirale: la copia i ha scala 0,35 + 0,09 i, rotazione 120° + 12° i, opacità 1 − 0,07 i.

## 5. Riferimenti e provenienza
bart-vfx: voce di catalogo «hypnotic-repeater-ellipses» (1 video); Repeater con 10 copie


## 6. Elementi grafici coinvolti
- `frame` (frame)
- `anelli` (repeater, dentro `frame`)

## 7. Principio di animazione
Il Repeater replica una forma in N copie; ogni copia riceve la trasformazione (scala, rotazione, opacità) incrementata di un passo. Animare la prima copia fa muovere tutte con uno sfasamento fisso, a spirale.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `anelli.scale`: t=`0` → `0.1`; t=`1` → `0.35` (`easing`)
- `anelli.rotate`: t=`0` → `0`; t=`1` → `rotazioneTotale` (`easing`)
- `anelli.opacity`: t=`0` → `0`; t=`0.3` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `copie` | integer | 10 | Numero di copie (Repeater Copies) |
| `passoScala` | number | 0.09 | Incremento di scala per copia |
| `passoRotazione` | number | 12 | Incremento di rotazione per copia (gradi) |
| `rotazioneTotale` | number | 120 | Rotazione della prima copia a fine animazione (gradi) |
| `passoOpacita` | number | -0.07 | Incremento di opacità per copia |
| `larghezza` | number | 720 | Larghezza dell'ellisse (px) |
| `altezza` | number | 420 | Altezza dell'ellisse (px) |
| `spessore` | number | 6 | Spessore del contorno (px) |
| `coloreAnello` | color | "#ffb86b" | Colore degli anelli |
| `easing` | easing | "power2.inOut" | Easing (curve lente) |
| `background` | color | "#0d0b1a" | Sfondo |

## 13. Limitazioni tecniche
- Repeater: le copie condividono lo stesso stile; scala, rotazione e opacità della copia i sono quelli della traccia più `step × i` (il Repeater di After Effects applica la trasformazione in modo cumulativo: qui è lineare, equivalente per scala e rotazione piccole).
- Il contorno ha un colore pieno: nel video è un gradiente lineare (stima, non modellato).
- L'opacità minima non scende sotto 0 con molte copie e passo negativo: il browser la limita a 0 (copie finali invisibili).
- Le copie stanno nell'ordine del documento: l'ultima copia sta sopra.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `hypnotic-repeater-ellipses`, `hypnotic-repeater-ellipses--cerchi-opposti`, `hypnotic-repeater-ellipses--molte-copie`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/hypnotic-repeater-ellipses/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/hypnotic-repeater-ellipses/motion-spec.json).

## 16. Relazioni
### RELATED_TO
- [[freeform-mask-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cerchi-opposti](../library/techniques/hypnotic-repeater-ellipses/previews/cerchi-opposti/confronto.json)
- [confronto default](../library/techniques/hypnotic-repeater-ellipses/previews/default/confronto.json)
- [confronto molte-copie](../library/techniques/hypnotic-repeater-ellipses/previews/molte-copie/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9995 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Fogli dei tre casi guardati (23/11): spirale di anelli identica nei due motori (SSIM ≥ 0,9995)) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cerchi-opposti](../library/techniques/hypnotic-repeater-ellipses/previews/cerchi-opposti/foglio.jpg) · [default](../library/techniques/hypnotic-repeater-ellipses/previews/default/foglio.jpg) · [molte-copie](../library/techniques/hypnotic-repeater-ellipses/previews/molte-copie/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-206
slug: bar-chart-repeater
name: Grafico a barre (Repeater)
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «bar-chart-repeater»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["grafico","barre","bar","chart","repeater"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Grafico a barre (Repeater)

## Ricerca · grafico barre bar chart repeater

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-206`, categoria grafico. Una barra arrotondata è duplicata con il Repeater (35 copie a passo costante in X); poi ogni barra sale da dietro la linea di base una alla volta (stagger) fino a un'altezza diversa dalle altre. Le altezze variano con un rumore deterministico per copia (wiggle a bassissima frequenza) sommato a una rampa lineare.

## 2. Obiettivo visivo
Una barra si duplica con Repeater (35 copie) o per copia di rettangoli arrotondati a distanza uniforme, poi ogni barra cresce una alla volta con altezza diversa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna barra visibile: sono tutte sotto la linea di base, coperte dal pavimento.
- Fine: 35 barre a passo 30 px, ciascuna con un'altezza diversa: rampa crescente (−10 px per barra) più una variazione deterministica di ±300 px.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=363s (6:03–6:47)
- Watch Me Edit with New After Effects BETA (much faster) (bart-vfx) — https://www.youtube.com/watch?v=_x-8yElZwkY&t=234s (3:54–7:23)

In After Effects (dalla fonte):
- Pen tool con fill disattivato e stroke attivo, poi stroke width 7
- Aggiungere un Repeater e impostare le copie a 35
- Transform repeater 1: position X a circa 15, per stringere le copie
- Spostare la sorgente in basso
- Rounded rectangle blu, nessuno stroke; prima barra a X 470, poi duplicare e spostare di +30 con P
- Selezionare tutte le barre e incollare con Ctrl+V per raddoppiare; allineare con i tasti freccia
- Keyframe di posizione per tutte le barre, sposta verso l'alto a tratti; centrare con il proporzionale
- F9 e Graph Editor con curva a picco a sinistra; comprimere i keyframe per un movimento piu veloce

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `barre` (repeater, dentro `frame`)
- `pavimento` (shape, dentro `frame`)

## 7. Principio di animazione
Una barra si duplica con Repeater (35 copie) o per copia di rettangoli arrotondati a distanza uniforme, poi ogni barra cresce una alla volta con altezza diversa.

## 8. Scomposizione temporale
Default: 120 fotogrammi a 30 fps (0-119).

## 9. Keyframe e trasformazioni
- `barre.translate` (stagger): t=`0` → [`xIniziale`, `2100`]; t=`1` → [`xIniziale`, `yFinale`] (`easing`)
- `barre.wiggle`: t=`0` → [`0`, `variazione`, `0.05`, `0`]; t=`1` → [`0`, `variazione`, `0.05`, `0`]

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria; in HyperFrames usa il campionatore (hf-seek).

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 120 | Durata (fotogrammi; ogni barra si muove per durata − ritardo × (copie − 1)) |
| `copie` | integer | 35 | Numero di barre (Repeater Copies) |
| `passoX` | number | 30 | Distanza tra le barre (px; Repeater position X) |
| `xIniziale` | number | -510 | X della prima barra dal centro (px; −(copie − 1) × passoX / 2 per centrare) |
| `larghezzaBarra` | number | 22 | Larghezza della barra (px) |
| `raggio` | number | 11 | Raggio degli angoli (px) |
| `altezzaBarra` | number | 1300 | Altezza totale della barra (px; la parte sotto la linea di base è coperta) |
| `yFinale` | number | 600 | Discesa della barra 0 a fine animazione (px: più alto = barra più bassa; altezza visibile = 1190 − yFinale con linea a 1500) |
| `passoY` | number | -10 | Rampa: variazione di discesa per barra (negativo = barre sempre più alte) |
| `variazione` | number | 300 | Variazione casuale dell'altezza (± px, deterministica) |
| `ritardo` | integer | 2 | Ritardo tra una barra e la successiva (fotogrammi) |
| `easing` | easing | "power4.out" | Easing della crescita |
| `colore` | color | "#3b82f6" | Colore delle barre |
| `background` | color | "#0b0f1a" | Sfondo |

## 13. Limitazioni tecniche
- Barre alte 1300 px che salgono da dietro un pavimento nel colore dello sfondo (a y = 1500): l'altezza visibile è 1190 − (yFinale + passoY × i + rumore). Il pavimento sostituisce il «sposta la sorgente in basso» del tutorial.
- Altezze diverse = rampa lineare (`passoY`, equivalente al passo di posizione del Repeater) + wiggle deterministico (seme per copia) a 0,05 Hz: in 120 fotogrammi il rumore cambia di poco, quindi le altezze sono praticamente fisse. Nel tutorial le altezze sono keyframe manuali per barra.
- Il seme del rumore è fisso (3, `seed` della traccia wiggle): per altre altezze si cambia il seme nella spec; il rumore dipende anche dall'indice della barra.
- Il valore iniziale di translate parte da 2100 px (+ rampa): se `passoY` e `variazione` sono molto grandi la barra può affiorare prima dell'inizio.
- `xIniziale` non si ricalcola da solo se si cambiano `copie` o `passoX`: in AE la prima barra sta a X 470 (stima di default qui: −510, centrata su 1080 px). Stroke 7 del Repeater a linee non modellato (qui barre arrotondate piene).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bar-chart-repeater`, `bar-chart-repeater--rampa-decrescente`, `bar-chart-repeater--venti-barre-verdi`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs) (campionatore), progetto in `library/techniques/bar-chart-repeater/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bar-chart-repeater/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/bar-chart-repeater/previews/default/confronto.json)
- [confronto rampa-decrescente](../library/techniques/bar-chart-repeater/previews/rampa-decrescente/confronto.json)
- [confronto venti-barre-verdi](../library/techniques/bar-chart-repeater/previews/venti-barre-verdi/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/bar-chart-repeater/previews/default/foglio.jpg) · [rampa-decrescente](../library/techniques/bar-chart-repeater/previews/rampa-decrescente/foglio.jpg) · [venti-barre-verdi](../library/techniques/bar-chart-repeater/previews/venti-barre-verdi/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

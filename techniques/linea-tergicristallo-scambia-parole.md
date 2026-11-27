---
id: motion-243
slug: linea-tergicristallo-scambia-parole
name: Linea che rivela una parola e la scambia con un'altra
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «linea-tergicristallo-scambia-parole»)"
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
keywords: ["linea","che","rivela","una","parola","scambia","con","altra","tergicristallo","parole","scambia parola","sostituisce","wipe","line reveal","prima dopo"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Linea che rivela una parola e la scambia con un'altra

## Ricerca · linea che rivela una parola scambia con altra tergicristallo parole scambia parola sostituisce wipe line reveal prima dopo

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-243`, categoria testo. Una linea verticale cresce dal centro, attraversa il riquadro da sinistra a destra rivelando dietro di sé la prima parola, torna indietro nascondendola e rivelando la seconda, poi si richiude. La maschera è agganciata alla posizione della linea.

## 2. Obiettivo visivo
Una linea verticale bianca (20 px) cresce dal centro in 15 frame, poi attraversa la parola in 1 s trascinando una maschera collegata: dietro di lei compare la prima parola; tornando indietro nasconde la prima e rivela la seconda (maschera invertita), poi si richiude. Speed graph simmetrico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Quadro senza parole; la linea nasce al bordo sinistro della corsa.
- Fine: Seconda parola intera, linea richiusa.

## 5. Riferimenti e provenienza
- Line Text Reveal Animation Tutorial in After Effects | Mask Text Reveal (smertimba-testi) — https://www.youtube.com/watch?v=7cMQWBSf3ME&t=0s (0:00–8:05)

In After Effects (dalla fonte):
- Due parole sovrapposte al centro
- Linea pen stroke 20 bianca, più alta del testo
- Rettangolo comp size, anchor sul lato destro, allineato alla linea
- Mask position collegata alla linea via pick whip
- Set Matte parola 1 = mask; parola 2 Set Matte invertito
- Trim Start/End 50/50 → 100/0 in 15 f
- Position linea: attraversa in 1 s e torna in 1 s
- Trim invertiti in uscita (Time Reverse Keyframes)
- F9, maniglie simmetriche

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `riquadro` (group, dentro `frame`)
- `maschera1` (group, dentro `riquadro`)
- `testo1` (text, dentro `maschera1`)
- `maschera2` (group, dentro `riquadro`)
- `testo2` (text, dentro `maschera2`)
- `carrello` (group, dentro `riquadro`)
- `linea` (svg, dentro `carrello`)
- `tratto` (path, dentro `linea`)

## 7. Principio di animazione
Una linea verticale bianca (20 px) cresce dal centro in 15 frame, poi attraversa la parola in 1 s trascinando una maschera collegata: dietro di lei compare la prima parola; tornando indietro nasconde la prima e rivela la seconda (maschera invertita), poi si richiude. Speed graph simmetrico.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `tratto.trim`: t=`0` → [`0.5`, `0.5`]; t=`0.169` → [`0`, `1`] (`power2.inOut`); t=`0.843` → [`0`, `1`]; t=`1` → [`0.5`, `0.5`] (`power2.inOut`)
- `carrello.translate`: t=`0` → [`0`, `0`]; t=`0.169` → [`0`, `0`]; t=`0.506` → [`100`, `0`] (`easing`); t=`0.843` → [`0`, `0`] (`easing`)
- `maschera1.clip`: t=`0` → [`0`, `100`, `0`, `0`]; t=`0.169` → [`0`, `100`, `0`, `0`]; t=`0.506` → [`0`, `0`, `0`, `0`] (`easing`); t=`0.843` → [`0`, `100`, `0`, `0`] (`easing`)
- `maschera2.clip`: t=`0` → [`0`, `0`, `0`, `100`]; t=`0.506` → [`0`, `0`, `0`, `100`]; t=`0.843` → [`0`, `0`, `0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `parola1` | string | "BEFORE" | Prima parola |
| `parola2` | string | "AFTER" | Seconda parola |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Curva della traversata (simmetrica) |
| `margine` | number | 80 | Margine laterale della corsa (px) |
| `spessore` | number | 20 | Spessore della linea (px) |
| `altezzaLinea` | number | 320 | Altezza della linea (px) |
| `coloreLinea` | color | "#ffffff" | Colore della linea |
| `coloreSecondo` | color | "#ff7a29" | Colore della seconda parola |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 160 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- Mask position collegata con pick whip = stessa curva e stessi istanti su traslazione della linea (% del riquadro) e clip delle parole (% del riquadro).
- Il Set Matte invertito lascerebbe la seconda parola visibile nella prima traversata: resta ritagliata del tutto fino all'inversione, come descritto («dietro di lei compare la prima parola»).
- Con D = 90: apertura della linea 0-15, andata 15-45, ritorno 45-75, chiusura 75-89. Altezza della linea, margine e curva stimati.
- Le parole devono essere più strette di 1080 - 2 × margine.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `linea-tergicristallo-scambia-parole`, `linea-tergicristallo-scambia-parole--rapida`, `linea-tergicristallo-scambia-parole--sottile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/linea-tergicristallo-scambia-parole/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/linea-tergicristallo-scambia-parole/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/linea-tergicristallo-scambia-parole/previews/default/confronto.json)
- [confronto rapida](../library/techniques/linea-tergicristallo-scambia-parole/previews/rapida/confronto.json)
- [confronto sottile](../library/techniques/linea-tergicristallo-scambia-parole/previews/sottile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; la linea cresce, rivela BEFORE, torna indietro e lo scambia con AFTER) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/linea-tergicristallo-scambia-parole/previews/default/foglio.jpg) · [rapida](../library/techniques/linea-tergicristallo-scambia-parole/previews/rapida/foglio.jpg) · [sottile](../library/techniques/linea-tergicristallo-scambia-parole/previews/sottile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

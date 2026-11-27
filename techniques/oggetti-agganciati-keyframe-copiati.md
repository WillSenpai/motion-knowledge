---
id: motion-165
slug: oggetti-agganciati-keyframe-copiati
name: Oggetti agganciati alla camera copiando i keyframe
category: flusso-di-lavoro
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «oggetti-agganciati-keyframe-copiati»)"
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
keywords: ["oggetti","agganciati","alla","camera","copiando","keyframe","copiati"]
tags: [motion-design, after-effects-inspired, flusso-di-lavoro]
generated_by: genera-note
updated: 2026-11-27
---
# Oggetti agganciati alla camera copiando i keyframe

## Ricerca · oggetti agganciati alla camera copiando keyframe copiati

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-165`, categoria flusso-di-lavoro. I keyframe di posizione e rotazione del cam control (camera che arretra e si inclina) vengono copiati sul puntatore e sul logo: tutti e tre i livelli si muovono con la stessa curva e restano agganciati alla scena. Il logo parte un fotogramma dopo (keyframe sfalsati) e scivola da sinistra. Equivale a incollare gli stessi keyframe di Position e Rotation su più livelli.

## 2. Obiettivo visivo
I keyframe di posizione e rotazione del cam control si copiano sul null del puntatore e sul logo, così gli oggetti restano agganciati alla scena mentre la camera si muove.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena, puntatore e logo fermi; il logo è fuori a sinistra e invisibile.
- Fine: Scena e puntatore ridotti e ruotati; il logo allineato alla stessa trasformazione.

## 5. Riferimenti e provenienza
- Use that 3D Camera Movement to Draw Attention (bart-vfx) — https://www.youtube.com/watch?v=jik00NtT4zc&t=386s (6:26–7:24)

In After Effects (dalla fonte):
- Pointer control (null) sopra il cursore; pointer parentato, 3D attivo
- Cam control: P e keyframe di posizione all'indietro, poi rotazione
- Keyframe copiati sul primo, leggera rotazione, easy ease, grafico
- Pointer control: P e Shift+R per posizione e rotazione
- Copiare i keyframe del cam control e incollarli sul pointer
- Easy ease e grafico per uniformare i movimenti
- Logo: 3D, scala ridotta, scivolamento da sinistra, keyframe copiati e sfalsati di un frame

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scheda` (shape, dentro `frame`)
- `puntatore` (shape, dentro `frame`)
- `logo` (text, dentro `frame`)

## 7. Principio di animazione
I keyframe di posizione e rotazione del cam control si copiano sul null del puntatore e sul logo, così gli oggetti restano agganciati alla scena mentre la camera si muove.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `scheda.translate`: t=`0` → [`0`, `0`]; t=`1` → [`spostamentoX`, `0`] (`easing`)
- `scheda.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `scheda.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)
- `puntatore.translate`: t=`0` → [`0`, `0`]; t=`1` → [`spostamentoX`, `0`] (`easing`)
- `puntatore.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `puntatore.scale`: t=`0` → `1`; t=`1` → `scalaFinale` (`easing`)
- `logo.translate`: t=`0` → [`ingressoLogo`, `0`]; t=`sfasamentoLogo` → [`ingressoLogo`, `0`]; t=`1` → [`spostamentoX`, `0`] (`easing`)
- `logo.rotate`: t=`0` → `0`; t=`sfasamentoLogo` → `0`; t=`1` → `rotazione` (`easing`)
- `logo.scale`: t=`0` → `1`; t=`sfasamentoLogo` → `1`; t=`1` → `scalaFinale` (`easing`)
- `logo.opacity`: t=`0` → `0`; t=`sfasamentoLogo` → `0`; t=`0.3` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power4.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `background` | color | "#0b0909" | Sfondo |
| `text` | string | "LOGO" | Testo del logo |
| `scalaFinale` | number | 0.82 | Scala finale (camera che arretra) |
| `rotazione` | number | 6 | Rotazione finale (gradi) |
| `spostamentoX` | number | 90 | Spostamento orizzontale (px) |
| `sfasamentoLogo` | number | 0.017 | Ritardo del logo (frazione della durata; 0,017 = 1 fotogramma a 60) |
| `ingressoLogo` | number | 420 | Scivolamento del logo da sinistra (px) |
| `coloreScheda` | color | "#26364a" | Colore della scena |
| `colorePuntatore` | color | "#ffb27a" | Colore del puntatore |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |

## 13. Limitazioni tecniche
- Il 3D di After Effects non è modellato: l'arretramento della camera è una scala e l'inclinazione una rotazione 2D. Il null parent è sostituito dalla copia degli stessi keyframe sui tre livelli, come nel tutorial.
- Valori stimati (non dati nel digest): scala finale 0,82, rotazione 6°, spostamento 90 px, scivolamento del logo 420 px. Dato dal digest: sfasamento del logo di 1 fotogramma (0,017 della durata a 60 fotogrammi: cambiando la durata va riscalato).
- Il puntatore non è un cursore di sistema: è un cerchio con alone.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `oggetti-agganciati-keyframe-copiati`, `oggetti-agganciati-keyframe-copiati--camera-lenta`, `oggetti-agganciati-keyframe-copiati--logo-lontano`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/oggetti-agganciati-keyframe-copiati/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/oggetti-agganciati-keyframe-copiati/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto camera-lenta](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/camera-lenta/confronto.json)
- [confronto default](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/default/confronto.json)
- [confronto logo-lontano](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/logo-lontano/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [camera-lenta](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/camera-lenta/foglio.jpg) · [default](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/default/foglio.jpg) · [logo-lontano](../library/techniques/oggetti-agganciati-keyframe-copiati/previews/logo-lontano/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

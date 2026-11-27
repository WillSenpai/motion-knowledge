---
id: motion-079
slug: background-color-flip
name: Cambio istantaneo del colore di sfondo
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «background-color-flip»)"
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
keywords: ["cambio","istantaneo","del","colore","sfondo","background","color","flip"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Cambio istantaneo del colore di sfondo

## Ricerca · cambio istantaneo del colore sfondo background color flip

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-079`, categoria transizione. Lo sfondo cambia colore in un istante (circa 2 fotogrammi) sul momento giusto, come un solido chiaro che compare sopra uno scuro, un Invert con Blend with Original a 100 o un keyframe sul fill. Il testo cambia colore insieme per restare leggibile.

## 2. Obiettivo visivo
Sfondo o elemento cambia colore in un istante sul momento giusto: opacità di uno sfondo chiaro che parte da 0 sopra uno scuro mentre un cerchio si espande, solido trimmato, Invert con Blend with Original portato a 100, keyframe sul colore di riempimento di una notifica.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Sfondo del primo colore.
- Fine: Sfondo del secondo colore.

## 5. Riferimenti e provenienza
- I Edited 3D GPS Map and showed you how | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=2uqByzETpYU&t=841s (14:01–15:03)
- That Text Bubble Animation will Save You Hours  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=IsViVfqfEkc&t=206s (3:26–3:49)
- How to create 3D Dark Scenes in After Effects (bart-vfx) — https://www.youtube.com/watch?v=Jjp3zvT_sso&t=138s (2:18–2:40)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=563s (9:23–9:44)
- How to actually make UI Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=gD-ypLsKls4&t=847s (14:07–14:51)

In After Effects (dalla fonte):
- Solid dark background (darkpg) sotto tutto, con il cerchio con track matte car BG
- Solid bright background sopra il dark: keyframe di opacità, poi 0% all'espansione del cerchio
- Copiare i keyframe e usare Time Reverse Keyframes per il ritorno
- Keyframe del colore del fill
- Parte dal rosso
- Nuovo solido bianco chiamato white BG sotto il testo
- Trim del solido bianco in corrispondenza della svolta
- Estensione del solido per coprire la fine
- Effetto Invert sul livello di sfondo
- Keyframe di Blend with Original, portato a 100 dopo un movimento in avanti per la transizione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fondo` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Sfondo o elemento cambia colore in un istante sul momento giusto: opacità di uno sfondo chiaro che parte da 0 sopra uno scuro mentre un cerchio si espande, solido trimmato, Invert con Blend with Original portato a 100, keyframe sul colore di riempimento di una notifica.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `fondo.background`: t=`0` → `colore1`; t=`tCambio` → `colore1`; t=`tCambio` → `colore2` (`power3.out`)
- `testo.color`: t=`0` → `coloreTesto1`; t=`tCambio` → `coloreTesto1`; t=`tCambio` → `coloreTesto2` (`power3.out`)

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "FLIP" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `tCambio` | number | 0.5 | Istante del cambio (0-0,85) |
| `colore1` | color | "#d8231f" | Sfondo prima del cambio (rosso) |
| `colore2` | color | "#ffffff" | Sfondo dopo il cambio |
| `coloreTesto1` | color | "#ffffff" | Testo prima del cambio |
| `coloreTesto2` | color | "#0b0909" | Testo dopo il cambio |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `background` | color | "#0b0909" | Colore del quadro |

## 13. Limitazioni tecniche
- Il cambio dura circa 2 fotogrammi a 30 fotogrammi (t finale = tCambio × 1,15): con durate molto lunghe diventa più lento, quindi tenere la durata corta.
- Modella la variante «keyframe di colore»: le varianti Invert, opacità con cerchio e solido trimmato producono lo stesso stato finale.
- Rosso è l'unico colore citato dal lotto; il resto è stimato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `background-color-flip`, `background-color-flip--blu`, `background-color-flip--scuro-su-chiaro`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/background-color-flip/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/background-color-flip/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu](../library/techniques/background-color-flip/previews/blu/confronto.json)
- [confronto default](../library/techniques/background-color-flip/previews/default/confronto.json)
- [confronto scuro-su-chiaro](../library/techniques/background-color-flip/previews/scuro-su-chiaro/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9971 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu](../library/techniques/background-color-flip/previews/blu/foglio.jpg) · [default](../library/techniques/background-color-flip/previews/default/foglio.jpg) · [scuro-su-chiaro](../library/techniques/background-color-flip/previews/scuro-su-chiaro/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

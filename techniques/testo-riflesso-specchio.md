---
id: motion-240
slug: testo-riflesso-specchio
name: Titolo con riflesso a specchio
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «testo-riflesso-specchio»)"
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
keywords: ["titolo","con","riflesso","specchio","testo","mirror","pavimento","capovolto","sfumato","reflection"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Titolo con riflesso a specchio

## Ricerca · titolo con riflesso specchio testo mirror pavimento capovolto sfumato reflection

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-240`, categoria testo. Il titolo sale da una maschera con frenata lunga; sotto la linea di base una copia capovolta (Mirror di After Effects, angolo 90°) lo riflette e si sfuma verso il basso (maschera con feather 150). Il riflesso segue il titolo a specchio.

## 2. Obiettivo visivo
Mirror su adjustment layer (angolo 90°, centro sotto il testo) crea il riflesso capovolto; una maschera con feather 150 lo sfuma verso il basso; il testo sale da una maschera in 2 s con frenata lunga e il riflesso lo segue a specchio.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Titolo e riflesso nascosti sulla linea dello specchio.
- Fine: Titolo a riposo sopra la linea, riflesso capovolto e sfumato sotto.

## 5. Riferimenti e provenienza
- Mirror Text Animation in After Effects | Text Reflection Effect | Cinematic Title (smertimba-testi) — https://www.youtube.com/watch?v=SLUvxnrmAKE&t=0s (0:00–2:35)

In After Effects (dalla fonte):
- Precompose testo
- Adjustment layer: Mirror, Reflection Angle 90, Center Y
- Maschera rettangolare metà superiore + poco riflesso, Feather 150
- Nel precomp: maschera e Position Y dal basso → 0 in 2 s, F9

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `sopra` (group, dentro `frame`)
- `maschera` (mask, dentro `sopra`)
- `titolo` (text, dentro `maschera`)
- `riflesso` (group, dentro `frame`)
- `specchio` (group, dentro `riflesso`)
- `sopraCopia` (group, dentro `specchio`)
- `mascheraCopia` (mask, dentro `sopraCopia`)
- `titoloCopia` (text, dentro `mascheraCopia`)

## 7. Principio di animazione
Mirror su adjustment layer (angolo 90°, centro sotto il testo) crea il riflesso capovolto; una maschera con feather 150 lo sfuma verso il basso; il testo sale da una maschera in 2 s con frenata lunga e il riflesso lo segue a specchio.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `titolo.translate`: t=`0` → [`0`, `105`]; t=`1` → [`0`, `0`] (`easing`)
- `titoloCopia.translate`: t=`0` → [`0`, `105`]; t=`1` → [`0`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "MIRROR" | Testo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Curva di entrata |
| `asse` | number | 960 | Asse dello specchio: base del titolo (px dall'alto) |
| `sfumatura` | number | 150 | Lunghezza della sfumatura del riflesso (px) |
| `opacitaRiflesso` | number | 0.55 | Opacità del riflesso |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 180 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0d12" | Sfondo |

## 13. Limitazioni tecniche
- Mirror non esiste come effetto: il riflesso è una copia del testo in un gruppo con scaleY(-1) statico attorno all'asse (flip 2D, non serve il 3D).
- La maschera con feather 150 è un gradiente lineare CSS (da opaco sull'asse a trasparente dopo `sfumatura` px). Opacità del riflesso 0,55 stimata.
- Interlinea 0,9: la base delle maiuscole cade sull'asse. Gli accenti sulle maiuscole e i discendenti vengono tagliati dalla maschera: usare maiuscole senza accenti.
- Una sola riga: lunghezza × fontSize compatibili con 1080 px.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `testo-riflesso-specchio`, `testo-riflesso-specchio--basso`, `testo-riflesso-specchio--lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/testo-riflesso-specchio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/testo-riflesso-specchio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto basso](../library/techniques/testo-riflesso-specchio/previews/basso/confronto.json)
- [confronto default](../library/techniques/testo-riflesso-specchio/previews/default/confronto.json)
- [confronto lungo](../library/techniques/testo-riflesso-specchio/previews/lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9970 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; il testo sale da una maschera con riflesso capovolto e sfumato sotto) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [basso](../library/techniques/testo-riflesso-specchio/previews/basso/foglio.jpg) · [default](../library/techniques/testo-riflesso-specchio/previews/default/foglio.jpg) · [lungo](../library/techniques/testo-riflesso-specchio/previews/lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

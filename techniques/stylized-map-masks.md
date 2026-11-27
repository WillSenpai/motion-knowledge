---
id: motion-189
slug: stylized-map-masks
name: Mappa stilizzata con maschere a forma libera
category: forma
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: voce di catalogo «stylized-map-masks» (1 video)"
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
keywords: ["mappa","stilizzata","maschere","forma libera","penna","continenti","mask path","duplicato","specchiato","stylized","map","masks"]
tags: [motion-design, after-effects-inspired, forma]
generated_by: genera-note
updated: 2026-11-27
---
# Mappa stilizzata con maschere a forma libera

## Ricerca · mappa stilizzata maschere forma libera penna continenti mask path duplicato specchiato stylized map masks

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-189`, categoria forma. Due masse di terra stilizzate disegnate come maschere a forma libera (tracciato con la penna) su livelli colorati: la seconda è la copia ruotata di 180° (nel tutorial è il duplicato specchiato e ruotato), con un altro colore. Le forme nascono dal centro e si aprono con un'espansione morbida; il tracciato è sostituibile.

## 2. Obiettivo visivo
Una massa di terra è una maschera disegnata con la penna su un livello colorato; la maschera si duplica, si sposta e si specchia/ruota per ottenere una seconda massa. Ora la forma è un tracciato maskPath.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Due punti al centro delle forme (mare vuoto).
- Fine: Due masse di terra: la prima in alto a sinistra, la copia ruotata di 180° in basso a destra.

## 5. Riferimenti e provenienza
- Bart_VFX (video dxObKpp2_3o) — https://www.youtube.com/watch?v=dxObKpp2_3o&t=62s (1:02–2:30)


## 6. Elementi grafici coinvolti
- `frame` (frame)
- `terraA` (group, dentro `frame`)
- `terraB` (group, dentro `frame`)

## 7. Principio di animazione
Una massa di terra è una maschera disegnata con la penna su un livello colorato; la maschera si duplica, si sposta e si specchia/ruota per ottenere una seconda massa. Ora la forma è un tracciato maskPath.

## 8. Scomposizione temporale
Default: 45 fotogrammi a 30 fps (0-44).

## 9. Keyframe e trasformazioni
- `terraA.maskPath`: t=`0` → `formaIniziale`; t=`1` → `forma` (`easing`)
- `terraB.maskPath`: t=`0` → `formaIniziale`; t=`1` → `forma` (`easing`)
- `terraB.rotate`: t=`0` → `180`; t=`1` → `180`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 45 | Durata (fotogrammi) |
| `forma` | string | "M170 640 L300 500 L470 470 L610 560 L640 720 L560 880 L400 940 L240 880 Z" | Tracciato finale della massa di terra (SVG, spazio 1080x1920) |
| `formaIniziale` | string | "M382 695 L392 684 L406 682 L417 689 L419 702 L413 714 L400 719 L387 714 Z" | Tracciato iniziale (stessa struttura della forma finale) |
| `sfumatura` | number | 3 | Sfumatura del bordo (px) |
| `easing` | easing | "expo.out" | Easing dell'apertura |
| `coloreTerra` | color | "#f2c14e" | Colore della prima massa |
| `coloreCopia` | color | "#e0533d" | Colore della copia ruotata |
| `background` | color | "#10223a" | Sfondo (mare) |

## 13. Limitazioni tecniche
- Maschere a forma libera: maskPath (tracciato SVG con sfumatura). Il duplicato è ruotato di 180° intorno al centro della composizione, non specchiato in orizzontale come nel tutorial (Flip Horizontal): la proprietà scale del motore è uniforme.
- La forma della mappa è un poligono di 8 punti inventato (stima): nel video le maschere sono disegnate a mano sulla forma voluta.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `stylized-map-masks`, `stylized-map-masks--lenta`, `stylized-map-masks--netta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/stylized-map-masks/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/stylized-map-masks/motion-spec.json).

## 16. Relazioni
### RELATED_TO
- [[freeform-mask-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/stylized-map-masks/previews/default/confronto.json)
- [confronto lenta](../library/techniques/stylized-map-masks/previews/lenta/confronto.json)
- [confronto netta](../library/techniques/stylized-map-masks/previews/netta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Fogli dei casi guardati (23/11): maschera a forma libera identica nei due motori; il tracciato si trasforma, la sfumatura e l'inversione funzionano) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/stylized-map-masks/previews/default/foglio.jpg) · [lenta](../library/techniques/stylized-map-masks/previews/lenta/foglio.jpg) · [netta](../library/techniques/stylized-map-masks/previews/netta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

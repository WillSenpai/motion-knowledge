---
id: motion-071
slug: rough-edges-mano
name: Contorni ruvidi disegnati a mano
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «rough-edges-mano»)"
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
keywords: ["contorni","ruvidi","disegnati","mano","rough","edges"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Contorni ruvidi disegnati a mano

## Ricerca · contorni ruvidi disegnati mano rough edges

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-071`, categoria effetto. Rough Edges di After Effects: i contorni di linee, cerchi e testo diventano irregolari come un tratto a mano. Resa con un filtro SVG di displacement (rumore frattale che sposta i bordi); la «complessità» è la frequenza del rumore, il «border» l'ampiezza dello spostamento, e l'Evolution (espressione time*6) fa avanzare il seme del rumore: il tratto «ribolle».

## 2. Obiettivo visivo
Rough Edges (Border 6-40, Complexity circa 10) rende irregolari linee, frecce, griglie e testo come tratto a mano; con Roughen Color il bordo arancione sembra bruciato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cerchio, linea e testo con contorni già ruvidi (seme 1).
- Fine: Stesso disegno con un altro seme del rumore: contorni diversi (tratto che ribolle).

## 5. Riferimenti e provenienza
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=258s (4:18–4:39)
- Draw Attention with that Text Animation (bart-vfx) — https://www.youtube.com/watch?v=ZnvVvjPYshs&t=29s (0:29–0:59)
- How to Actually Create Viral Instagram Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=blCH-34Y6yo&t=171s (2:51–3:37)
- I recreated Vox Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hkuX84lHDa8&t=420s (7:00–8:04)
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=85s (1:25–1:46)

In After Effects (dalla fonte):
- Effetto Rough Edges sulla freccia e copiato sul cerchio
- Border a circa 6, Complexity a 10
- Drop Shadow sulla freccia per la separazione
- Crea una linea con il pen tool, centrata, con stroke più spesso
- Effetto Rough Edges: Border 30-40, Complexity alzata, Scale a 100
- Evolution: Alt+clic sul Random Seed, espressione time*6
- Applicare Rough Edges sul livello grid
- Border = 0.3 per rendere visibile l'effetto
- Complexity = 10
- Espandere ulteriormente la maschera (tasto M)

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `disegno` (shape, dentro `frame`)
- `cerchio` (shape, dentro `disegno`)
- `linea` (shape, dentro `disegno`)
- `testo` (text, dentro `disegno`)

## 7. Principio di animazione
Rough Edges (Border 6-40, Complexity circa 10) rende irregolari linee, frecce, griglie e testo come tratto a mano; con Roughen Color il bordo arancione sembra bruciato.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `intensita`; t=`1` → `intensita`
- `fx.baseFrequency`: t=`0` → `complessita`; t=`1` → `complessita`
- `fx.seed`: t=`0` → `1`; t=`1` → `velocitaEvoluzione`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ROUGH" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 200 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `intensita` | number | 12 | Ampiezza dei bordi ruvidi (px di spostamento; Bart: Border 6 → circa 12) |
| `complessita` | number | 10 | Complexity (Bart: 10) |
| `evoluzione` | boolean | true | Evolution animata (Bart: time*6; falso = tratto fermo) |
| `velocitaEvoluzione` | number | 6 | Seme raggiunto a fine durata (Bart: time*6 = 6 in un secondo) |
| `coloreTratto` | color | "#f4efe6" | Colore del tratto |
| `spessore` | number | 18 | Spessore del tratto (px) |
| `diametro` | number | 520 | Diametro del cerchio (px) |

## 13. Limitazioni tecniche
- Rough Edges non esiste come effetto nei motori: è un feDisplacementMap con feTurbulence (fractalNoise, 2 ottave). Il bordo è spostato, non «mangiato»: il risultato è un tratto irregolare, non identico a quello di After Effects.
- Stimati: Border 6 → ampiezza 12 px (scala 2×); Complexity 10 → frequenza 0,04 (0,004 per punto di complessità). Bart dà Border 6-40 e Complexity circa 10, Scale 100: nessuna taratura numerica sul risultato.
- Evolution con espressione time*6: il seme (intero) sale da 1 a «velocitaEvoluzione» lungo la durata (6 = valore dopo 1 s con time*6). Con 30 fotogrammi coincide con il tutorial; per durate diverse regolare il parametro. Per un tratto fermo spegnere «evoluzione».
- Non modellati: Roughen Color (bordo arancione «bruciato»), Fast Box Blur 1 per addolcire, Drop Shadow per la separazione, applicazione a griglie o stripe (qui: cerchio, linea e testo).
- In HyperFrames le tracce del filtro usano il campionatore (come displacement e chromatic).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `rough-edges-mano`, `rough-edges-mano--bordo-forte`, `rough-edges-mano--tratto-fermo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/rough-edges-mano/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/rough-edges-mano/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto bordo-forte](../library/techniques/rough-edges-mano/previews/bordo-forte/confronto.json)
- [confronto default](../library/techniques/rough-edges-mano/previews/default/confronto.json)
- [confronto tratto-fermo](../library/techniques/rough-edges-mano/previews/tratto-fermo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9964 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [bordo-forte](../library/techniques/rough-edges-mano/previews/bordo-forte/foglio.jpg) · [default](../library/techniques/rough-edges-mano/previews/default/foglio.jpg) · [tratto-fermo](../library/techniques/rough-edges-mano/previews/tratto-fermo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

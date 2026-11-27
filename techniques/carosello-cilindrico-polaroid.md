---
id: motion-221
slug: carosello-cilindrico-polaroid
name: Cilindro di polaroid che orbita
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «carosello-cilindrico-polaroid»)"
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
keywords: ["cilindro","polaroid","che","orbita","carosello","cilindrico"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Cilindro di polaroid che orbita

## Ricerca · cilindro polaroid che orbita carosello cilindrico

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-221`, categoria 3d. Sei polaroid disposte su un anello (CC Cylinder) ruotano attorno al soggetto con la rotazione Y animata; quelle sul lato posteriore passano dietro il soggetto e quelle sul davanti lo coprono (nel progetto originale: rendering Inside/Outside). Approssimazione in CSS 3D: sei card su un anello a profondità reale con prospettiva.

## 2. Obiettivo visivo
Polaroid precomposte disposte su un cilindro (CC Cylinder) ruotano attorno al soggetto con Y Rotation animata; il rendering diviso Inside/Outside fa passare le immagini posteriori dietro il soggetto. Approssimabile con card su un anello ruotato in CSS 3D.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Anello fermo a 0°, prima polaroid di fronte al soggetto.
- Fine: Anello ruotato di 320° (default): le polaroid hanno girato attorno al soggetto.

## 5. Riferimenti e provenienza
- You won't believe the results! (bart-vfx) — https://www.youtube.com/watch?v=o9WsUnpWj_Y&t=233s (3:53–7:27)

In After Effects (dalla fonte):
- Precomporre ogni Polaroid con una propria composizione, poi precomporre il gruppo in una composizione Cylinder.
- Applicare CC Cylinder al livello: è già 3D e i Polaroid si attaccano al corpo.
- Impostare la composizione Cylinder in larghezza 3000 e altezza 1200 per evitare tagli.
- Impostare Render su Outside sul primo cilindro e duplicarlo con Render su Inside, posizionandolo sotto il video rotobrush.
- Impostare Radius a 105, Z Position a 0 e Y Rotation con keyframe da 0 a 320 con F9 e Graph Editor (picco a sinistra).

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `inclinazione` (group, dentro `scena`)
- `anello` (group, dentro `inclinazione`)
- `soggetto` (image, dentro `inclinazione`)
- `slot1` (group, dentro `anello`)
- `polaroid1` (image, dentro `slot1`)
- `slot2` (group, dentro `anello`)
- `polaroid2` (image, dentro `slot2`)
- `slot3` (group, dentro `anello`)
- `polaroid3` (image, dentro `slot3`)
- `slot4` (group, dentro `anello`)
- `polaroid4` (image, dentro `slot4`)
- `slot5` (group, dentro `anello`)
- `polaroid5` (image, dentro `slot5`)
- `slot6` (group, dentro `anello`)
- `polaroid6` (image, dentro `slot6`)

## 7. Principio di animazione
Polaroid precomposte disposte su un cilindro (CC Cylinder) ruotano attorno al soggetto con Y Rotation animata; il rendering diviso Inside/Outside fa passare le immagini posteriori dietro il soggetto. Approssimabile con card su un anello ruotato in CSS 3D.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `inclinazione.rotateX`: t=`0` → `inclinazione`; t=`1` → `inclinazione`
- `anello.rotateY`: t=`0` → `0`; t=`1` → `rotazioneFinale` (`easing`)
- `slot1.rotateY`: t=`0` → `0`; t=`1` → `0`
- `polaroid1.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`
- `slot2.rotateY`: t=`0` → `60`; t=`1` → `60`
- `polaroid2.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`
- `slot3.rotateY`: t=`0` → `120`; t=`1` → `120`
- `polaroid3.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`
- `slot4.rotateY`: t=`0` → `180`; t=`1` → `180`
- `polaroid4.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`
- `slot5.rotateY`: t=`0` → `240`; t=`1` → `240`
- `polaroid5.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`
- `slot6.rotateY`: t=`0` → `300`; t=`1` → `300`
- `polaroid6.translateZ`: t=`0` → `raggio`; t=`1` → `raggio`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `prospettiva` | number | 1800 | Prospettiva (distanza della camera, px) |
| `raggio` | number | 420 | Raggio dell'anello (px; Radius 105 a scala del cilindro) |
| `rotazioneFinale` | number | 320 | Rotazione Y finale (gradi) |
| `inclinazione` | number | -8 | Inclinazione dell'anello (gradi, rotateX) |
| `larghezza` | number | 250 | Larghezza della polaroid (px) |
| `altezza` | number | 310 | Altezza della polaroid (px) |
| `raggioAngoli` | number | 10 | Raggio degli angoli (px) |
| `soggetto` | string | "" | Soggetto al centro: PNG con alpha o URL (vuoto = sagoma a gradiente) |
| `easing` | easing | "expo.out" | Easing della rotazione (picco a sinistra) |
| `foto1` | string | "" | Polaroid 1: file o URL (vuoto = gradiente) |
| `foto2` | string | "" | Polaroid 2: file o URL (vuoto = gradiente) |
| `foto3` | string | "" | Polaroid 3: file o URL (vuoto = gradiente) |
| `foto4` | string | "" | Polaroid 4: file o URL (vuoto = gradiente) |
| `foto5` | string | "" | Polaroid 5: file o URL (vuoto = gradiente) |
| `foto6` | string | "" | Polaroid 6: file o URL (vuoto = gradiente) |

## 13. Limitazioni tecniche
- Approssimazione: CC Cylinder (un solo livello piegato) diventa sei card piatte su un anello, ognuna ruotata di 60° e spostata del raggio in Z; l'anello intero ruota in Y. Le card non sono curve e il numero è fisso (6). Le card sul retro mostrano l'immagine specchiata (visibili da dietro), non la faccia interna del cilindro.
- Inside/Outside: l'ordine di profondità lo dà il motore 3D del browser (preserve-3d): le card dietro il soggetto stanno dietro, quelle davanti lo coprono. Nel video originale il soggetto è un rotobrush sopra il cilindro Inside e sotto quello Outside.
- Valori di Bart: Radius 105 (a comp 3000x1200), Y Rotation 0 → 320 con F9 e picco a sinistra (expo.out). Il raggio qui è in px della composizione 1080x1920, stimato a 420; l'inclinazione di -8° è stimata (nel tutorial l'anello è dritto).
- Senza immagini le polaroid hanno sei gradienti diversi e il soggetto una sagoma chiara; con foto1..foto6 e soggetto (PNG con alpha) si usano le immagini reali.
- La profondità di campo citata nelle capacità non è applicata: nel tutorial segue il cilindro solo in post.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `carosello-cilindrico-polaroid`, `carosello-cilindrico-polaroid--inverso-inclinato`, `carosello-cilindrico-polaroid--mezzo-giro-largo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/carosello-cilindrico-polaroid/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/carosello-cilindrico-polaroid/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/carosello-cilindrico-polaroid/previews/default/confronto.json)
- [confronto inverso-inclinato](../library/techniques/carosello-cilindrico-polaroid/previews/inverso-inclinato/confronto.json)
- [confronto mezzo-giro-largo](../library/techniques/carosello-cilindrico-polaroid/previews/mezzo-giro-largo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9982 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/carosello-cilindrico-polaroid/previews/default/foglio.jpg) · [inverso-inclinato](../library/techniques/carosello-cilindrico-polaroid/previews/inverso-inclinato/foglio.jpg) · [mezzo-giro-largo](../library/techniques/carosello-cilindrico-polaroid/previews/mezzo-giro-largo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

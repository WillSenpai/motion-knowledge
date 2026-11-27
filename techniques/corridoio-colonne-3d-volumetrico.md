---
id: motion-253
slug: corridoio-colonne-3d-volumetrico
name: Corridoio di colonne 3D con luce volumetrica
category: 3d
difficulty: media
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "SonduckFilm: Make Hyper Cinematic 3D Motion Graphics in After Effects"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - viaggio-camera-scene-impilate
  - forma-svg-estrusa-3d
  - parallasse-profondita-z-dei-livelli
  - finitura-scena-camera-3d
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["corridoio","tunnel","colonne","torri","scena 3d","cinematografico","luce volumetrica","raggi di luce","god rays","dolly","grandangolo","luci pratiche","cinemascape","3d","volumetrico"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Corridoio di colonne 3D con luce volumetrica

## Ricerca · corridoio tunnel colonne torri scena 3d cinematografico luce volumetrica raggi di luce god rays dolly grandangolo luci pratiche cinemascape 3d volumetrico

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-253`, categoria 3d. Scena cinematografica alla SonduckFilm: due file di colonne 3D (faccia frontale e fianco interno, ripetute a passo costante lungo Z come le torri duplicate ogni 300 px), un pavimento in prospettiva, un sole sull'orizzonte con raggi volumetrici (raggi radiali in Screen che ruotano piano), luci pratiche arancio lungo il corridoio e una camera grandangolare che avanza (dolly) con un leggero rollio. La nebbia verso l'orizzonte stacca i piani.

## 2. Obiettivo visivo
Una sola forma ripetuta a passo costante lungo Z costruisce un corridoio; una camera grandangolare che avanza, un sole con raggi volumetrici e piccole luci pratiche lo rendono cinematografico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Camera all'imbocco del corridoio; sole all'orizzonte con i raggi.
- Fine: Camera avanzata di `avanzamento` px tra le colonne, rollio opposto.

## 5. Riferimenti e provenienza
- Make Hyper Cinematic 3D Motion Graphics in After Effects (SonduckFilm) — https://www.youtube.com/watch?v=EEs0YY4wE6M&t=106s (1:46–6:31)

In After Effects (dalla fonte):
- Pavimento: solido 3D ruotato 90° su X, scala ~1000%
- Rettangolo 3D duplicato ogni 300 px in Z, altezze Y variate; fila duplicata e specchiata = tunnel
- Camera 20 mm (più larga = scena più grande), dolly con Position e Point of Interest
- Environment light con ombre; Draft 3D per le anteprime
- Cielo: Gradient Ramp radiale; adjustment con CC Radial Fast Blur centrato sul punto più luminoso, in Screen; centro animato
- Point light rossa con fall-off Smooth + piccolo cerchio 3D dello stesso colore imparentato (Accepts Lights off), wiggle
- Profondità di campo: 3D Channel Extract → Camera Lens Blur con mappa

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `raggi` (shape, dentro `frame`)
- `camera` (group, dentro `frame`)
- `mondo` (group, dentro `camera`)
- `pavimento` (shape, dentro `mondo`)
- `fronteSx` (repeater, dentro `mondo`)
- `latoSx` (repeater, dentro `mondo`)
- `fronteDx` (repeater, dentro `mondo`)
- `latoDx` (repeater, dentro `mondo`)
- `luci` (repeater, dentro `mondo`)
- `nebbia` (shape, dentro `frame`)

## 7. Principio di animazione
Una sola forma ripetuta a passo costante lungo Z costruisce un corridoio; una camera grandangolare che avanza, un sole con raggi volumetrici e piccole luci pratiche lo rendono cinematografico.

## 8. Scomposizione temporale
Default: 150 fotogrammi a 30 fps (0-149).

## 9. Keyframe e trasformazioni
- `mondo.translateZ`: t=`0` → `0`; t=`1` → `avanzamento` (`easing`)
- `camera.rotate`: t=`0` → `rollio`; t=`1` → `rollio` (`sine.inOut`)
- `pavimento.translate`: t=`0` → [`0`, `pavimento`]; t=`1` → [`0`, `pavimento`]
- `pavimento.translateZ`: t=`0` → `-3400`; t=`1` → `-3400`
- `pavimento.rotateX`: t=`0` → `90`; t=`1` → `90`
- `fronteSx.translate`: t=`0` → [`semiLarghezza`, `quotaColonne`]; t=`1` → [`semiLarghezza`, `quotaColonne`]
- `fronteSx.translateZ`: t=`0` → `inizio`; t=`1` → `inizio`
- `latoSx.translate`: t=`0` → [`xLato`, `quotaColonne`]; t=`1` → [`xLato`, `quotaColonne`]
- `latoSx.translateZ`: t=`0` → `inizioLato`; t=`1` → `inizioLato`
- `latoSx.rotateY`: t=`0` → `90`; t=`1` → `90`
- `fronteDx.translate`: t=`0` → [`semiLarghezza`, `quotaColonne`]; t=`1` → [`semiLarghezza`, `quotaColonne`]
- `fronteDx.translateZ`: t=`0` → `inizio`; t=`1` → `inizio`
- `latoDx.translate`: t=`0` → [`xLato`, `quotaColonne`]; t=`1` → [`xLato`, `quotaColonne`]
- `latoDx.translateZ`: t=`0` → `inizioLato`; t=`1` → `inizioLato`
- `latoDx.rotateY`: t=`0` → `-90`; t=`1` → `-90`
- `luci.translate`: t=`0` → [`0`, `pavimento`]; t=`1` → [`0`, `pavimento`]
- `luci.translateZ`: t=`0` → `-1450`; t=`1` → `-1450`
- `luci.opacity`: t=`0` → `0.55`; t=`0.5` → `1` (`sine.inOut`); t=`1` → `0.7` (`sine.inOut`)
- `raggi.rotate`: t=`0` → `-4`; t=`1` → `6` (`sine.inOut`)
- `raggi.opacity`: t=`0` → `0.6`; t=`1` → `1` (`sine.inOut`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, power1.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 150 | Durata (fotogrammi) |
| `prospettiva` | number | 850 | Prospettiva (bassa = grandangolo, scena più grande) |
| `passo` | number | 340 | Distanza tra le colonne lungo Z |
| `inizio` | number | 1250 | Distanza della prima colonna |
| `inizioLato` | number | 1350 | Distanza del primo fianco (inizio + metà profondità) |
| `semiLarghezza` | number | 360 | Metà larghezza del corridoio (asse delle colonne) |
| `xLato` | number | 260 | X del fianco interno (semiLarghezza - metà colonna) |
| `larghezza` | number | 200 | Larghezza delle colonne |
| `profondita` | number | 200 | Profondità delle colonne |
| `altezza` | number | 1300 | Altezza delle colonne |
| `quotaColonne` | number | -110 | Y del centro delle colonne (pavimento - altezza/2) |
| `pavimento` | number | 540 | Quota del pavimento |
| `avanzamento` | number | 1100 | Quanto avanza la camera |
| `rollio` | number | 3 | Rollio della camera |
| `coloreSole` | color | "#ffd2a0" | Colore del sole |
| `coloreCielo` | color | "#3a1d2a" | Colore del cielo |
| `coloreAlone` | color | "#e8743b" | Alone attorno al sole |
| `coloreLuci` | color | "#ff5a2e" | Colore delle luci pratiche |
| `easing` | easing | "power2.inOut" | Dolly |
| `background` | color | "#0a0810" | Fondo |

## 13. Limitazioni tecniche
- Colonne come facce piane (frontale e fianco interno) ripetute con lo step in Z: stessa altezza per tutte (nel tutorial le torri hanno altezze casuali; un ripetitore lineare non le varia). Per variare, due ripetitori sfalsati con altezze diverse.
- Prospettiva bassa (850) = grandangolo: la scena sembra più grande (nel tutorial camera da 20 mm). La camera è il mondo che si muove in verso opposto.
- Luce volumetrica: raggi radiali (repeating-conic-gradient) mascherati e in Screen, al posto di CC Radial Fast Blur su un cielo a gradiente radiale. Luci pratiche: punti luminosi con alone, senza illuminazione reale delle superfici. Ombre e profondità di campo non modellate.
- Parametri geometrici dipendenti (inizioLato = inizio + profondità/2, xLato = semiLarghezza − larghezza/2, quotaColonne = pavimento − altezza/2): vanno aggiornati insieme.
- Valori stimati dal tutorial (passo 300 → 340, camera 20 mm → prospettiva 850). La prima colonna resta davanti alla camera anche a fine dolly (inizio − avanzamento > 0): un piano che passa alle spalle dell'osservatore viene tagliato in modo diverso dai due motori.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `corridoio-colonne-3d-volumetrico`, `corridoio-colonne-3d-volumetrico--notte-blu`, `corridoio-colonne-3d-volumetrico--stretto-veloce`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/corridoio-colonne-3d-volumetrico/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/corridoio-colonne-3d-volumetrico/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[viaggio-camera-scene-impilate]]
- [[forma-svg-estrusa-3d]]
- [[parallasse-profondita-z-dei-livelli]]
- [[finitura-scena-camera-3d]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/corridoio-colonne-3d-volumetrico/previews/default/confronto.json)
- [confronto notte-blu](../library/techniques/corridoio-colonne-3d-volumetrico/previews/notte-blu/confronto.json)
- [confronto stretto-veloce](../library/techniques/corridoio-colonne-3d-volumetrico/previews/stretto-veloce/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9944 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fogli guardati (default, notte blu, stretto veloce): colonne in prospettiva, raggi dal sole, luci sul pavimento, dolly con rollio; corretti bagliore quadrato in Remotion, colonne dietro la camera, bordi del pavimento) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/corridoio-colonne-3d-volumetrico/previews/default/foglio.jpg) · [notte-blu](../library/techniques/corridoio-colonne-3d-volumetrico/previews/notte-blu/foglio.jpg) · [stretto-veloce](../library/techniques/corridoio-colonne-3d-volumetrico/previews/stretto-veloce/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

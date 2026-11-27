---
id: motion-258
slug: corridoio-3d-volumetrico-webgl
name: Corridoio 3D vero con sole volumetrico e luci pratiche
category: 3d
difficulty: alta
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "SonduckFilm: Make Hyper Cinematic 3D Motion Graphics in After Effects"
source_license: tecnica ricostruita; nessun materiale del video incluso
status_remotion: not_implemented
status_hyperframes: validated
requires:
  - easing-curves
related:
  - corridoio-colonne-3d-volumetrico
  - luce-volumetrica-luci-pratiche
  - viaggio-camera-scene-impilate
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["corridoio 3d","tunnel","colonne","torri","scena 3d vera","luce volumetrica","raggi","god rays","sole","ombre lunghe","luci pratiche","dolly","grandangolo","webgl","three.js","cinematografico","corridoio","3d","volumetrico"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Corridoio 3D vero con sole volumetrico e luci pratiche

## Ricerca · corridoio 3d tunnel colonne torri scena 3d vera luce volumetrica raggi god rays sole ombre lunghe luci pratiche dolly grandangolo webgl three.js cinematografico corridoio 3d volumetrico

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-258`, categoria 3d. Scena cinematografica in 3D vero (WebGL), dal tutorial di SonduckFilm: due file di colonne solide ripetute ogni 300 unità in profondità con altezze casuali, pavimento, un sole basso in fondo che proietta ombre lunghe verso la camera, raggi volumetrici (piano additivo con raggi radiali rivolto alla camera, l'equivalente del CC Radial Fast Blur in Screen), nebbia esponenziale, luci pratiche colorate sul pavimento (punti luminosi con bagliore e point light con fall-off) e un dolly grandangolare in avanti con rollio leggero.

## 2. Obiettivo visivo
Una sola forma ripetuta a passo costante lungo Z costruisce un corridoio; una camera grandangolare che avanza, un sole basso con raggi volumetrici e ombre lunghe e poche luci pratiche colorate lo rendono cinematografico.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Camera all'ingresso del corridoio, sole in fondo con i raggi.
- Fine: Camera avanzata di `avanzamento`, ancora in movimento.

## 5. Riferimenti e provenienza
- Make Hyper Cinematic 3D Motion Graphics in After Effects (SonduckFilm) — https://www.youtube.com/watch?v=EEs0YY4wE6M&t=106s (1:46–7:20)

In After Effects (dalla fonte):
- Pavimento: solido 3D ruotato di 90° su X
- Rettangoli 3D duplicati ogni 300 px in Z, altezze variate; fila specchiata
- Camera 20 mm, dolly con Position e Point of Interest
- Environment light con ombre
- Cielo a gradiente radiale + CC Radial Fast Blur in Screen sul punto più luminoso
- Point light rossa con fall-off Smooth + cerchio 3D imparentato, wiggle
- Profondità di campo da 3D Channel Extract

## 6. Elementi grafici coinvolti
Scena Three.js ([scena.mjs](../library/techniques/corridoio-3d-volumetrico-webgl/scena.mjs)) costruita con il kit 3D: geometrie, materiali, luci e camera sono descritti nel modulo.

## 7. Principio di animazione
Una sola forma ripetuta a passo costante lungo Z costruisce un corridoio; una camera grandangolare che avanza, un sole basso con raggi volumetrici e ombre lunghe e poche luci pratiche colorate lo rendono cinematografico.

## 8. Scomposizione temporale
Default: 120 fotogrammi a 30 fps (0-119).

## 9. Keyframe e trasformazioni
Funzione del tempo `aggiorna(t)` nel modulo della scena (curve GSAP via `kit.fase`/`kit.chiavi`).

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 120 | Durata (fotogrammi) |
| `colonne` | integer | 26 | Colonne per lato |
| `passo` | number | 300 | Distanza tra le colonne in Z (SonduckFilm: 300) |
| `larghezza` | number | 760 | Larghezza del corridoio |
| `altezza` | number | 1100 | Altezza media delle colonne |
| `spessoreColonne` | number | 140 | Spessore delle colonne |
| `avanzamento` | number | 2600 | Avanzamento della camera |
| `altezzaCamera` | number | 170 | Altezza della camera |
| `rollio` | number | 2.5 | Rollio (gradi) |
| `fov` | number | 62 | Campo visivo (SonduckFilm: 20 mm, grandangolo) |
| `nebbia` | number | 0.12 | Densità della nebbia |
| `raggi` | number | 1.1 | Intensità dei raggi volumetrici |
| `intensitaSole` | number | 3 | Intensità del sole (ombre) |
| `bagliore` | number | 0.6 | Bagliore |
| `coloreSole` | color | "#ffb27a" | Colore del sole |
| `coloreNebbia` | color | "#3a2633" | Colore della nebbia |
| `colorePratiche` | color | "#ff3b2f" | Colore delle luci pratiche |
| `coloreColonne` | color | "#3b3440" | Colore delle colonne |
| `colorePavimento` | color | "#241e26" | Colore del pavimento |
| `seme` | integer | 5 | Seme (altezze e luci) |
| `background` | color | "#2a1c26" | Cielo |

## 13. Limitazioni tecniche
- Richiede WebGL (anteprime con --browser-gpu). Ombre del sole e bagliore: è la scena più pesante del kit, misurare il fotogramma prima di un render lungo.
- I raggi sono un piano additivo rivolto alla camera, non luce volumetrica calcolata: funzionano con la camera che guarda verso il sole.
- Valori dal tutorial di SonduckFilm (passo 300, 20 mm, luci pratiche rosse con fall-off, raggi in Screen); colori e densità stimati.

## 14. Implementazione Remotion
Non prevista: le tecniche 3D WebGL esistono solo in HyperFrames (scelta di William, 27/11/2026).

## 15. Implementazione HyperFrames
[kit3d.mjs](../runtimes/hyperframes/three/kit3d.mjs) (Three.js r187, protocollo hf-seek), progetto in `library/techniques/corridoio-3d-volumetrico-webgl/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/corridoio-3d-volumetrico-webgl/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[corridoio-colonne-3d-volumetrico]]
- [[luce-volumetrica-luci-pratiche]]
- [[viaggio-camera-scene-impilate]]
### IMPLEMENTED_IN
- HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/corridoio-3d-volumetrico-webgl/previews/default/confronto.json)
- [confronto notte-blu](../library/techniques/corridoio-3d-volumetrico-webgl/previews/notte-blu/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi disegnati due volte in ordine diverso (determinismo) | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: guardati default e notte blu: colonne in controluce, sole con raggi, luci pratiche, nebbia; due passate identiche) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/corridoio-3d-volumetrico-webgl/previews/default/foglio.jpg) · [notte-blu](../library/techniques/corridoio-3d-volumetrico-webgl/previews/notte-blu/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-217
slug: spotlight-drammatico
name: Spot light che isola il soggetto
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «spotlight-drammatico»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["spot","light","che","isola","soggetto","spotlight","drammatico"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Spot light che isola il soggetto

## Ricerca · spot light che isola soggetto spotlight drammatico

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-217`, categoria 3d. Uno spot dall'alto con cono ristretto illumina solo il soggetto e lascia i lati nel buio (atmosfera cupa e misteriosa); una seconda luce, rossa, può puntare un altro elemento. Approssimazione 2D: un velo scuro con un foro ellittico sfumato che si stringe sul testo principale e un secondo foro rosso sul testo secondario.

## 2. Obiettivo visivo
Uno o più spot light 3D dall'alto, con cono ristretto e intensità regolata, illuminano solo il soggetto o il testo lasciando i lati nel buio: atmosfera cupa, drammatica o misteriosa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena tutta illuminata (il foro del velo è più grande del quadro), luce rossa spenta.
- Fine: Velo scuro con un cono stretto sul soggetto in alto; il testo in basso, nel buio, è raggiunto dalla seconda luce rossa.

## 5. Riferimenti e provenienza
- Banger Animation Step by Step | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=EGbdyIUKCgk&t=655s (10:55–12:02)
- You Need This Editing Style in Your Videos (bart-vfx) — https://www.youtube.com/watch?v=F6t0c6EhEUw&t=472s (7:52–8:33)
- How to create 3D Dark Scenes in After Effects (bart-vfx) — https://www.youtube.com/watch?v=Jjp3zvT_sso&t=138s (2:18–4:54)
- I just spilled 3D Sauce (bart-vfx) — https://www.youtube.com/watch?v=dnNc-1Pn2xw&t=172s (2:52–3:19)

In After Effects (dalla fonte):
- Right click > New > Light, copiare le impostazioni del video
- Vista custom view per orientare la luce dall'alto
- Aumentare l'intensità e l'angolo del cono
- Right click > New > Light, tipo Spot
- Intensità diminuita
- Cone Angle ridotto nelle impostazioni
- Light rivolta verso il basso con keyframe di rotazione
- Nuova luce Spotlight, colore bianco
- Orientation per puntare la luce verso il testo
- Double clic sulla luce, cone angle ridotto per non illuminare gli altri layer

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `parete` (shape, dentro `scena`)
- `gruppoSoggetto` (group, dentro `scena`)
- `testo` (text, dentro `gruppoSoggetto`)
- `gruppoSecondo` (group, dentro `scena`)
- `testoSecondo` (text, dentro `gruppoSecondo`)
- `velo` (shape, dentro `scena`)
- `gruppoRosso` (group, dentro `scena`)
- `testoRosso` (text, dentro `gruppoRosso`)

## 7. Principio di animazione
Uno o più spot light 3D dall'alto, con cono ristretto e intensità regolata, illuminano solo il soggetto o il testo lasciando i lati nel buio: atmosfera cupa, drammatica o misteriosa.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `testo.translate`: t=`0` → [`0`, `-330`]; t=`1` → [`0`, `-330`]
- `testoSecondo.translate`: t=`0` → [`0`, `330`]; t=`1` → [`0`, `330`]
- `testoRosso.translate`: t=`0` → [`0`, `330`]; t=`1` → [`0`, `330`]
- `velo.maskInv`: t=`0` → [`50`, `33`, `200`, `200`, `sfumatura`]; t=`1` → [`50`, `33`, `coneLarghezza`, `coneAltezza`, `sfumatura`] (`easing`)
- `gruppoRosso.mask`: t=`0` → [`50`, `67`, `coneLarghezza`, `coneAltezza`, `sfumatura`]; t=`1` → [`50`, `67`, `coneLarghezza`, `coneAltezza`, `sfumatura`]
- `gruppoRosso.opacity`: t=`0` → `0`; t=`tRossa` → `0`; t=`1` → `intensitaRossa` (`easingLuce`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out)
- `easingLuce`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "BUIO" | Soggetto illuminato dalla prima luce |
| `testoSecondo` | string | "ROSSO" | Secondo elemento (illuminato dalla luce rossa) |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing del restringimento del cono |
| `easingLuce` | easing | "expo.out" | Easing dell'accensione della luce rossa |
| `coneLarghezza` | number | 48 | Larghezza finale del cono (% del quadro; cone angle ridotto) |
| `coneAltezza` | number | 13 | Altezza finale del cono (% del quadro) |
| `sfumatura` | number | 100 | Sfumatura del cono (feather, 100 nel tutorial) |
| `buio` | number | 0.92 | Oscurità fuori dal cono (0-1) |
| `intensitaRossa` | number | 0.9 | Intensità della luce rossa (0 = spenta) |
| `tRossa` | number | 0.5 | Accensione della luce rossa (0-1 della durata) |
| `coloreLuce` | color | "#ff2a2a" | Colore della seconda luce |
| `coloreParete` | color | "#2b3447" | Colore della parete |
| `color` | color | "#f4efe6" | Colore del soggetto |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `background` | color | "#05060a" | Sfondo |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE 2D: gli adapter non hanno luci 3D, spot con cono e vista custom. Il cono è una maschera ellittica sfumata sul velo scuro (maskInv) che si stringe; la seconda luce è una copia del secondo testo, colorata, con una maschera ellittica analoga e opacità animata. Nessuna ombra proiettata.
- Mappatura dei valori di Bart: feather 100 = sfumatura 100; «cone angle ridotto» = larghezza 48% × altezza 13% (stimate), intensità = oscurità del velo 0,92 (stimata) e intensità della luce rossa 0,9. La prima luce che si abbassa per un'atmosfera più cupa si ottiene alzando «buio».
- Il soggetto sta a 330 px sopra il centro e il secondo elemento a 330 px sotto: le maschere sono centrate al 33% e al 67% dell'altezza, quindi cambiando la dimensione del testo o le posizioni vanno riviste.
- Rotazione/orientamento della luce con keyframe e vista laterale non sono modellati: il cono si limita a stringersi.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `spotlight-drammatico`, `spotlight-drammatico--cono-stretto`, `spotlight-drammatico--solo-bianca`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/spotlight-drammatico/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/spotlight-drammatico/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cono-stretto](../library/techniques/spotlight-drammatico/previews/cono-stretto/confronto.json)
- [confronto default](../library/techniques/spotlight-drammatico/previews/default/confronto.json)
- [confronto solo-bianca](../library/techniques/spotlight-drammatico/previews/solo-bianca/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.7807 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Fogli e mappa delle differenze guardati (23/11): resa uguale a occhio; SSIM basso (0,93 / 0,78) per le soglie del posterize con grana e per la scena quasi nera, dove differenze minime pesano molto) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cono-stretto](../library/techniques/spotlight-drammatico/previews/cono-stretto/foglio.jpg) · [default](../library/techniques/spotlight-drammatico/previews/default/foglio.jpg) · [solo-bianca](../library/techniques/spotlight-drammatico/previews/solo-bianca/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

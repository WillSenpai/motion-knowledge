---
id: motion-090
slug: cover-object-swap-transition
name: Oggetto che copre lo schermo per cambiare scena
category: transizione
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «cover-object-swap-transition»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["oggetto","che","copre","schermo","per","cambiare","scena","cover","object","swap","transition"]
tags: [motion-design, after-effects-inspired, transizione]
generated_by: genera-note
updated: 2026-11-27
---
# Oggetto che copre lo schermo per cambiare scena

## Ricerca · oggetto che copre schermo per cambiare scena cover object swap transition

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-090`, categoria transizione. Un oggetto grande vicino alla camera (banconota, polaroid, banner, nuvola) attraversa lo schermo ruotando e ingrandendosi fino a coprirlo del tutto; mentre lo copre si sostituisce il testo (o lo sfondo) e poi l'oggetto si allontana. Il cambio resta invisibile perché nascosto dall'oggetto. Il contenuto dell'oggetto è un'immagine (parametro) con un gradiente di ripiego.

## 2. Obiettivo visivo
Un oggetto grande (banconota, polaroid, banner, nuvola) vicino alla camera attraversa lo schermo ruotando e ingrandendosi fino a coprire tutto; nel momento di copertura si sostituisce testo o sfondo, e l'oggetto poi si allontana. Il cambio resta invisibile perché nascosto dall'oggetto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo di partenza visibile, oggetto piccolo e trasparente fuori dal quadro.
- Fine: Testo nuovo visibile, oggetto uscito e invisibile.

## 5. Riferimenti e provenienza
- Master Realistic Edits in 10 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3yMu6A5u4Kc&t=466s (7:46–9:14)
- I made NETFLIX AD and showed you how (bart-vfx) — https://www.youtube.com/watch?v=gCE4T6ebYy8&t=722s (12:02–13:56)
- I recreated Vox Editing Style | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hkuX84lHDa8&t=723s (12:03–13:52)
- BartVFX creates 3D Animation (bart-vfx) — https://www.youtube.com/watch?v=o99OBn458K0&t=240s (4:00–4:43)

In After Effects (dalla fonte):
- Ctrl+Shift+D per tagliare il livello del testo nel punto del cambio, poi nuovo testo (cifra con un valore)
- Duplicare il livello banconota front come cover, con render su full invece che outside
- Scala per riempire lo schermo, rotazione a 180 gradi e keyframe espansi per il movimento veloce
- Trim di front e back insieme alla fine del passaggio
- Tagliare le miniature e il logo alla posizione del picco netto
- Duplicare il banner dopo il taglio e spostare i duplicati in alto e in basso
- Keyframe di Position sui livelli selezionati con Alt+Shift+P (scorciatoia detta nel parlato)
- Regolare Z per mettere davanti i banner superiori e dietro quello centrale
- Importare le nuvole, attivare il 3D e ricentrare (Ctrl+Alt+Home)
- Duplicare la nuvola, avvicinarla alla camera su Z e scalarla fino a coprire lo schermo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testoA` (text, dentro `scena`)
- `testoB` (text, dentro `scena`)
- `oggetto` (image, dentro `frame`)

## 7. Principio di animazione
Un oggetto grande (banconota, polaroid, banner, nuvola) vicino alla camera attraversa lo schermo ruotando e ingrandendosi fino a coprire tutto; nel momento di copertura si sostituisce testo o sfondo, e l'oggetto poi si allontana. Il cambio resta invisibile perché nascosto dall'oggetto.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `oggetto.translate`: t=`0` → [`150`, `90`]; t=`inizioCopertura` → [`0`, `0`] (`easing`); t=`fineCopertura` → [`0`, `0`]; t=`1` → [`-150`, `-90`] (`power3.in`)
- `oggetto.scale`: t=`0` → `scalaIniziale`; t=`inizioCopertura` → `scalaCopertura` (`easing`); t=`fineCopertura` → `scalaCopertura`; t=`1` → `scalaIniziale` (`easing`)
- `oggetto.rotate`: t=`0` → `0`; t=`1` → `rotazione` (`easing`)
- `oggetto.rotateY`: t=`0` → `inclinazione`; t=`inizioCopertura` → `0` (`easing`); t=`fineCopertura` → `0`; t=`1` → `inclinazione` (`easing`)
- `oggetto.opacity`: t=`0` → `0`; t=`0.1` → `1` (`power2.out`); t=`0.9` → `1`; t=`1` → `0` (`power3.in`)
- `testoA.opacity`: t=`0` → `1`; t=`0.45` → `1`; t=`0.55` → `0`
- `testoB.opacity`: t=`0` → `0`; t=`0.45` → `0`; t=`0.55` → `1`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, power3.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoA` | string | "PRIMA" | Testo prima del cambio |
| `testoB` | string | "DOPO" | Testo dopo il cambio |
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `immagine` | string | "" | Immagine dell'oggetto (vuoto = gradiente) |
| `larghezza` | number | 760 | Larghezza dell'oggetto (px) |
| `altezza` | number | 480 | Altezza dell'oggetto (px) |
| `raggio` | number | 24 | Raggio degli angoli (px) |
| `scalaIniziale` | number | 0.35 | Scala all'ingresso e all'uscita |
| `scalaCopertura` | number | 6 | Scala che copre tutto lo schermo |
| `rotazione` | number | 180 | Rotazione totale (gradi; 180 nel tutorial, 90 nella variante banner) |
| `inclinazione` | number | 25 | Inclinazione 3D agli estremi (gradi) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `inizioCopertura` | number | 0.4 | Inizio della copertura completa (t 0-1) |
| `fineCopertura` | number | 0.6 | Fine della copertura completa (t 0-1) |
| `easing` | easing | "power2.inOut" | Easing del passaggio |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `colorSfondo1` | color | "#27324a" | Scena: colore alto |
| `colorSfondo2` | color | "#0f1524" | Scena: colore basso |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: rotazione di transizione 180°, variante banner con rotazione 90°; 3 banner e le nuvole 3D a velocità diverse (la più vicina più veloce) non sono modellati: serve un solo oggetto.
- Scambio nascosto: il testo cambia tra t 0,45 e 0,55, dentro la finestra di copertura completa (0,4-0,6 con i default). Se si restringe la finestra, tenere la sostituzione dentro di essa.
- Con scalaCopertura 6 su un oggetto 760x480 la copertura è piena anche ruotato: abbassarla o ridurre l'oggetto lascia scoperti gli angoli.
- La profondità è simulata con scala + rotateY e CSS perspective sul frame, non una camera 3D (nessuna Z reale).
- Rotazione e inclinazione sono stime: il tutorial dà solo gli estremi (180°).
- Il fallback senza immagine è un gradiente verde a rettangolo: la banconota reale va passata con il parametro «immagine». Back/front e render su full invece che outside non sono modellati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `cover-object-swap-transition`, `cover-object-swap-transition--banner-90`, `cover-object-swap-transition--veloce-lungo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/cover-object-swap-transition/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/cover-object-swap-transition/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto banner-90](../library/techniques/cover-object-swap-transition/previews/banner-90/confronto.json)
- [confronto default](../library/techniques/cover-object-swap-transition/previews/default/confronto.json)
- [confronto veloce-lungo](../library/techniques/cover-object-swap-transition/previews/veloce-lungo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9934 · 11 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [banner-90](../library/techniques/cover-object-swap-transition/previews/banner-90/foglio.jpg) · [default](../library/techniques/cover-object-swap-transition/previews/default/foglio.jpg) · [veloce-lungo](../library/techniques/cover-object-swap-transition/previews/veloce-lungo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

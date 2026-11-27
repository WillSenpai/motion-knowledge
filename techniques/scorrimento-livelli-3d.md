---
id: motion-134
slug: scorrimento-livelli-3d
name: Scorrimento di livelli con gradiente o anchor point
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «scorrimento-livelli-3d»)"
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
keywords: ["scorrimento","livelli","con","gradiente","anchor","point","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Scorrimento di livelli con gradiente o anchor point

## Ricerca · scorrimento livelli con gradiente anchor point 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-134`, categoria 3d. Sei fasce con gradiente lineare bianco-blu scorrono dai lati verso il centro, in direzioni opposte a fasce alterne (come livelli che si aprono con l'anchor point), con ombra a distanza zero. Partono in sequenza con un movimento di arrivo morbido. Con «direzione» tutte le fasce possono arrivare dallo stesso lato (il rettangolo singolo del tutorial).

## 2. Obiettivo visivo
Un rettangolo con gradiente lineare bianco-blu scorre dall'alto verso il centro in 3D, oppure livelli alternati scorrono in direzioni opposte tramite l'anchor point come un'apertura laterale, con movimento secco al centro e curve morbide ai lati.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fasce fuori dal quadro (110% a sinistra o a destra): sfondo vuoto.
- Fine: Fasce a riposo al centro: gradiente bianco-blu a tutto quadro con sottili spazi tra una fascia e l’altra.

## 5. Riferimenti e provenienza
- How to make Trending UI Animations in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8xRhfmUNeRU&t=603s (10:03–11:07)
- Create Epic Smooth Animations That Grab Attention (bart-vfx) — https://www.youtube.com/watch?v=LgWP29N54e0&t=159s (2:39–3:26)

In After Effects (dalla fonte):
- Creare un rettangolo con Fill su Linear Gradient, colore bianco e blu
- Attivare il 3D sul livello VG
- Impostare Rotation Z a 90 gradi e spostarlo in alto
- Creare un keyframe di posizione e spostarlo a sinistra per portarlo al centro
- Applicare Drop Shadow con distanza 0 e softness di circa 100
- aprire Anchor Point e creare keyframe per tutti i valori
- selezionare un layer su due e trascinare a sinistra; l'altro gruppo a destra
- applicare mid graph e regolare i tempi
- duplicare il cam control (U per i keyframe), eliminare l'ultimo keyframe, parent 2 a 3

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bande` (group, dentro `frame`)
- `banda1` (shape, dentro `bande`)
- `banda2` (shape, dentro `bande`)
- `banda3` (shape, dentro `bande`)
- `banda4` (shape, dentro `bande`)
- `banda5` (shape, dentro `bande`)
- `banda6` (shape, dentro `bande`)

## 7. Principio di animazione
Un rettangolo con gradiente lineare bianco-blu scorre dall'alto verso il centro in 3D, oppure livelli alternati scorrono in direzioni opposte tramite l'anchor point come un'apertura laterale, con movimento secco al centro e curve morbide ai lati.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `banda1.translate`: t=`0` → `direzione` (per opzione); t=`0` → `direzione` (per opzione); t=`0.55` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `banda2.translate`: t=`0` → `direzione` (per opzione); t=`0.06` → `direzione` (per opzione); t=`0.61` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `banda3.translate`: t=`0` → `direzione` (per opzione); t=`0.12` → `direzione` (per opzione); t=`0.67` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `banda4.translate`: t=`0` → `direzione` (per opzione); t=`0.18` → `direzione` (per opzione); t=`0.73` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `banda5.translate`: t=`0` → `direzione` (per opzione); t=`0.24` → `direzione` (per opzione); t=`0.79` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]
- `banda6.translate`: t=`0` → `direzione` (per opzione); t=`0.3` → `direzione` (per opzione); t=`0.85` → [`0`, `0`] (`easing`); t=`1` → [`0`, `0`]

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, expo.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `direzione` | enum | "alternata" | Da dove arrivano (alternata = fasce a lati opposti) |
| `easing` | easing | "expo.out" | Easing di arrivo |
| `coloreA` | color | "#ffffff" | Gradiente: bianco |
| `coloreB` | color | "#1f6bff" | Gradiente: blu |
| `angolo` | number | 90 | Angolo del gradiente (°) |
| `ombraSfumatura` | number | 100 | Morbidezza dell'ombra (px) |
| `ombraOpacita` | number | 0.5 | Opacità dell'ombra (0-1) |
| `background` | color | "#0b1020" | Sfondo |

## 13. Limitazioni tecniche
- Resa 2D: l'attivazione del 3D e la Rotation Z a 90° del tutorial non sono modellate (le fasce scorrono in orizzontale; un rettangolo che scende dall'alto richiederebbe un secondo asse). L'anchor point è reso con lo scorrimento a lati opposti.
- Il «mid graph» (movimento secco al centro, curve morbide ai lati) è approssimato da un unico easing di arrivo (expo.out); expo.inOut è tra i suggeriti per avvicinarsi alla forma originale.
- Valori di Bart: gradiente lineare bianco-blu, drop shadow distanza 0, softness circa 100. Valori stimati: sei fasce da 310 px con spazio di 12 px, sfasamento di avvio 0,06 della durata per fascia, opacità dell'ombra 0,5, blu #1f6bff.
- Gli sfasamenti di avvio (0, 0,06, …, 0,3) e l'arrivo a 0,55 + 0,06 x indice sono fissi nei keyframe: con durate molto brevi le fasce partono a fotogrammi vicini.
- Le ombre di fasce adiacenti si sovrappongono (distanza 0, sfumatura ampia): è voluto, rende l'effetto di livelli impilati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `scorrimento-livelli-3d`, `scorrimento-livelli-3d--blu-scuro`, `scorrimento-livelli-3d--da-destra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/scorrimento-livelli-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/scorrimento-livelli-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu-scuro](../library/techniques/scorrimento-livelli-3d/previews/blu-scuro/confronto.json)
- [confronto da-destra](../library/techniques/scorrimento-livelli-3d/previews/da-destra/confronto.json)
- [confronto default](../library/techniques/scorrimento-livelli-3d/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9949 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu-scuro](../library/techniques/scorrimento-livelli-3d/previews/blu-scuro/foglio.jpg) · [da-destra](../library/techniques/scorrimento-livelli-3d/previews/da-destra/foglio.jpg) · [default](../library/techniques/scorrimento-livelli-3d/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

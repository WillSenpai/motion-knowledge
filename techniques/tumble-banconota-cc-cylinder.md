---
id: motion-101
slug: tumble-banconota-cc-cylinder
name: Tumble 3D di banconota avvolta
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «tumble-banconota-cc-cylinder»)"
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
keywords: ["tumble","banconota","avvolta","cylinder","cc"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Tumble 3D di banconota avvolta

## Ricerca · tumble banconota avvolta cylinder cc

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-101`, categoria 3d. Una banconota ruota nello spazio sui tre assi (da 140° a -35°, -40°, -35°) mentre viaggia da sinistra a destra, con partenza veloce e coda lunga (picco di velocità a sinistra nel Graph Editor). Approssimata con una card 3D piana al posto del piano avvolto da CC Cylinder.

## 2. Obiettivo visivo
Un piano (banconota da 100 dollari) è avvolto in un cilindro con CC Cylinder e ruotato sui tre assi con keyframe e picco a sinistra, mentre scorre nello spazio: approssimabile con una card 3D che ruota su X, Y, Z.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Banconota capovolta sul lato sinistro, ruotata di 140° su X, Y e Z.
- Fine: Banconota a destra, inclinata di -35°/-40°/-35°, a riposo.

## 5. Riferimenti e provenienza
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=813s (13:33–15:41)
- How to Actually Create Viral Instagram Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=blCH-34Y6yo&t=1058s (17:38–19:05)
- The only Editing Style you need to Learn | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=d1FsMwbLVi4&t=375s (6:15–7:18)

In After Effects (dalla fonte):
- Scalare il biglietto, creare keyframe di rotazione con R e partire da una rotazione di circa 250 gradi
- Applicare F9 e nel Graph Editor creare un picco a sinistra
- Precomporre il livello e applicare CC Cylinder
- Precomporre di nuovo per evitare che l'effetto legga la camera e regolare scala e rotazione sui tre assi
- Pre-comporre il livello e applicare CC Cylinder
- Keyframe di Rotation su X, Y e Z
- Valore iniziale impostato a 140 (anche su Z)
- Valore finale: X -35, Y -40, Z -35
- Keyframe di Position per far viaggiare la banconota da sinistra a destra, con grafico a picco a sinistra
- Keyframe di Position e Rotation a circa 2 secondi

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `banconota` (shape, dentro `frame`)
- `cifra` (text, dentro `banconota`)

## 7. Principio di animazione
Un piano (banconota da 100 dollari) è avvolto in un cilindro con CC Cylinder e ruotato sui tre assi con keyframe e picco a sinistra, mentre scorre nello spazio: approssimabile con una card 3D che ruota su X, Y, Z.

## 8. Scomposizione temporale
Default: 60 fotogrammi a 30 fps (0-59).

## 9. Keyframe e trasformazioni
- `banconota.rotateX`: t=`0` → `rotazioneIniziale`; t=`1` → `rotazioneFinaleX` (`easing`)
- `banconota.rotateY`: t=`0` → `rotazioneIniziale`; t=`1` → `rotazioneFinaleY` (`easing`)
- `banconota.rotate`: t=`0` → `rotazioneIniziale`; t=`1` → `rotazioneFinaleZ` (`easing`)
- `banconota.translate`: t=`0` → [`xIniziale`, `0`]; t=`1` → [`xFinale`, `0`] (`easing`)

## 10. Curve di easing
- `easing`: power4.out (alternative: expo.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "100" | Cifra sulla banconota |
| `durationInFrames` | integer | 60 | Durata (fotogrammi) |
| `easing` | easing | "power4.out" | Easing |
| `rotazioneIniziale` | number | 140 | Rotazione iniziale su X, Y e Z (gradi) |
| `rotazioneFinaleX` | number | -35 | Rotazione finale X (gradi) |
| `rotazioneFinaleY` | number | -40 | Rotazione finale Y (gradi) |
| `rotazioneFinaleZ` | number | -35 | Rotazione finale Z (gradi) |
| `xIniziale` | number | -180 | Posizione X iniziale (px, sinistra) |
| `xFinale` | number | 180 | Posizione X finale (px, destra) |
| `larghezza` | number | 640 | Larghezza banconota (px) |
| `altezza` | number | 272 | Altezza banconota (px) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `coloreBanconota` | color | "#8db596" | Colore banconota |
| `coloreBordo` | color | "#2f5b3d" | Colore del bordo |
| `color` | color | "#1f4a2f" | Colore della cifra |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione cifra (px) |
| `background` | color | "#0d1511" | Sfondo |

## 13. Limitazioni tecniche
- Non modellato: CC Cylinder (l'avvolgimento del piano in un cilindro) e le precomposizioni che evitano la lettura della camera. È una card 3D piatta con bordo e cifra: l'effetto 'avvolto' non c'è.
- Valori dalla fonte: rotazione iniziale 140 anche su Z, finale X -35, Y -40, Z -35; un secondo tutorial parte da -360 (vedi test partenza-360). Il movimento da sinistra a destra è citato senza cifre: ±180 px stimati.
- Il picco di velocità a sinistra è reso con power4.out (arrivo con coda lunga); durata 60 fotogrammi (2 s, la fonte cita circa 2 secondi per i keyframe di Position e Rotation).
- Dimensioni, colori e cifra sono dimostrativi (stimati). Il retro della card mostra la cifra specchiata mentre ruota: voluto.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `tumble-banconota-cc-cylinder`, `tumble-banconota-cc-cylinder--partenza-360`, `tumble-banconota-cc-cylinder--viola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/tumble-banconota-cc-cylinder/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/tumble-banconota-cc-cylinder/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/tumble-banconota-cc-cylinder/previews/default/confronto.json)
- [confronto partenza-360](../library/techniques/tumble-banconota-cc-cylinder/previews/partenza-360/confronto.json)
- [confronto viola](../library/techniques/tumble-banconota-cc-cylinder/previews/viola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9994 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/tumble-banconota-cc-cylinder/previews/default/foglio.jpg) · [partenza-360](../library/techniques/tumble-banconota-cc-cylinder/previews/partenza-360/foglio.jpg) · [viola](../library/techniques/tumble-banconota-cc-cylinder/previews/viola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

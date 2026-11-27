---
id: motion-238
slug: lettere-quattro-direzioni-scie
name: Lettere da quattro direzioni con stiramento e scie
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «lettere-quattro-direzioni-scie»)"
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
keywords: ["lettere","quattro","direzioni","con","stiramento","scie","quattro direzioni","lettere separate","stirate","speed lines","dinamico","rimbalzo inerziale","jump","dynamic text"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Lettere da quattro direzioni con stiramento e scie

## Ricerca · lettere quattro direzioni con stiramento scie quattro direzioni lettere separate stirate speed lines dinamico rimbalzo inerziale jump dynamic text

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-238`, categoria testo. Quattro lettere, ognuna su un proprio livello: la prima entra da sinistra, l'ultima da destra, le due centrali dall'alto e dal basso stirate in verticale con anchor sul bordo opposto; tutte arrivano in 20 fotogrammi con un rimbalzo inerziale. Tratti bianchi si disegnano e si cancellano come scie di velocità.

## 2. Obiettivo visivo
Ogni lettera è un livello: la prima entra da sinistra, l'ultima da destra, quelle centrali dall'alto e dal basso arrivando stirate in verticale (anchor sul bordo opposto) e tornando al 100% in 20 frame con un rimbalzo inerziale; tratti bianchi (44 px) che si disegnano e si cancellano in 15 frame fanno da scie di velocità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere fuori quadro (le centrali stirate), scie non ancora disegnate.
- Fine: Parola composta al centro, scie scomparse.

## 5. Riferimenti e provenienza
- Dynamic Text Animation Tutorial in After Effects | Motion Graphics Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=hs5ikCOqCG0&t=0s (0:00–7:10)

In After Effects (dalla fonte):
- Una lettera per livello
- Anchor U in basso, M in alto
- Position da fuori schermo (4 direzioni) → posto a 20 f
- Scala Y U e M da molto stirata → 100
- Espressione inertial bounce (commento) su ogni proprietà
- F9, prima maniglia tutta a destra
- Linea stroke 44 px: trim Start/End 0 → 100 in 15 f, start +3-4 f, rotazione 180 per U
- Motion blur

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scie` (group, dentro `frame`)
- `svg-scia1` (svg, dentro `scie`)
- `scia1` (path, dentro `svg-scia1`)
- `svg-scia2` (svg, dentro `scie`)
- `scia2` (path, dentro `svg-scia2`)
- `svg-scia3` (svg, dentro `scie`)
- `scia3` (path, dentro `svg-scia3`)
- `svg-scia4` (svg, dentro `scie`)
- `scia4` (path, dentro `svg-scia4`)
- `l1` (text, dentro `frame`)
- `l2` (text, dentro `frame`)
- `l3` (text, dentro `frame`)
- `l4` (text, dentro `frame`)

## 7. Principio di animazione
Ogni lettera è un livello: la prima entra da sinistra, l'ultima da destra, quelle centrali dall'alto e dal basso arrivando stirate in verticale (anchor sul bordo opposto) e tornando al 100% in 20 frame con un rimbalzo inerziale; tratti bianchi (44 px) che si disegnano e si cancellano in 15 frame fanno da scie di velocità.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `l1.translate`: t=`0` → [`distanzaX`, `0`]; t=`0.45` → [`rimbalzo`, `0`] (`easing`); t=`0.69` → [`0`, `0`] (`sine.inOut`)
- `l2.translate`: t=`0` → [`0`, `distanzaY`]; t=`0.45` → [`0`, `rimbalzo`] (`easing`); t=`0.69` → [`0`, `0`] (`sine.inOut`)
- `l3.translate`: t=`0` → [`0`, `distanzaY`]; t=`0.45` → [`0`, `rimbalzo`] (`easing`); t=`0.69` → [`0`, `0`] (`sine.inOut`)
- `l4.translate`: t=`0` → [`distanzaX`, `0`]; t=`0.45` → [`rimbalzo`, `0`] (`easing`); t=`0.69` → [`0`, `0`] (`sine.inOut`)
- `l2.scaleY`: t=`0` → `stiramento`; t=`0.69` → `1` (`power2.inOut`)
- `l3.scaleY`: t=`0` → `stiramento`; t=`0.69` → `1` (`power2.inOut`)
- `scia1.trim`: t=`0` → [`0`, `0`]; t=`0.14` → [`0`, `0.45`] (`power1.in`); t=`0.52` → [`0.7`, `1`] (`linear`); t=`0.66` → [`1`, `1`] (`power1.out`)
- `scia2.trim`: t=`0` → [`0`, `0`]; t=`0.14` → [`0`, `0.45`] (`power1.in`); t=`0.52` → [`0.7`, `1`] (`linear`); t=`0.66` → [`1`, `1`] (`power1.out`)
- `scia3.trim`: t=`0` → [`0`, `0`]; t=`0.14` → [`0`, `0.45`] (`power1.in`); t=`0.52` → [`0.7`, `1`] (`linear`); t=`0.66` → [`1`, `1`] (`power1.out`)
- `scia4.trim`: t=`0` → [`0`, `0`]; t=`0.14` → [`0`, `0.45`] (`power1.in`); t=`0.52` → [`0.7`, `1`] (`linear`); t=`0.66` → [`1`, `1`] (`power1.out`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `lettera1` | string | "J" | Prima lettera (da sinistra) |
| `lettera2` | string | "U" | Seconda lettera (dall'alto) |
| `lettera3` | string | "M" | Terza lettera (dal basso) |
| `lettera4` | string | "P" | Quarta lettera (da destra) |
| `durationInFrames` | integer | 30 | Durata (fotogrammi; l'arrivo è al 69%) |
| `distanzaX` | number | 800 | Distanza di partenza orizzontale (px) |
| `distanzaY` | number | 1200 | Distanza di partenza verticale (px) |
| `stiramento` | number | 3 | Stiramento verticale iniziale (1 = nessuno) |
| `easing` | easing | "power3.out" | Curva di arrivo |
| `spessoreScia` | number | 44 | Spessore delle scie (px) |
| `coloreScia` | color | "#ffffff" | Colore delle scie |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#d9482b" | Sfondo |
| `rimbalzo` | number | 40 | Superamento del rimbalzo (px) |

## 13. Limitazioni tecniche
- L'espressione inertial bounce è approssimata con keyframe: arrivo, piccolo superamento in px indipendente dalla distanza e ritorno a riposo; lo stiramento rientra con power2.inOut (senza rimbalzo) per restare visibile durante il viaggio.
- Arrivo a 20 fotogrammi, scie da 15 fotogrammi con inizio ritardato di circa 4 e spessore 44 px vengono dal tutorial; distanze, stiramento, dimensione, colori e tracciati delle scie sono stimati.
- Le scie hanno posizione fissa, tarata sui default (Arial Black 220 px, quattro lettere): con altre dimensioni non seguono esattamente le lettere.
- Le lettere stirate usano l'anchor sul bordo del box del testo. Motion blur non modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `lettere-quattro-direzioni-scie`, `lettere-quattro-direzioni-scie--senza-rimbalzo`, `lettere-quattro-direzioni-scie--senza-scie`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/lettere-quattro-direzioni-scie/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/lettere-quattro-direzioni-scie/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/lettere-quattro-direzioni-scie/previews/default/confronto.json)
- [confronto senza-rimbalzo](../library/techniques/lettere-quattro-direzioni-scie/previews/senza-rimbalzo/confronto.json)
- [confronto senza-scie](../library/techniques/lettere-quattro-direzioni-scie/previews/senza-scie/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; J da sinistra, P da destra, U dall'alto e M dal basso stirate, scie bianche, assestamento) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/lettere-quattro-direzioni-scie/previews/default/foglio.jpg) · [senza-rimbalzo](../library/techniques/lettere-quattro-direzioni-scie/previews/senza-rimbalzo/foglio.jpg) · [senza-scie](../library/techniques/lettere-quattro-direzioni-scie/previews/senza-scie/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-013
slug: drop-shadow-morbida
name: Drop Shadow Morbida
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 27 video (voce di catalogo «drop-shadow-morbida»)"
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
keywords: ["drop","shadow","morbida","separazione"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Drop Shadow Morbida

## Ricerca · drop shadow morbida separazione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-013`, categoria effetto. Ombra di separazione con distanza 0 (o bassa), softness alta e opacità contenuta: un alone discreto attorno a una carta, un bottone o un logo che lo stacca dallo sfondo senza bordo netto. L'ombra cresce da zero all'entrata.

## 2. Obiettivo visivo
Ombra con distanza 0 (o molto bassa), softness alta (100-250) e opacità variabile (15-100%) che crea un alone discreto attorno a testo, bottoni, cornici o soggetti, staccandoli dallo sfondo senza bordo netto. Si può duplicare per rinforzarla o applicarla sopra il glow per non esserne influenzata.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Elemento senza ombra.
- Fine: Elemento con ombra morbida: distanza, softness e opacità dai parametri.

## 5. Riferimenti e provenienza
- Master Viral Apple Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=2qYGJ_xTGiQ&t=1027s (17:07–17:34)
- Master Realistic Edits in 10 Minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=3yMu6A5u4Kc&t=620s (10:20–10:41)
- Your Edits Look CHEAP? Watch This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=6NzEuOXCS10&t=887s (14:47–15:08)
- I created Apple Style Simple Animation (bart-vfx) — https://www.youtube.com/watch?v=8FdBtDnKlkg&t=30s (0:30–0:30)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=407s (6:47–7:08)
- Create Epic Smooth Animations That Grab Attention (bart-vfx) — https://www.youtube.com/watch?v=LgWP29N54e0&t=231s (3:51–3:51)

In After Effects (dalla fonte):
- Drop Shadow sul frame: opacity 15%, distance 0, softness 250
- Effetto copiato e incollato sul cuore in alto
- Solido di sfondo (BG) in fondo alla composizione con il colore esadecimale
- Drop Shadow sul livello del personaggio, distanza 100, softness 150
- Opacità leggermente aumentata
- Applicare l'effetto Drop Shadow al livello del bottone
- Impostare Opacity dell'ombra a 20%
- Impostare Distance a 0
- Impostare Softness a 150 (per il logo a 250 per un'ombra piu' diffusa)
- Copiare l'effetto e incollarlo sulle immagini e sul badge per uniformare la separazione

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `carta` (shape, dentro `frame`)

## 7. Principio di animazione
Ombra con distanza 0 (o molto bassa), softness alta (100-250) e opacità variabile (15-100%) che crea un alone discreto attorno a testo, bottoni, cornici o soggetti, staccandoli dallo sfondo senza bordo netto. Si può duplicare per rinforzarla o applicarla sopra il glow per non esserne influenzata.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `carta.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `distanza`, `softness`, `opacita`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing della crescita dell'ombra |
| `opacita` | number | 20 | Opacità dell'ombra (%) |
| `distanza` | number | 0 | Distanza (px, verso il basso: direzione 180°) |
| `softness` | number | 150 | Softness (px) |
| `shadowColor` | color | "#000000" | Colore dell'ombra |
| `larghezza` | number | 700 | Larghezza dell'elemento (px) |
| `altezza` | number | 380 | Altezza dell'elemento (px) |
| `raggio` | number | 60 | Raggio degli angoli (px) |
| `color` | color | "#f4efe6" | Colore dell'elemento |
| `background` | color | "#cfc8bc" | Sfondo |

## 13. Limitazioni tecniche
- drop-shadow CSS con sfocatura in px. La softness di After Effects non ha una conversione esatta: qui è 1:1 in pixel («valore stimato»).
- Per rinforzare l'ombra Bart la duplica: si ottiene alzando l'opacità o usando due istanze della tecnica.
- Sfondo chiaro di default: un'ombra nera al 20% su fondo scuro non si vede.
- Valori di Bart: distanza 0, softness 150 (250 per il logo), opacità 20% (15-100%). L'elemento dimostrativo (carta 700x380) è una scelta stimata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `drop-shadow-morbida`, `drop-shadow-morbida--logo-diffusa`, `drop-shadow-morbida--personaggio`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/drop-shadow-morbida/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/drop-shadow-morbida/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/drop-shadow-morbida/previews/default/confronto.json)
- [confronto logo-diffusa](../library/techniques/drop-shadow-morbida/previews/logo-diffusa/confronto.json)
- [confronto personaggio](../library/techniques/drop-shadow-morbida/previews/personaggio/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9989 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (lotto 1 (20/11/2026): fogli guardati dopo la correzione dell'ordine dei livelli; light-sweep-bordo ha un bordo luminoso poco contrastato) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/drop-shadow-morbida/previews/default/foglio.jpg) · [logo-diffusa](../library/techniques/drop-shadow-morbida/previews/logo-diffusa/foglio.jpg) · [personaggio](../library/techniques/drop-shadow-morbida/previews/personaggio/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

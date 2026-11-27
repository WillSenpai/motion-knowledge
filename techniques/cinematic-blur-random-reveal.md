---
id: motion-229
slug: cinematic-blur-random-reveal
name: Titolo cinematografico: sfocatura e scala in ordine casuale
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 4 video (voce di catalogo «cinematic-blur-random-reveal»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - tracking-collapse-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["titolo","cinematografico","sfocatura","scala","ordine","casuale","cinematic","blur","random","reveal","messa a fuoco","lettere","ordine casuale","random order","evaporate","trailer"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Titolo cinematografico: sfocatura e scala in ordine casuale

## Ricerca · titolo cinematografico sfocatura scala ordine casuale cinematic blur random reveal messa a fuoco lettere ordine casuale random order evaporate trailer

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-229`, categoria testo. Le lettere partono sfocate, ingrandite e trasparenti e si mettono a fuoco in ordine casuale (Randomize Order) in circa 2 s, mentre un secondo animatore allarga lentamente il tracking per 3 s. La stessa idea invertita dà Evaporate Out.

## 2. Obiettivo visivo
Animatore blur 100-200, scala 150% e opacità 0 a rampa in 1-2 s (Ease High 0, Ease Low 0/50) con Randomize Order: le lettere si mettono a fuoco e si rimpiccioliscono a caso; un secondo animatore porta il tracking da 0 a 5-10 in 3 s per una lenta espansione. Preset Evaporate invertito: stessa idea.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Lettere invisibili, sfocate e al 150%.
- Fine: Testo nitido a scala 100%, tracking allargato.

## 5. Riferimenti e provenienza
- Cinematic Text Tutorial in After Effects | Cinematic Blur Effect | Text Animation (smertimba-testi) — https://www.youtube.com/watch?v=3eZI6E2jApw&t=0s (0:00–1:40)
- 5 Title Animations in After Effects | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=50jjngdM1Eo&t=140s (2:20–3:15)
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=330s (5:30–6:00)
- 5 BEST TEXT ANIMATION PRESETS in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=OknCLOVI9RY&t=90s (1:30–2:05)

In After Effects (dalla fonte):
- Animate > Blur, Add Opacity, Add Scale
- Scale 150, Blur 100, Opacity 0
- Offset -100% → 100% in 2 s
- Ramp Up, Ease High 0, Ease Low 50%, Randomize Order
- Animator 2 Tracking 0 → 5-10 in 3 s
- Animate > Blur 150, Add Opacity 0
- Offset -100 → 100% in 1 s, Ramp Up
- Ease High 0, Ease Low -50, Randomize Order
- Blur 200, opacity 0
- Offset -100 → 100%

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Animatore blur 100-200, scala 150% e opacità 0 a rampa in 1-2 s (Ease High 0, Ease Low 0/50) con Randomize Order: le lettere si mettono a fuoco e si rimpiccioliscono a caso; un secondo animatore porta il tracking da 0 a 5-10 in 3 s per una lenta espansione. Preset Evaporate invertito: stessa idea.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `chars.blur` (stagger): t=`0` → `sfocatura`; t=`quotaRivelazione` → `0` (`easing`)
- `chars.scale` (stagger): t=`0` → `scalaIniziale`; t=`quotaRivelazione` → `1` (`easing`)
- `chars.opacity` (stagger): t=`0` → `0`; t=`quotaRivelazione` → `1` (`easing`)
- `chars.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `0`] (`linear`)

## 10. Curve di easing
- `easing`: power3.out (alternative: expo.out, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CINEMATIC" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `staggerFrames` | integer | 4 | Ritardo tra lettere (fotogrammi) |
| `seme` | integer | 7 | Seme dell'ordine casuale |
| `sfocatura` | number | 100 | Sfocatura iniziale (px) |
| `scalaIniziale` | number | 1.5 | Scala iniziale (1.5 = 150%) |
| `quotaRivelazione` | number | 0.5 | Quota della finestra di ogni lettera usata per rivelarsi |
| `tracking` | number | 8 | Espansione finale del tracking (px per lettera) |
| `easing` | easing | "power3.out" | Curva della rivelazione (Ramp Up) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 130 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- blur CSS (deviazione standard) non coincide con Blurriness di After Effects: 100 px è il valore basso dell'intervallo citato (100-200).
- Stagger (4 fotogrammi), quotaRivelazione (0,5), seme, curva power3.out (resa di Ramp Up, Ease High 0 / Low 50) e dimensione sono stime; il tracking 8 px per lettera interpreta il valore 5-10 come pixel (in After Effects è in millesimi di em, quindi più piccolo).
- L'uscita (Evaporate Out) non è inclusa in questa spec.
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `cinematic-blur-random-reveal`, `cinematic-blur-random-reveal--sfocatura-forte`, `cinematic-blur-random-reveal--tracking-ampio`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/cinematic-blur-random-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/cinematic-blur-random-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[tracking-collapse-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/cinematic-blur-random-reveal/previews/default/confronto.json)
- [confronto sfocatura-forte](../library/techniques/cinematic-blur-random-reveal/previews/sfocatura-forte/confronto.json)
- [confronto tracking-ampio](../library/techniques/cinematic-blur-random-reveal/previews/tracking-ampio/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9989 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; lettere sfocate e grandi che si mettono a fuoco in ordine casuale, i due motori coincidono) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/cinematic-blur-random-reveal/previews/default/foglio.jpg) · [sfocatura-forte](../library/techniques/cinematic-blur-random-reveal/previews/sfocatura-forte/foglio.jpg) · [tracking-ampio](../library/techniques/cinematic-blur-random-reveal/previews/tracking-ampio/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

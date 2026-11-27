---
id: motion-248
slug: titolo-trailer-cinematografico
name: Titolo da trailer: tracking che si stringe, riflessi e volo in Z
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «titolo-trailer-cinematografico»)"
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
keywords: ["titolo","trailer","tracking","che","stringe","riflessi","volo","cinematografico","flare","barre nere","epico","film"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Titolo da trailer: tracking che si stringe, riflessi e volo in Z

## Ricerca · titolo trailer tracking che stringe riflessi volo cinematografico flare barre nere epico film

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-248`, categoria testo. Titolo cinematografico: arriva dal fondo (Z -3000 → 0) con lunga frenata mentre il tracking largo si stringe lentamente; dentro le lettere scorrono riflessi metallici sfumati, poi si accendono un bagliore lente in screen, nebbia, barre nere, tinta blu e grana.

## 2. Obiettivo visivo
Tracking da 100 (lettere ai bordi) a 0 in 6 s; dentro il testo scorre una mappa di riflessi sfocata con rilievo (CC Glass); il titolo arriva da Z -3000 a 0 in 2 s con frenata lunga e motion blur; poi un flare in Screen al 75%, nebbia al 30%, barre nere (CC Jaws), curve a S con blu, grana 2%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Titolo lontano e piccolo, lettere spaziate, nessun bagliore lente.
- Fine: Titolo in primo piano con spaziatura naturale, riflessi scorsi, bagliore lente acceso.

## 5. Riferimenti e provenienza
- Cinematic Trailer Title Animation Tutorial in After Effects | No Plugins (smertimba-testi) — https://www.youtube.com/watch?v=P_8z8_wO2y8&t=0s (0:00–7:40)

In After Effects (dalla fonte):
- Tracking 100 → 0 in 6 s, F9
- Mappa: Motion Tile (Tile Center X → 3000) + Gaussian 25, track matte alpha del testo
- CC Glass (bump = alpha testo, softness 20, height -50, displacement -200, light 250 point)
- CC Blobbylize (softness 10, cut away 5)
- Curves più luminoso
- Precomp 3D: Z -3000 → 0 in 2 s, maniglie a sinistra, motion blur
- Lens flare Screen 0 → 75% da 2 s, nebbia Screen 30%
- CC Jaws height 0, completion 75
- Curves S + blu, Noise 2% non colorato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fxGrana` (filter, dentro `frame`)
- `volo` (group, dentro `frame`)
- `fondoTitolo` (shape, dentro `volo`)
- `lettere` (text-split, dentro `volo`)
- `riflessi` (shape, dentro `volo`)
- `nebbia` (shape, dentro `frame`)
- `lente` (shape, dentro `frame`)
- `blu` (shape, dentro `frame`)
- `grana` (shape, dentro `frame`)
- `barraAlta` (shape, dentro `frame`)
- `barraBassa` (shape, dentro `frame`)

## 7. Principio di animazione
Tracking da 100 (lettere ai bordi) a 0 in 6 s; dentro il testo scorre una mappa di riflessi sfocata con rilievo (CC Glass); il titolo arriva da Z -3000 a 0 in 2 s con frenata lunga e motion blur; poi un flare in Screen al 75%, nebbia al 30%, barre nere (CC Jaws), curve a S con blu, grana 2%.

## 8. Scomposizione temporale
Default: 180 fotogrammi a 30 fps (0-179).

## 9. Keyframe e trasformazioni
- `volo.translateZ`: t=`0` → `zInizio`; t=`0.33` → `0` (`easingVolo`)
- `lettere.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `0`] (`easingTracking`)
- `riflessi.bgPos`: t=`0` → [`0`, `50`]; t=`1` → [`100`, `50`]
- `lente.opacity`: t=`0.33` → `0`; t=`0.55` → `flare` (`power2.inOut`)
- `grana.opacity`: t=`0` → `rumore`; t=`1` → `rumore`
- `fxGrana.seed`: t=`0` → `1`; t=`1` → `durationInFrames`

## 10. Curve di easing
- `easingVolo`: expo.out (alternative: power4.out, power3.out)
- `easingTracking`: power2.inOut (alternative: sine.inOut, power2.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ORIGINI" | Titolo |
| `durationInFrames` | integer | 180 | Durata (fotogrammi) |
| `allargamento` | number | 60 | Tracking iniziale (px per lettera dal centro) |
| `zInizio` | number | 3000 | Distanza di partenza in Z (px) |
| `prospettiva` | number | 1400 | Prospettiva (px) |
| `easingVolo` | easing | "expo.out" | Easing del volo in Z |
| `easingTracking` | easing | "power2.inOut" | Easing del tracking |
| `riflessoScuro` | color | "#5d6470" | Riflesso: tono scuro |
| `riflessoChiaro` | color | "#ffffff" | Riflesso: tono chiaro |
| `riflessoCaldo` | color | "#d9b98a" | Riflesso: tono caldo |
| `flare` | number | 0.75 | Opacità del bagliore lente |
| `coloreFlare` | color | "#ffd9a0" | Colore del bagliore lente |
| `nebbia` | number | 0.3 | Opacità della nebbia |
| `tinta` | color | "#1b4a8a" | Tinta blu (soft light) |
| `barre` | number | 12.5 | Altezza di ogni barra nera (% del quadro) |
| `rumore` | number | 2 | Grana (%) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 120 | Dimensione (px) |

## 13. Limitazioni tecniche
- CC Glass e CC Blobbylize (rilievo e deformazione dei riflessi) non sono modellati: i riflessi sono un gradiente a bande che scorre, moltiplicato sul testo bianco.
- Lo sfondo è fisso nero: il metodo con fusione multiply richiede testo bianco su nero.
- Motion blur del volo non modellato; Curves a S e tinta blu approssimate con un velo in soft light.
- CC Jaws (height 0, completion 75) reso con due barre nere statiche al 12,5% ciascuna (stima).
- Tracking 100 → 0 tradotto in step di 60 px per lettera (stima); prospettiva, forma di nebbia e bagliore lente e istante di picco sono stime. Con titoli lunghi ridurre dimensione o allargamento.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `titolo-trailer-cinematografico`, `titolo-trailer-cinematografico--dorato`, `titolo-trailer-cinematografico--teaser-breve`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/titolo-trailer-cinematografico/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/titolo-trailer-cinematografico/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/titolo-trailer-cinematografico/previews/default/confronto.json)
- [confronto dorato](../library/techniques/titolo-trailer-cinematografico/previews/dorato/confronto.json)
- [confronto teaser-breve](../library/techniques/titolo-trailer-cinematografico/previews/teaser-breve/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9886 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio guardato; tracking che si stringe con riflesso nel testo e flare finale; SSIM 0,989-0,991 (bagliori e gradienti), sotto soglia) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/titolo-trailer-cinematografico/previews/default/foglio.jpg) · [dorato](../library/techniques/titolo-trailer-cinematografico/previews/dorato/foglio.jpg) · [teaser-breve](../library/techniques/titolo-trailer-cinematografico/previews/teaser-breve/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

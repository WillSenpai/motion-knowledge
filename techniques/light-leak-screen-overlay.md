---
id: motion-069
slug: light-leak-screen-overlay
name: Light leak / film burn in Screen
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «light-leak-screen-overlay»)"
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
keywords: ["light","leak","film","burn","screen","overlay"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Light leak / film burn in Screen

## Ricerca · light leak film burn screen overlay

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-069`, categoria effetto. Un overlay di luce calda (light leak, film burn, flash) in fusione Screen copre per pochi fotogrammi la scena: il nero sparisce, la luce si somma e nasconde il punto di taglio. L'opacità sale in fretta al picco e scende; la luce scorre di lato. Senza file la luce è procedurale (gradienti radiali caldi); con un file reale in «immagine» si usa il vero light leak.

## 2. Obiettivo visivo
Un overlay di luce calda (light leak, film burn o flash HD) in blend Screen copre brevemente il frame: il nero sparisce e la luce si somma, nascondendo il punto di taglio. Si usa corto (pochi frame, a volte tagliato a metà per velocizzarlo) sul cambio scena o sull'attacco dell'intro.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena pulita, luce invisibile (opacità 0).
- Fine: Luce uscita: scena pulita; al picco la luce calda copre il quadro in Screen.

## 5. Riferimenti e provenienza
- 3 Editing Tricks to Stand Out on Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=-U2IxcHq16w&t=320s (5:20–6:02)
- This Editing Method Makes Any Reel Look Premium (bart-vfx) — https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=595s (9:55–10:16)
- How I Edited 3D Smooth Animation in After Effects (bart-vfx) — https://www.youtube.com/watch?v=8GgQYioIewc&t=510s (8:30–8:51)
- 12 FPS for 3D Editing is Epic (Part 2 of Recreating Intro) (bart-vfx) — https://www.youtube.com/watch?v=m59_0u0J7Kc&t=456s (7:36–7:57)
- Steal my Viral 3D Editing Tricks (bart-vfx) — https://www.youtube.com/watch?v=yh-qxpzAE7s&t=707s (11:47–12:29)

In After Effects (dalla fonte):
- Inserire un light leak (detto: 'light leak long', dal pack dell'autore) sopra il video
- Modalita di fusione del layer: Screen
- Posizionarlo sopra la testa o dove serve
- Pro Edit Pack, categoria Light Leaks HD, versione long
- Trascinare il light leak sulla timeline
- Modalita: Screen
- Posizionarlo all'inizio, quando lo schermo e coperto
- Aggiungere una film burn dalla libreria Credit Pack in HD
- Impostare la modalita' di fusione del livello su Screen
- Tagliare la film burn con Ctrl+Shift+D e spostare la parte utile all'inizio

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `sfondoScena` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `leak` (image, dentro `scena`)

## 7. Principio di animazione
Un overlay di luce calda (light leak, film burn o flash HD) in blend Screen copre brevemente il frame: il nero sparisce e la luce si somma, nascondendo il punto di taglio. Si usa corto (pochi frame, a volte tagliato a metà per velocizzarlo) sul cambio scena o sull'attacco dell'intro.

## 8. Scomposizione temporale
Default: 12 fotogrammi a 30 fps (0-11).

## 9. Keyframe e trasformazioni
- `leak.opacity`: t=`0` → `0`; t=`picco` → `intensita` (`easingIn`); t=`1` → `0` (`easingOut`)
- `leak.translate`: t=`0` → [`scorrimento`, `0`]; t=`1` → [`scorrimento`, `0`] (`easingMoto`)

## 10. Curve di easing
- `easingIn`: expo.out (alternative: power4.out, power2.out)
- `easingOut`: power3.in (alternative: power2.in, sine.in)
- `easingMoto`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "CUT" | Testo |
| `durationInFrames` | integer | 12 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `immagine` | string | "" | Light leak: file o URL (vuoto = luce procedurale) |
| `modalita` | enum | "screen" | Fusione |
| `intensita` | number | 1 | Opacità al picco (0-1) |
| `picco` | number | 0.4 | Momento del picco (0-1 della durata) |
| `scorrimento` | number | 260 | Scorrimento laterale della luce (px) |
| `tonalita` | number | 0 | Rotazione di tonalità della luce (gradi; 0 = arancio caldo) |
| `easingIn` | easing | "expo.out" | Easing dell'arrivo |
| `easingOut` | easing | "power3.in" | Easing dell'uscita |
| `easingMoto` | easing | "power2.inOut" | Easing dello scorrimento |
| `coloreScena1` | color | "#1a2a4a" | Scena (alto) |
| `coloreScena2` | color | "#07090f" | Scena (basso) |

## 13. Limitazioni tecniche
- Light leak, film burn e flash HD del Pro Edit Pack / Credit Pack sono video proprietari: non inclusi. Senza file il livello usa gradienti radiali caldi (arancio con nucleo giallo, colori fissi; «tonalita» ruota il colore). Con un file reale in «immagine» si ottiene il vero light leak.
- Stimati: durata di 12 fotogrammi (Bart: «pochi frame», a volte il leak è tagliato a metà per velocizzarlo), picco al 40%, scorrimento laterale di 260 px, easing in expo.out / out power3.in. Nessun valore numerico è dato nel tutorial per questi.
- Exposure master 8 (poi 0,2-0,3, detto con incertezza) è un controllo dell'effetto del pacchetto, non modellato: l'intensità si regola con l'opacità del picco.
- Add di After Effects = mix-blend-mode plus-lighter. Il leak è più grande del quadro (1500×2300 px) per poter scorrere senza mostrare i bordi.
- Il taglio nascosto è la scena stessa (qui statica): in una produzione il leak va messo sopra due clip e il picco sul punto di taglio. L'estensione del keyframe («estendere il keyframe per coprire il taglio») si ottiene allungando la durata.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `light-leak-screen-overlay`, `light-leak-screen-overlay--film-burn-lungo-add`, `light-leak-screen-overlay--flash-corto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/light-leak-screen-overlay/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/light-leak-screen-overlay/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/light-leak-screen-overlay/previews/default/confronto.json)
- [confronto film-burn-lungo-add](../library/techniques/light-leak-screen-overlay/previews/film-burn-lungo-add/confronto.json)
- [confronto flash-corto](../library/techniques/light-leak-screen-overlay/previews/flash-corto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9899 · 16 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/light-leak-screen-overlay/previews/default/foglio.jpg) · [film-burn-lungo-add](../library/techniques/light-leak-screen-overlay/previews/film-burn-lungo-add/foglio.jpg) · [flash-corto](../library/techniques/light-leak-screen-overlay/previews/flash-corto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-205
slug: echo-scia-copie
name: Echo: scia di copie
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «echo-scia-copie»)"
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
keywords: ["echo","scia","copie"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Echo: scia di copie

## Ricerca · echo scia copie

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-205`, categoria effetto. L'effetto Echo di After Effects: copie del testo sfasate nel tempo (ritardo negativo, fino a 17 echi, operatore Maximum) inseguono il testo che entra dal basso con una curva a picco. Ogni copia parte qualche fotogramma dopo la precedente e ha un'opacità via via minore: la scia si attenua e sostituisce il motion blur. Le copie si fondono con mix-blend-mode lighten (= operatore Maximum).

## 2. Obiettivo visivo
L'effetto Echo ripete copie sfasate nel tempo (ritardo negativo, 1-10 copie, operatore massimo) dietro linee o testo che si muove: scia che si attenua e sostituisce il motion blur.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo invisibile (opacità 0), spostato di `distanza` px dal lato scelto.
- Fine: Tutte le copie sovrapposte al centro: si vede il testo pieno (la copia 0, opacità 1); le altre, più deboli, sono nascoste sotto.

## 5. Riferimenti e provenienza
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=584s (9:44–10:24)
- Use This Animation to Gain Attention on Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=WsZ2mgLG1t8&t=45s (0:45–1:29)
- 3 Editing Tricks to Hook Viewers (bart-vfx) — https://www.youtube.com/watch?v=tHhk8QhImQA&t=20s (0:20–1:33)

In After Effects (dalla fonte):
- Selezionare le forme, colore impostato dalla palette
- Applicare Echo, numero di echi a 1 come base e poi a 10
- Echo operator su Maximum
- Intensità iniziale abbassata per un effetto più sottile
- Deep Glow come ultimo passaggio, con i keyframe di timing allungati per avere più tempo di visualizzazione
- Applica l'effetto Echo al testo
- Echo Time su valore negativo, così le copie sono ritardate
- Numero di echi: 15, poi 17
- Opzionale: keyframe di opacità per una dissolvenza in entrata
- Type tool, testo master, ricentrato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `echo` (repeater, dentro `frame`)

## 7. Principio di animazione
L'effetto Echo ripete copie sfasate nel tempo (ritardo negativo, 1-10 copie, operatore massimo) dietro linee o testo che si muove: scia che si attenua e sostituisce il motion blur.

## 8. Scomposizione temporale
Default: 72 fotogrammi a 30 fps (0-71).

## 9. Keyframe e trasformazioni
- `echo.translate` (stagger): t=`0` → `distanza`; t=`1` → [`0`, `0`] (`easing`)
- `echo.opacity` (stagger): t=`0` → `0`; t=`0.2` → `1` (`power2.out`); t=`1` → `1`

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "ECHO" | Testo |
| `durationInFrames` | integer | 72 | Durata totale (fotogrammi; la copia principale si muove per durata − ritardo × (echi − 1)) |
| `echi` | integer | 17 | Numero di echi (copie) |
| `ritardo` | integer | 1 | Ritardo tra un'eco e la successiva (fotogrammi interi; Echo Time negativo) |
| `distanza` | number | 520 | Distanza di partenza (px) |
| `direzione` | enum | "up" | Da dove arriva il testo (up = sale dal basso) |
| `passoOpacita` | number | -0.05 | Opacità persa a ogni eco (intensità iniziale più bassa = scia più sottile) |
| `easing` | easing | "expo.out" | Easing dell'arrivo (picco a sinistra) |
| `color` | color | "#f4efe6" | Colore del testo e delle copie |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Echo Time del tutorial: −0,00633 s (0,19 fotogrammi a 30 fps) con 10 echi; sul testo 15-17 echi (il tempo non è citato). Il motore lavora a fotogrammi interi: il ritardo minimo è 1 fotogramma per eco (più marcato dell'originale), parametro `ritardo`.
- Con `stagger` ogni copia ha una finestra di durata − ritardo × (echi − 1) fotogrammi: tutte si muovono alla stessa velocità, la copia i parte `ritardo × i` fotogrammi dopo la 0. La copia 0 (davanti, opacità 1) arriva per prima.
- Echo operator Maximum = mix-blend-mode lighten: dove si sovrappongono vince il pixel più chiaro (l'ultima copia sta sopra nel documento, ma non copre la copia 0).
- L'opacità delle copie scende di `passoOpacita` a ogni eco (stima: nell'originale è la «intensità iniziale» dell'effetto, abbassata per una scia più sottile). Il valore minimo è 0.
- Non modellati: Deep Glow finale, motion blur, Echo sulle linee/forme con il preset ritardato (con le forme si usa la stessa traccia di translate sul repeater), keyframe di timing allungati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `echo-scia-copie`, `echo-scia-copie--dieci-echi`, `echo-scia-copie--scia-lunga-da-destra`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/echo-scia-copie/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/echo-scia-copie/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/echo-scia-copie/previews/default/confronto.json)
- [confronto dieci-echi](../library/techniques/echo-scia-copie/previews/dieci-echi/confronto.json)
- [confronto scia-lunga-da-destra](../library/techniques/echo-scia-copie/previews/scia-lunga-da-destra/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9947 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/echo-scia-copie/previews/default/foglio.jpg) · [dieci-echi](../library/techniques/echo-scia-copie/previews/dieci-echi/foglio.jpg) · [scia-lunga-da-destra](../library/techniques/echo-scia-copie/previews/scia-lunga-da-destra/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

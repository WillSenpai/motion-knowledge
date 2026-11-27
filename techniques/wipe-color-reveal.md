---
id: motion-007
slug: wipe-color-reveal
name: Wipe Color Reveal
category: transition
difficulty: beginner
version: 1.0.0
source_type: original
source_reference: "Originale: reveal a tendina con cambio di colore, comune nelle transizioni UI (da collegare ai video nel catalogo)."
source_license: tecnica ricostruita; nessun materiale della fonte incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related:
  - masked-text-reveal
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["tendina","wipe","reveal","rivelazione","colore","maschera","pannello","transizione","clip","color"]
tags: [motion-design, after-effects-inspired, transition]
generated_by: genera-note
updated: 2026-11-27
---
# Wipe Color Reveal

## Ricerca · tendina wipe reveal rivelazione colore maschera pannello transizione clip color

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-007`, categoria transition. Un pannello si rivela con una tendina rettangolare (maschera che scorre da un lato) e, a rivelazione quasi finita, cambia colore. In After Effects: maschera rettangolare animata (o Linear Wipe a piuma 0) più Fill con colore animato.

## 2. Obiettivo visivo
Una tendina rettangolare scopre il pannello da un lato con un easing in entrambi i versi; a rivelazione quasi finita il colore del pannello cambia, segnando il passaggio di stato.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Pannello interamente coperto dalla tendina, colore iniziale.
- Fine: Pannello scoperto, colore finale.

## 5. Riferimenti e provenienza
Originale: reveal a tendina con cambio di colore, comune nelle transizioni UI (da collegare ai video nel catalogo).

In After Effects (dalla fonte):
- Maschera rettangolare animata (o Linear Wipe con piuma 0)
- Easy Ease all'80% sulla maschera
- Fill con colore animato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `pannello` (shape, dentro `frame`)

## 7. Principio di animazione
Una tendina rettangolare scopre il pannello da un lato con un easing in entrambi i versi; a rivelazione quasi finita il colore del pannello cambia, segnando il passaggio di stato.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `pannello.clip`: t=`0` → `direzione` (per opzione); t=`quotaTendina` → [`0`, `0`, `0`, `0`] (`easing`)
- `pannello.opacity`: t=`0` → `0`; t=`0.04` → `1`
- `pannello.background`: t=`0` → `coloreIniziale`; t=`0.55` → `coloreIniziale`; t=`1` → `coloreFinale` (`power2.inOut`)

## 10. Curve di easing
- `easing`: power3.inOut (alternative: power4.inOut, expo.inOut, cubic-bezier(0.8, 0, 0.2, 1)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `direzione` | enum | "da-sinistra" | Da dove parte la tendina |
| `easing` | easing | "power3.inOut" | Easing della tendina |
| `quotaTendina` | number | 0.7 | Quota della durata occupata dalla tendina |
| `coloreIniziale` | color | "#d97757" | Colore iniziale |
| `coloreFinale` | color | "#f4efe6" | Colore finale |
| `width` | number | 860 | Larghezza (px) |
| `height` | number | 520 | Altezza (px) |
| `raggio` | number | 28 | Raggio degli angoli (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il colore si interpola in RGB lineare, come in GSAP: i due motori danno lo stesso colore a ogni fotogramma.
- Opacità 0 al fotogramma 0: con il ritaglio al 100% Chrome lasciava visibile una linea sottile del bordo arrotondato (in entrambi i motori).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `wipe-color-reveal`, `wipe-color-reveal--dal-basso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/wipe-color-reveal/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/wipe-color-reveal/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### RELATED_TO
- [[masked-text-reveal]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto dal-basso](../library/techniques/wipe-color-reveal/previews/dal-basso/confronto.json)
- [confronto default](../library/techniques/wipe-color-reveal/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 1 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9996 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio dal-basso: tendina e colore identici nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [dal-basso](../library/techniques/wipe-color-reveal/previews/dal-basso/foglio.jpg) · [default](../library/techniques/wipe-color-reveal/previews/default/foglio.jpg)

## 19. Problemi noti
- Corretto: al fotogramma 0 restava visibile una linea sottile del bordo arrotondato (ritaglio al 100%), in entrambi i motori. Ora l'opacità parte da 0.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

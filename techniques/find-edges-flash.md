---
id: motion-142
slug: find-edges-flash
name: Flash Find Edges
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «find-edges-flash»)"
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
keywords: ["flash","find","edges"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Flash Find Edges

## Ricerca · flash find edges

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-142`, categoria effetto. Find Edges mescolato all'originale: il valore «Blend with Original» scatta a 100% per un fotogramma (un fotogramma dopo, torna a 0) e l'immagine alterna per un istante la versione a soli contorni. Qui i contorni sono una copia del contenuto disegnata solo con linee, sovrapposta e con opacità a scatti; i due keyframe sono copiati per ripetere il flash. Un'ombra morbida a distanza 0 dà alone ai contorni.

## 2. Obiettivo visivo
Find Edges mescolato all'originale con Blend with Original che scatta a 100% per un fotogramma alterna immagine e contorni in un flash.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Immagine originale, nessun contorno.
- Fine: Immagine originale: i flash sono finiti (due scatti di un fotogramma ai fotogrammi 7 e 13).

## 5. Riferimenti e provenienza
- The Editing Style Every Editor Should Learn | After Effects (bart-vfx) — https://www.youtube.com/watch?v=579g9MPOkBs&t=881s (14:41–15:54)
- This Editing Niche is Underrated | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=499s (8:19–8:39)

In After Effects (dalla fonte):
- Find Edges sul soggetto
- Keyframe su Blend with the original; un frame dopo 100%
- Copia e incolla dei due keyframe per il flash
- Drop shadow: opacità 100%, distance 0, softness 150
- Find Edges sul layer del soggetto
- Keyframe su Blend with the original, poi un fotogramma dopo valore 100%
- Copia e incolla dei due keyframe per ripetere il flash

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `scenaFondo` (shape, dentro `scena`)
- `scenaCerchio` (shape, dentro `scena`)
- `scenaTesto` (text, dentro `scena`)
- `contorni` (group, dentro `frame`)
- `contorniFondo` (shape, dentro `contorni`)
- `contorniCerchio` (shape, dentro `contorni`)
- `contorniTesto` (text, dentro `contorni`)

## 7. Principio di animazione
Find Edges mescolato all'originale con Blend with Original che scatta a 100% per un fotogramma alterna immagine e contorni in un flash.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `contorni.opacity`: t=`0` → `0`; t=`0.26087` → `0`; t=`0.304348` → `blend`; t=`0.347826` → `0`; t=`0.521739` → `0`; t=`0.565217` → `blend`; t=`0.608696` → `0`; t=`1` → `0`

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "EDGES" | Testo del soggetto |
| `durationInFrames` | integer | 24 | Durata (fotogrammi: fissa, 2 flash di 1 fotogramma) |
| `blend` | number | 100 | Blend with Original al picco (%) |
| `spessore` | number | 3 | Spessore dei contorni (px) |
| `coloreContorno` | color | "#ffffff" | Colore dei contorni |
| `coloreFondoContorni` | color | "#0a0a12" | Sfondo della versione a contorni |
| `ombraMorbidezza` | number | 40 | Morbidezza dell'ombra dei contorni (px) |
| `coloreOmbra` | color | "#00000099" | Colore dell'ombra |
| `coloreChiaro` | color | "#e9b07a" | Soggetto: colore chiaro |
| `coloreScuro` | color | "#243b6b" | Soggetto: colore scuro |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Find Edges non esiste come filtro nei due motori (primitive disponibili: directional-blur, displace, grain, chromatic). I contorni sono ricostruiti disegnando a mano le linee degli elementi (testo con -webkit-text-stroke, cerchio con bordo): per un altro soggetto va duplicato il contenuto in versione a linee dentro il gruppo «contorni».
- Valori dal tutorial: Blend with Original 100% per un fotogramma, sfasamento di 1 fotogramma, Drop Shadow opacità 100%, distance 0, softness 150. La morbidezza di 150 è stimata a 40 px su un quadro 1080x1920; il colore dell'ombra nero a 60% è stimato.
- La posizione dei due flash (fotogrammi 7 e 13) non è nel tutorial ed è stimata.
- La durata è fissa a 24 fotogrammi perché ogni flash deve occupare esattamente un fotogramma.
- Salita e discesa durano un fotogramma ciascuna (0 → picco → 0), come i due keyframe a un fotogramma di distanza del tutorial.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `find-edges-flash`, `find-edges-flash--spesso`, `find-edges-flash--tenue`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/find-edges-flash/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/find-edges-flash/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/find-edges-flash/previews/default/confronto.json)
- [confronto spesso](../library/techniques/find-edges-flash/previews/spesso/confronto.json)
- [confronto tenue](../library/techniques/find-edges-flash/previews/tenue/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9933 · 21 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/find-edges-flash/previews/default/foglio.jpg) · [spesso](../library/techniques/find-edges-flash/previews/spesso/foglio.jpg) · [tenue](../library/techniques/find-edges-flash/previews/tenue/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

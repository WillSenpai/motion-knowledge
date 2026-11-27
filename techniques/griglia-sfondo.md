---
id: motion-088
slug: griglia-sfondo
name: Griglia di sfondo e accensione
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «griglia-sfondo»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["griglia","sfondo","accensione"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Griglia di sfondo e accensione

## Ricerca · griglia sfondo accensione

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-088`, categoria grafico. Griglia di riferimento dietro il soggetto: un solido con effetto Grid (Width 16, Border 2, grigio) concentrato al centro da una maschera ellittica sfumata (Mask Feather ed Expansion) e, se serve, irregolarizzato con Rough Edges (Complexity 10). La griglia si accende crescendo dal centro e in dissolvenza (modo Overlay opzionale).

## 2. Obiettivo visivo
Un solid con effetto Grid (bordo 1-2.5) dà un riferimento di fondo, concentrato al centro da una maschera ellittica sfumata o irregolarizzato con Rough Edges; in Overlay si accende prima del cambio.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il testo su fondo scuro: la griglia è spenta (maschera quasi chiusa, opacità 0).
- Fine: Griglia visibile attorno al soggetto, sfumata verso i bordi del quadro.

## 5. Riferimenti e provenienza
- Simple Techniques I Use to Make Fire Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=Wad0DnIHg3s&t=130s (2:10–3:00)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=115s (1:55–2:15)
- Every Editor Should Know This | After Effects (bart-vfx) — https://www.youtube.com/watch?v=vYrYocFsONw&t=627s (10:27–11:35)
- How to Create Expensive Looking Transitions | After Effects (bart-vfx) — https://www.youtube.com/watch?v=hHrHLDZt5aE&t=180s (3:00–3:44)

In After Effects (dalla fonte):
- Nuovo solido con effetto Grid
- Dimensione della griglia con lo slider Width, border ridotto
- Griglia posizionata sotto l'handle IG
- Precomp con all attributes
- Strumento ellisse per il cerchio, F per mask feather
- M per la mask expansion
- Effetto Invert sul fondo nero
- Solid 'grid' con effetto Generate > Grid sotto la linea
- Border cambiato a 2.5, poi a 1, poi scelto 2
- Nuovo solido grid, effetto Grid colore grigio (hex), Border 2

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `fx` (filter, dentro `frame`)
- `griglia` (group, dentro `frame`)
- `linee` (shape, dentro `griglia`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Un solid con effetto Grid (bordo 1-2.5) dà un riferimento di fondo, concentrato al centro da una maschera ellittica sfumata o irregolarizzato con Rough Edges; in Overlay si accende prima del cambio.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `griglia.mask`: t=`0` → [`50`, `50`, `5`, `5`, `sfumatura`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumatura`] (`easing`)
- `griglia.opacity`: t=`0` → `0`; t=`0.5` → `opacita` (`power2.out`); t=`1` → `opacita`
- `fx.displaceScale`: t=`0` → `ruvidita`; t=`1` → `ruvidita`
- `fx.baseFrequency`: t=`0` → `complessita`; t=`1` → `complessita`

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "GRID" | Testo del soggetto |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `passo` | number | 16 | Larghezza della cella (px; Width) |
| `bordo` | number | 2 | Spessore della linea (px; Border) |
| `coloreGriglia` | color | "#8a94a6" | Colore della griglia |
| `modalita` | enum | "normal" | Fusione della griglia |
| `opacita` | number | 0.85 | Opacità finale della griglia (0-1) |
| `raggioFinale` | number | 45 | Raggio finale della maschera ellittica (% del quadro) |
| `sfumatura` | number | 55 | Sfumatura del bordo della maschera (%; Mask Feather) |
| `ruvidita` | number | 0 | Ruvidità del bordo (px; Rough Edges, 0 = linee pulite) |
| `complessita` | number | 10 | Complessità della ruvidità (Complexity) |
| `easing` | easing | "power2.inOut" | Easing dell'accensione |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 220 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#101319" | Sfondo |

## 13. Limitazioni tecniche
- Valori dal tutorial: Width 16, Border 2 (anche 1 e 2.5), colore grigio. Su 1080x1920 sono pixel diretti: la griglia risulta fitta (stima di resa).
- La maschera ellittica sfumata è ottenuta con mask (radial-gradient): è la stessa dell'originale (strumento ellisse, Feather F, Expansion M). Raggio finale 45% e feather 55% sono stimati.
- Rough Edges è approssimato con feTurbulence + feDisplacementMap (come in rough-edges-mano): bordo spostato, non «mangiato». Con ruvidità 0 (default) le linee sono pulite; Border 0,32 e Complexity 10 del tutorial corrispondono a ruvidita ≈ 6 e complessita 10 (stima).
- «noise_pct» 75, «bordo_griglia» 7, l'effetto Invert sul fondo nero e la precomp con maschera rettangolare non sono modellati.
- L'accensione «prima del cambio» in Overlay è un'opacità animata 0 → opacita nella prima metà della durata; con sfondo scuro Overlay rende poco: il default è fusione normale.
- Il gruppo «griglia» ha zIndex -1: sta dietro il testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `griglia-sfondo`, `griglia-sfondo--overlay-largo`, `griglia-sfondo--rough-edges`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/griglia-sfondo/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/griglia-sfondo/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/griglia-sfondo/previews/default/confronto.json)
- [confronto overlay-largo](../library/techniques/griglia-sfondo/previews/overlay-largo/confronto.json)
- [confronto rough-edges](../library/techniques/griglia-sfondo/previews/rough-edges/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9916 · 1 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/griglia-sfondo/previews/default/foglio.jpg) · [overlay-largo](../library/techniques/griglia-sfondo/previews/overlay-largo/foglio.jpg) · [rough-edges](../library/techniques/griglia-sfondo/previews/rough-edges/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

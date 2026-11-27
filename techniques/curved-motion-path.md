---
id: motion-160
slug: curved-motion-path
name: Traiettoria curva e percorso seguito
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «curved-motion-path»)"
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
keywords: ["traiettoria","curva","percorso","seguito","curved","motion","path"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Traiettoria curva e percorso seguito

## Ricerca · traiettoria curva percorso seguito curved motion path

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-160`, categoria effetto. Un punto segue un arco invece di una retta, come quando si piega la curva di Position con la Penna o si incolla sulla Position il percorso copiato da una forma. Resa con due movimenti sovrapposti: l'orizzontale è lineare, il verticale ha un easing diverso, e insieme descrivono esattamente una Bezier quadratica; la linea (Trim Paths) mostra il percorso mentre il punto lo percorre.

## 2. Obiettivo visivo
La posizione segue un arco piegando la curva tra i keyframe (strumento Penna sul punto di posizione), oppure il percorso copiato da una forma viene incollato sulla Position così un punto segue la linea, con keyframe allineati alla velocità del tratto.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Punto all'inizio dell'arco, nessun tratto del percorso disegnato.
- Fine: Punto sul bersaglio, percorso disegnato per intero.

## 5. Riferimenti e provenienza
- Learn Apple Style Motion Graphics in 20 minutes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpQzSKuEAkM&t=570s (9:30–9:52)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=45s (0:45–1:29)

In After Effects (dalla fonte):
- Selezionare la proprietà Position con keyframe
- Tool Penna sul punto di posizione per modificare la curva
- Non esagerare nella correzione
- Shape > Path copiata con Ctrl+C e incollata nella Position del punto all'inizio della timeline
- Allineamento dell'ultimo keyframe con Alt; stesso grafico medio
- Alternativa senza plugin: Easy Ease dal Keyframe Assistant e grafici tirati

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `traccia` (svg, dentro `frame`)
- `percorso` (path, dentro `traccia`)
- `arrivo` (shape, dentro `frame`)
- `puntoX` (group, dentro `frame`)
- `punto` (shape, dentro `puntoX`)

## 7. Principio di animazione
La posizione segue un arco piegando la curva tra i keyframe (strumento Penna sul punto di posizione), oppure il percorso copiato da una forma viene incollato sulla Position così un punto segue la linea, con keyframe allineati alla velocità del tratto.

## 8. Scomposizione temporale
Default: 42 fotogrammi a 30 fps (0-41).

## 9. Keyframe e trasformazioni
- `puntoX.translate`: t=`0` → [`0`, `0`]; t=`1` → [`800`, `0`] (`linear`)
- `punto.translate`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `800`] (`curva` (per opzione))
- `percorso.trim`: t=`0` → [`0`, `0`]; t=`1` → [`0`, `1`] (`linear`)

## 10. Curve di easing
- Fissi nella spec (sezione 9). Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 42 | Durata (fotogrammi) |
| `curva` | enum | "scende" | Forma dell'arco (scende: parte in orizzontale; sale: parte in verticale; diritta: nessuna curvatura) |
| `coloreTraccia` | color | "#ffb27a" | Colore del percorso e del bersaglio |
| `spessoreTraccia` | number | 6 | Spessore del percorso (px) |
| `colorePunto` | color | "#f4efe6" | Colore del punto |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il tutorial non dà valori numerici (non esagerare la correzione della curva): la geometria (arco di 800 × 800 px da (140, 560) a (940, 1360)) e la durata sono stime.
- Il percorso è una Bezier quadratica con x lineare e y con power2.in (scende) o power2.out (sale): è esattamente la traiettoria del punto. Il punto procede a velocità orizzontale costante: l'allineamento dei keyframe alla velocità del tratto e l'Easy Ease del Keyframe Assistant non sono modellati.
- La geometria è fissa perché il tracciato SVG non accetta calcoli sui parametri: cambiare l'arco significa cambiare il tracciato nella spec.
- Non c'è il plugin del percorso incollato: stesso risultato visivo con keyframe di Position piegati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `curved-motion-path`, `curved-motion-path--arco-sale`, `curved-motion-path--diritta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/curved-motion-path/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/curved-motion-path/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto arco-sale](../library/techniques/curved-motion-path/previews/arco-sale/confronto.json)
- [confronto default](../library/techniques/curved-motion-path/previews/default/confronto.json)
- [confronto diritta](../library/techniques/curved-motion-path/previews/diritta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9998 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [arco-sale](../library/techniques/curved-motion-path/previews/arco-sale/foglio.jpg) · [default](../library/techniques/curved-motion-path/previews/default/foglio.jpg) · [diritta](../library/techniques/curved-motion-path/previews/diritta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

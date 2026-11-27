---
id: motion-110
slug: sfondo-gradiente-radiale
name: Sfondo con gradiente radiale
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «sfondo-gradiente-radiale»)"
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
keywords: ["sfondo","con","gradiente","radiale"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Sfondo con gradiente radiale

## Ricerca · sfondo con gradiente radiale

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-110`, categoria grafico. Un solido «BG» con Gradient Ramp radiale, centro al centro del quadro, dal blu chiaro al blu scuro (o dal bianco al nero) a bassa opacità: dà profondità e fa risaltare il soggetto. Con i colori invertiti funge da vignetta. Entra in dissolvenza con un lieve respiro di scala.

## 2. Obiettivo visivo
Gradient Ramp radiale con centro al centro del quadro: dal blu chiaro al scuro o dal bianco al nero, a bassa opacità, per dare profondità e far risaltare il soggetto; invertito funge da vignetta.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo lo sfondo piatto, rampa trasparente.
- Fine: Rampa radiale visibile con la bassa opacità scelta: centro chiaro, bordi scuri.

## 5. Riferimenti e provenienza
- Steal This 3D Technique to SKYROCKET Engagement on Instagram (bart-vfx) — https://www.youtube.com/watch?v=LFlr05B9crM&t=113s (1:53–2:16)
- I wanted to share it with you for a while (bart-vfx) — https://www.youtube.com/watch?v=N4Gvpjj850o&t=75s (1:15–1:36)
- Edit Like Iman Gadzhi in 2025 (bart-vfx) — https://www.youtube.com/watch?v=oEPz3vCSvGo&t=392s (6:32–6:53)

In After Effects (dalla fonte):
- New > Solid 'BG' sotto tutti i layer
- Effetto Gradient Ramp; tipo Radial; trascinare il punto al centro
- Scambiare i colori; il bianco diventa un blu scuro
- Creare un solido nero sotto il livello, con gradiente rampa.
- Impostare la rampa su Radial e spostare il punto centrale al centro.
- Scambiare i colori della rampa.
- Allargare il secondo punto del gradiente per estendere la zona chiara.
- Aggiungere sopra una forma rettangolare nera (frame) per completare la vignettatura.
- Solid 'BG' con Gradient Ramp: Radial Ramp, centro al centro del quadro
- Colore di inizio bianco, colore di fine nero; 3D attivato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `bg` (shape, dentro `frame`)
- `rampa` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Gradient Ramp radiale con centro al centro del quadro: dal blu chiaro al scuro o dal bianco al nero, a bassa opacità, per dare profondità e far risaltare il soggetto; invertito funge da vignetta.

## 8. Scomposizione temporale
Default: 40 fotogrammi a 30 fps (0-39).

## 9. Keyframe e trasformazioni
- `rampa.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)
- `rampa.scale`: t=`0` → `1`; t=`1` → `respiro` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DEPTH" | Testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |
| `durationInFrames` | integer | 40 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'ingresso |
| `coloreCentro` | color | "#ffffff" | Colore al centro (inizio rampa: bianco) |
| `coloreBordo` | color | "#000000" | Colore ai bordi (fine rampa: nero; blu scuro in variante) |
| `raggio` | number | 75 | Raggio della rampa (% dalla distanza centro-angolo) |
| `centroX` | number | 50 | Centro X (%) |
| `centroY` | number | 50 | Centro Y (%) |
| `opacita` | number | 0.35 | Opacità del gradiente (bassa) |
| `respiro` | number | 1.08 | Scala finale del gradiente (respiro) |
| `coloreSfondo` | color | "#1b4f9c" | Colore dello sfondo sotto la rampa (blu) |

## 13. Limitazioni tecniche
- Gradiente radiale CSS (circle at centro) sopra un solido di colore: il raggio è in % della distanza dal centro al lato più lontano (farthest-corner), non in px di After Effects: il valore 75 è stimato.
- Per la vignetta (rampa invertita) basta scambiare coloreCentro e coloreBordo. La forma rettangolare nera (frame) di completamento e il 3D del solido non sono modellati.
- Valori del tutorial: rampa Radial, centro al centro del quadro, bianco → nero (o blu scuro dopo lo scambio dei colori), opacità ridotta. L'opacità 0,35, il blu dello sfondo, il respiro di scala e la durata sono stimati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `sfondo-gradiente-radiale`, `sfondo-gradiente-radiale--blu`, `sfondo-gradiente-radiale--vignetta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/sfondo-gradiente-radiale/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/sfondo-gradiente-radiale/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu](../library/techniques/sfondo-gradiente-radiale/previews/blu/confronto.json)
- [confronto default](../library/techniques/sfondo-gradiente-radiale/previews/default/confronto.json)
- [confronto vignetta](../library/techniques/sfondo-gradiente-radiale/previews/vignetta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9936 · 12 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu](../library/techniques/sfondo-gradiente-radiale/previews/blu/foglio.jpg) · [default](../library/techniques/sfondo-gradiente-radiale/previews/default/foglio.jpg) · [vignetta](../library/techniques/sfondo-gradiente-radiale/previews/vignetta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

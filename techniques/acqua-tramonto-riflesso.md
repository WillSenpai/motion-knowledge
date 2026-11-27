---
id: motion-161
slug: acqua-tramonto-riflesso
name: Acqua al tramonto con riflesso
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «acqua-tramonto-riflesso»)"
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
keywords: ["acqua","tramonto","con","riflesso"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Acqua al tramonto con riflesso

## Ricerca · acqua tramonto con riflesso

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-161`, categoria grafico. Specchio d'acqua al tramonto: gradiente da arancione scuro a nero deformato da una mappa di rumore che evolve nel tempo (Turbulent Displace con Evolution), riflesso del sole stirato in larghezza (Fractal Noise Dynamic Twist) sfocato e con opacità che sale da 30% a 50%, acqua leggermente sfocata e un tritone che sposta le ombre sul blu.

## 2. Obiettivo visivo
L'acqua è un solid con gradiente da arancione scuro a nero deformato da Turbulent Displace con evoluzione animata; il riflesso del sole è Fractal Noise Dynamic Twist stirato in larghezza, il glow limitato da track matte e blurato, e un Tritone sposta le ombre sul blu.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Onde ampie, riflesso al 30% di opacità.
- Fine: Onde più fitte, riflesso al 50%.

## 5. Riferimenti e provenienza
- Steal that 3D Animation to get views on Instagram (bart-vfx) — https://www.youtube.com/watch?v=h9iER4TgUDg&t=479s (7:59–9:25)

In After Effects (dalla fonte):
- Rettangolo solid 'water' con Gradient Ramp: colore superiore arancione scuro, finale nero
- Effetto Turbulent Displace, Size ridotto, Amount leggermente aumentato
- Alt+click sullo stopwatch di Evolution con espressione time*100
- Offset animato in X verso destra
- Duplicare il sole e precomporre 'reflection' con un solid nero 'fractal'
- Fractal Noise: Fractal Type Dynamic Twist, Contrast aumentato, Uniform Scaling disattivato, Width a 600 e Scale Height ridotta
- Livello 3D, rotazione X per la profondita, Turbulent Displace copiato dall'acqua
- Track matte del riflesso impostato sul livello 'fractal' (come detto nel parlato, dal pannello dei modi)
- Deep Glow sul riflesso e sul sole, raggio aumentato
- Track matte del riflesso impostato sul livello acqua

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cielo` (shape, dentro `frame`)
- `sole` (shape, dentro `frame`)
- `fx` (filter, dentro `frame`)
- `specchio` (shape, dentro `frame`)
- `onda` (shape, dentro `specchio`)
- `acqua` (shape, dentro `onda`)
- `riflesso` (shape, dentro `onda`)
- `tritono` (shape, dentro `frame`)

## 7. Principio di animazione
L'acqua è un solid con gradiente da arancione scuro a nero deformato da Turbulent Displace con evoluzione animata; il riflesso del sole è Fractal Noise Dynamic Twist stirato in larghezza, il glow limitato da track matte e blurato, e un Tritone sposta le ombre sul blu.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `fx.displaceScale`: t=`0` → `distorsione`; t=`1` → `distorsione`
- `fx.baseFrequency`: t=`0` → `frequenza`; t=`1` → `frequenzaFinale` (`power1.inOut`)
- `riflesso.opacity`: t=`0` → `opacitaRiflessoIniziale`; t=`1` → `opacitaRiflessoFinale` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing dell'opacità del riflesso |
| `coloreAcquaAlto` | color | "#9a3b0c" | Acqua: arancione scuro (in alto) |
| `coloreAcquaBasso` | color | "#000000" | Acqua: nero (in basso) |
| `coloreSole` | color | "#ffb04a" | Sole e riflesso |
| `coloreCielo` | color | "#ff7a2e" | Cielo all'orizzonte |
| `coloreCieloAlto` | color | "#2a0f1e" | Cielo in alto |
| `coloreTritono` | color | "#1a3cff" | Tritone: colore delle ombre |
| `intensitaTritono` | number | 0.35 | Tritone: intensità delle ombre blu (0-1) |
| `distorsione` | number | 30 | Turbulent Displace: ampiezza (px) |
| `frequenza` | number | 0.012 | Turbulent Displace: frequenza iniziale (basso = onde ampie) |
| `frequenzaFinale` | number | 0.02 | Frequenza a fine durata (evoluzione animata) |
| `sfocaturaAcqua` | number | 8 | Gaussian Blur sull'acqua (px, 5-10) |
| `sfocaturaRiflesso` | number | 40 | Gaussian Blur sul riflesso (px) |
| `opacitaRiflessoIniziale` | number | 0.3 | Opacità del riflesso a inizio (0-1) |
| `opacitaRiflessoFinale` | number | 0.5 | Opacità del riflesso a fine (0-1) |
| `larghezzaRiflesso` | number | 600 | Larghezza del riflesso (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE: il riflesso non è Fractal Noise Dynamic Twist stirato ma un gradiente radiale ellittico sfocato; le onde sono feTurbulence + feDisplacementMap applicati a tutto lo specchio (acqua e riflesso insieme, come il Turbulent Displace copiato dal tutorial).
- L'espressione time*100 su Evolution non è replicabile: l'evoluzione è la variazione di baseFrequency da «frequenza» a «frequenzaFinale». Il seme resta fisso per evitare scatti; l'Offset animato in X non è modellato.
- Valori del tutorial: opacità riflesso 30% poi 50%, Gaussian Blur 40 sul riflesso e 5-10 sull'acqua, Width 600. Stimati: colori, ampiezza e frequenza del displace, orizzonte, sole, tritone (blu al 35%).
- Deep Glow sul sole approssimato da un box-shadow; i track matte (acqua e fractal) sono l'overflow nascosto dello specchio.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `acqua-tramonto-riflesso`, `acqua-tramonto-riflesso--onde-forti`, `acqua-tramonto-riflesso--riflesso-largo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/acqua-tramonto-riflesso/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/acqua-tramonto-riflesso/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/acqua-tramonto-riflesso/previews/default/confronto.json)
- [confronto onde-forti](../library/techniques/acqua-tramonto-riflesso/previews/onde-forti/confronto.json)
- [confronto riflesso-largo](../library/techniques/acqua-tramonto-riflesso/previews/riflesso-largo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9941 · 15 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (23/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/acqua-tramonto-riflesso/previews/default/foglio.jpg) · [onde-forti](../library/techniques/acqua-tramonto-riflesso/previews/onde-forti/foglio.jpg) · [riflesso-largo](../library/techniques/acqua-tramonto-riflesso/previews/riflesso-largo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

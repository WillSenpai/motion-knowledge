---
id: motion-131
slug: vetro-sfocato-backdrop
name: Vetro smerigliato (glass blur)
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «vetro-sfocato-backdrop»)"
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
keywords: ["vetro","smerigliato","glass","blur","sfocato","backdrop"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Vetro smerigliato (glass blur)

## Ricerca · vetro smerigliato glass blur sfocato backdrop

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-131`, categoria ui. Pannello di vetro smerigliato: un rettangolo arrotondato semitrasparente con ombra morbida che sfoca solo ciò che sta dietro (adjustment layer con Gaussian Blur e track matte sulla forma del vetro). Il pannello entra con una crescita morbida mentre la sfocatura sale da 0. Implementato con una copia sfocata del contenuto dentro il pannello (overflow nascosto, angoli arrotondati) più una velatura chiara.

## 2. Obiettivo visivo
Un rettangolo arrotondato semitrasparente (opacità circa 40%, fill chiaro) sopra un adjustment layer con Gaussian Blur (circa 42) sfoca solo ciò che sta dietro; un duplicato grigio chiaro e un'ombra morbida completano l'aspetto da interfaccia software.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il contenuto nitido: il vetro è invisibile.
- Fine: Vetro smerigliato centrato: ciò che sta dietro è sfocato, il resto resta nitido.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=2046s (34:06–35:31)
- You Need This Editing Style in Your Videos (bart-vfx) — https://www.youtube.com/watch?v=F6t0c6EhEUw&t=321s (5:21–6:26)

In After Effects (dalla fonte):
- Round rectangle con roundness 50 e stroke disattivato, poi duplicato e rinominato window
- Opacità della finestra a 40%
- Drop Shadow: distanza 0, softness 150, opacità 50%
- Livello adjustment (window adjustment) con Gaussian Blur di circa 15-20 per sfocare ciò che sta sotto
- Rounded Rectangle come forma del vetro, con fill colorato e stroke disattivato
- Adjustment layer blur con Gaussian Blur intorno a 42
- Track matte dell'adjustment layer impostato sulla forma del vetro
- Testo dietro il vetro, con il livello rasterizzato
- Scalare il vetro per renderlo più visibile
- Duplicare il livello glass e rinominarlo fill

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scenaNitida` (group, dentro `frame`)
- `fondoNitida` (shape, dentro `scenaNitida`)
- `barraAltaNitida` (shape, dentro `scenaNitida`)
- `testoNitida` (text, dentro `scenaNitida`)
- `barraBassaNitida` (shape, dentro `scenaNitida`)
- `vetro` (shape, dentro `frame`)
- `scenaSfocata` (group, dentro `vetro`)
- `fondoSfocata` (shape, dentro `scenaSfocata`)
- `barraAltaSfocata` (shape, dentro `scenaSfocata`)
- `testoSfocata` (text, dentro `scenaSfocata`)
- `barraBassaSfocata` (shape, dentro `scenaSfocata`)
- `finestra` (shape, dentro `vetro`)
- `riempimento` (shape, dentro `vetro`)
- `testoVetro` (text, dentro `vetro`)

## 7. Principio di animazione
Un rettangolo arrotondato semitrasparente (opacità circa 40%, fill chiaro) sopra un adjustment layer con Gaussian Blur (circa 42) sfoca solo ciò che sta dietro; un duplicato grigio chiaro e un'ombra morbida completano l'aspetto da interfaccia software.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `vetro.opacity`: t=`0` → `0`; t=`0.35` → `1` (`power2.out`)
- `vetro.width`: t=`0` → `larghezza`; t=`1` → `larghezza` (`easing`)
- `vetro.height`: t=`0` → `altezza`; t=`1` → `altezza` (`easing`)
- `scenaSfocata.blur`: t=`0` → `0`; t=`1` → `sfocatura` (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `testoSfondo` | string | "COLOR\nBLOCKS" | Testo dietro il vetro (a capo con \n) |
| `testoVetro` | string | "GLASS" | Testo sul vetro |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `larghezza` | number | 800 | Larghezza del vetro (px) |
| `altezza` | number | 640 | Altezza del vetro (px) |
| `raggio` | number | 80 | Raggio degli angoli (px) |
| `sfocatura` | number | 42 | Sfocatura dello sfondo (px) |
| `opacitaFinestra` | number | 0.4 | Opacità della velatura bianca (0-1) |
| `opacitaFill` | number | 0.35 | Opacità del riempimento grigio chiaro (0-1) |
| `coloreFinestra` | color | "#ffffff" | Colore della velatura |
| `coloreFill` | color | "#c9ced6" | Colore del riempimento |
| `ombraSfumatura` | number | 150 | Morbidezza dell'ombra (px) |
| `ombraOpacita` | number | 0.5 | Opacità dell'ombra (0-1) |
| `easing` | easing | "expo.out" | Easing di entrata |
| `color` | color | "#f4efe6" | Colore del testo di sfondo |
| `colorVetro` | color | "#ffffff" | Colore del testo sul vetro |
| `colorAccento1` | color | "#ff5d8f" | Colore barra 1 |
| `colorAccento2` | color | "#ffd166" | Colore barra 2 |
| `coloreFondoA` | color | "#1d3b8b" | Sfondo: colore alto |
| `coloreFondoB` | color | "#0b1020" | Sfondo: colore basso |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 210 | Dimensione del testo di sfondo (px) |
| `background` | color | "#0b1020" | Sfondo del quadro |

## 13. Limitazioni tecniche
- Il vetro è l'unico elemento in flusso del frame (i gruppi sono absolute), quindi il frame lo centra mentre width e height crescono; la copia sfocata, larga quanto il quadro e posta con margini negativi al centro del vetro, resta allineata al contenuto nitido (entrambi centrati nel quadro).
- Niente backdrop-filter: Remotion non lo disegna. Dentro il vetro (overflow nascosto + angoli arrotondati, come il track matte di After Effects) sta una COPIA del contenuto con blur(): se si cambia il contenuto, duplicarlo identico nei gruppi «Nitida» e «Sfocata».
- Gaussian Blur 42 di After Effects (Blurriness) non coincide esattamente con blur(px) CSS (deviazione standard): 42 è il valore di Bart usato come default, l'aspetto è un'approssimazione.
- Valori di Bart: finestra opacità 40%, Gaussian Blur 42 (o 15-20 nell'altro tutorial), drop shadow distanza 0, softness 150, opacità 50%, riempimento grigio chiaro 35%. Le due ricette (velatura bianca al 40% e riempimento grigio al 35%) sono qui sovrapposte: per un vetro più trasparente porta uno dei due a 0.
- Sono valori stimati: dimensioni del vetro (800x640), raggio 80 px (roundness 50 di After Effects), durata e curva di entrata (il tutorial non anima l'ingresso).
- Il fondo nitido e la sua copia hanno un gradiente assoluto con zIndex -1 (elemento position:absolute disegnato sopra i fratelli non posizionati).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `vetro-sfocato-backdrop`, `vetro-sfocato-backdrop--scuro`, `vetro-sfocato-backdrop--trasparente`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/vetro-sfocato-backdrop/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/vetro-sfocato-backdrop/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/vetro-sfocato-backdrop/previews/default/confronto.json)
- [confronto scuro](../library/techniques/vetro-sfocato-backdrop/previews/scuro/confronto.json)
- [confronto trasparente](../library/techniques/vetro-sfocato-backdrop/previews/trasparente/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9912 · 13 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/vetro-sfocato-backdrop/previews/default/foglio.jpg) · [scuro](../library/techniques/vetro-sfocato-backdrop/previews/scuro/foglio.jpg) · [trasparente](../library/techniques/vetro-sfocato-backdrop/previews/trasparente/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

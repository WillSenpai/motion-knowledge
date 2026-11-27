---
id: motion-070
slug: profondita-testo-2d-ombra-maschera
name: Profondità su testo 2D con ombre e maschere
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «profondita-testo-2d-ombra-maschera»)"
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
keywords: ["profondità","testo","con","ombre","maschere","profondita","ombra","maschera","2d"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Profondità su testo 2D con ombre e maschere

## Ricerca · profondità testo con ombre maschere profondita ombra maschera 2d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-070`, categoria testo. Due righe di testo piatto, sovrapposte, ricevono profondità da un'ombra che ne scurisce solo una parte: una copia scura del testo con maschera a gradiente sfumato (la maschera rettangolare invertita con feather alto di After Effects, o il Gradient Overlay al 30%) e una drop shadow a distanza 0 e softness alta. L'ombra separa le righe come fossero su piani diversi.

## 2. Obiettivo visivo
Maschera rettangolare invertita con feather alto, inner shadow e drop shadow a distanza 0, o Gradient Overlay al 30% a -90 gradi, scuriscono una parte del testo: l'ombra separa righe o livelli e simula profondità 3D.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Due righe di testo piatto, senza ombre.
- Fine: Le righe hanno una parte scurita dal gradiente e una drop shadow morbida: separazione in profondità.

## 5. Riferimenti e provenienza
- This Editing Method Makes Any Reel Look Premium (bart-vfx) — https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=136s (2:16–2:38)
- 10 Stupidly Easy Editing Tricks You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=dHj6WflTmdE&t=85s (1:25–2:51)
- Make Your Reels Feel Premium with these Editing Tricks | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=zC1TBSXD-20&t=68s (1:08–1:32)
- How To Edit Perfect Visual Hooks for Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=AKuqqPuciy0&t=42s (0:42–1:27)
- Eye-Catching Text Made Easy (bart-vfx) — https://www.youtube.com/watch?v=pNvvrtCLxXM&t=29s (0:29–0:59)

In After Effects (dalla fonte):
- Selezionare il layer 'clean' (testo ingrandito, duplicato)
- Strumento Rettangolo: disegnare la maschera che ritaglia parte del testo
- Premere F per il feather e alzarlo
- Attivare Inverted sulla maschera: compare l'ombra
- Ripetuta a 6:11 sulla parte alta del testo con feather 30 (variante)
- Rectangle tool su un layer di testo
- Premi F e aumenta la Mask Feather
- Facoltativo: anima il testo con un'animazione che scorre dentro la maschera (random up o random down)
- Rectangle tool sul testo inferiore, invertito
- F per la Mask Feather, aumenta il valore

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `riga1` (shape, dentro `scena`)
- `testo1` (text, dentro `riga1`)
- `ombra1` (text, dentro `riga1`)
- `riga2` (shape, dentro `scena`)
- `testo2` (text, dentro `riga2`)
- `ombra2` (text, dentro `riga2`)

## 7. Principio di animazione
Maschera rettangolare invertita con feather alto, inner shadow e drop shadow a distanza 0, o Gradient Overlay al 30% a -90 gradi, scuriscono una parte del testo: l'ombra separa righe o livelli e simula profondità 3D.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `ombra1.opacity`: t=`0` → `0`; t=`1` → `opacitaOmbra` (`easing`)
- `ombra2.opacity`: t=`0` → `0`; t=`1` → `opacitaOmbra` (`easing`)
- `testo1.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `morbidezza`, `opacitaDrop`] (`easing`)
- `testo2.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `0`, `morbidezza`, `opacitaDrop`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "DEPTH" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `color` | color | "#ffffff" | Colore del testo |
| `background` | color | "#7d8299" | Sfondo |
| `testo2` | string | "LAYERS" | Testo (riga 2) |
| `spaziatura` | number | -50 | Distanza tra le righe (px; negativa = righe sovrapposte) |
| `opacitaOmbra` | number | 0.3 | Opacità dell'ombra sul testo (0-1; Bart: 30%) |
| `ombraSolida` | number | 20 | Dove finisce la parte piena dell'ombra (% altezza) |
| `ombraFine` | number | 70 | Dove l'ombra è sfumata del tutto (% altezza; feather = fine - solida; variante Bart: feather 30) |
| `angolo1` | number | 0 | Direzione ombra riga 1 (gradi CSS: 0 = scura in basso, 180 = scura in alto) |
| `angolo2` | number | 180 | Direzione ombra riga 2 |
| `coloreOmbra` | color | "#000000" | Colore dell'ombra |
| `morbidezza` | number | 75 | Softness della drop shadow (px) |
| `opacitaDrop` | number | 0.6 | Opacità della drop shadow (0-1) |
| `easing` | easing | "power2.inOut" | Easing dell'ombra |

## 13. Limitazioni tecniche
- La maschera rettangolare invertita con feather di After Effects è resa con una copia scura del testo con maschera a gradiente lineare (CSS mask-image, statica): è l'equivalente della parte «Gradient Overlay» (Bart: 30% a -90°). La maschera a forma libera non esiste nei motori.
- Valori di Bart: Gradient Overlay 30%, feather della variante 30, drop shadow con distanza 0 e softness circa 150. Softness 150 di After Effects non ha la stessa scala del raggio CSS: 75 px è una stima (dichiarata). Opacità della drop shadow 0,6 e posizioni dell'ombra (20% pieno, sfuma a 70%) stimate.
- L'Inner Shadow sul testo è assorbita dall'ombra a gradiente; l'animazione del testo che scorre dentro la maschera (random up / down) non è modellata: per quella vedi masked-text-reveal.
- L'ombra scura è una copia sovrapposta del testo con lo stesso font: cambiando font o corpo si aggiornano entrambi (sono pilotati dagli stessi parametri).
- Lo sfondo di default è chiaro (#7d8299) perché una drop shadow nera su fondo nero non si vede.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `profondita-testo-2d-ombra-maschera`, `profondita-testo-2d-ombra-maschera--feather-30`, `profondita-testo-2d-ombra-maschera--ombra-forte-scura`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/profondita-testo-2d-ombra-maschera/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/profondita-testo-2d-ombra-maschera/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/profondita-testo-2d-ombra-maschera/previews/default/confronto.json)
- [confronto feather-30](../library/techniques/profondita-testo-2d-ombra-maschera/previews/feather-30/confronto.json)
- [confronto ombra-forte-scura](../library/techniques/profondita-testo-2d-ombra-maschera/previews/ombra-forte-scura/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9911 · 3 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori; SSIM sotto soglia per antialiasing e grana) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/profondita-testo-2d-ombra-maschera/previews/default/foglio.jpg) · [feather-30](../library/techniques/profondita-testo-2d-ombra-maschera/previews/feather-30/foglio.jpg) · [ombra-forte-scura](../library/techniques/profondita-testo-2d-ombra-maschera/previews/ombra-forte-scura/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

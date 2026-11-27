---
id: motion-086
slug: sfondo-gradiente-colori
name: Gradiente a due o più colori
category: grafico
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 4 video (voce di catalogo «sfondo-gradiente-colori»)"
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
keywords: ["gradiente","due","più","colori","sfondo"]
tags: [motion-design, after-effects-inspired, grafico]
generated_by: genera-note
updated: 2026-11-27
---
# Gradiente a due o più colori

## Ricerca · gradiente due più colori sfondo

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-086`, categoria grafico. Sfondo con gradiente lineare a quattro colori (Gradient Ramp / Four Color Gradient di After Effects) tra toni chiari dello stesso colore: accoppiare chiari con chiari dà sfumature pulite, mescolare chiari e scuri le sporca. Il gradiente è più grande del quadro e scorre piano, così i colori respirano. Per un gradiente a due colori basta ripetere gli stessi colori.

## 2. Obiettivo visivo
Gradiente lineare o a quattro colori tra toni chiari dello stesso colore per sfondi puliti, oppure applicato a barre o stroke tramite track matte; mescolare chiari e scuri dà sfumature sporche.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Gradiente a quattro colori con il primo colore in alto a sinistra.
- Fine: Stesso gradiente scorso verso l'angolo opposto; i colori restano gli stessi.

## 5. Riferimenti e provenienza
- 10 Stupidly Easy Editing Tricks You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=dHj6WflTmdE&t=516s (8:36–9:41)
- Master UI Animations in Apple Style (bart-vfx) — https://www.youtube.com/watch?v=ybI9bjMJgqE&t=69s (1:09–1:31)
- Watch Me Edit with New After Effects BETA (much faster) (bart-vfx) — https://www.youtube.com/watch?v=_x-8yElZwkY&t=443s (7:23–9:09)
- These Minimalistic Animations Take Over Instagram! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=WD1fG3W21Ps&t=105s (1:45–2:28)

In After Effects (dalla fonte):
- Gradient Ramp sullo sfondo
- Colore iniziale: un tono chiaro (per esempio un rosso leggero) invece del bianco
- Accoppia colori chiari con il bianco, non scuri con chiari
- Nuovo solid chiamato BG nella comp 4K
- Applicare l'effetto color gradient al solid
- Impostare il colore 3 su un blu tendente all'azzurro, il colore 2 su un blu piu intenso o piu chiaro (azzurro cielo)
- Impostare il valore di blend a 200 per una transizione piu pulita
- Ctrl+Y per un nuovo solid, Modes > Track Matte impostato su all bars
- Effetto Gradient Ramp: colore rosa e colore blu, punti regolati
- Rettangolo di copertura con matte invertita; linea con due punti con la penna (G) e stroke colorato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gradiente` (shape, dentro `frame`)
- `testo` (text, dentro `frame`)

## 7. Principio di animazione
Gradiente lineare o a quattro colori tra toni chiari dello stesso colore per sfondi puliti, oppure applicato a barre o stroke tramite track matte; mescolare chiari e scuri dà sfumature sporche.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `gradiente.bgPos`: t=`0` → [`0`, `0`]; t=`1` → [`scorrimento`, `scorrimento`] (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: sine.inOut, linear) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SKY" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `colore1` | color | "#ffffff" | Colore 1 |
| `colore2` | color | "#dbeeff" | Colore 2 |
| `colore3` | color | "#a9d4ff" | Colore 3 |
| `colore4` | color | "#7fb8ff" | Colore 4 |
| `angolo` | number | 160 | Angolo del gradiente (gradi) |
| `scorrimento` | number | 100 | Quanto scorre il gradiente (0 = fermo, 100 = tutta la corsa disponibile, in % di sfondo) |
| `easing` | easing | "power2.inOut" | Easing dello scorrimento |
| `color` | color | "#0b2e52" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 260 | Dimensione (px) |

## 13. Limitazioni tecniche
- Gradiente lineare CSS a quattro fermate fisse (0, 33, 66, 100%) su uno sfondo grande il doppio del quadro; non sono modellati Gradient Ramp con punti liberi né il valore di blend 200.
- Il valore di blend 200 del tutorial (transizione più pulita) non ha un equivalente: si ottiene scegliendo toni vicini.
- L'applicazione del gradiente a barre o a uno stroke con un track matte non è modellata qui: usare il gradiente come sfondo dietro una forma (vedere contenuto-track-matte-frame).
- Valori stimati: blu chiari di default (il tutorial non cita i colori esatti), angolo 160°, scorrimento 100%.
- Lo sfondo del gradiente ha zIndex -1 per restare dietro al testo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `sfondo-gradiente-colori`, `sfondo-gradiente-colori--due-colori-fermo`, `sfondo-gradiente-colori--rosa-viola`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/sfondo-gradiente-colori/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/sfondo-gradiente-colori/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/sfondo-gradiente-colori/previews/default/confronto.json)
- [confronto due-colori-fermo](../library/techniques/sfondo-gradiente-colori/previews/due-colori-fermo/confronto.json)
- [confronto rosa-viola](../library/techniques/sfondo-gradiente-colori/previews/rosa-viola/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9942 · 2 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/sfondo-gradiente-colori/previews/default/foglio.jpg) · [due-colori-fermo](../library/techniques/sfondo-gradiente-colori/previews/due-colori-fermo/foglio.jpg) · [rosa-viola](../library/techniques/sfondo-gradiente-colori/previews/rosa-viola/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

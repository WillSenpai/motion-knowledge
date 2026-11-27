---
id: motion-187
slug: circular-thumbnail-orbit
name: Miniature disposte in cerchio
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «circular-thumbnail-orbit»)"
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
keywords: ["miniature","disposte","cerchio","circular","thumbnail","orbit"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Miniature disposte in cerchio

## Ricerca · miniature disposte cerchio circular thumbnail orbit

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-187`, categoria ui. Cinque miniature con angoli arrotondati sono disposte su un cerchio e il cerchio ruota; ogni miniatura ruota in senso opposto della stessa quantità e resta sempre dritta (rotazioni opposte di After Effects). Un valore negativo di `giro` inverte il senso, come Time-Reverse Keyframes.

## 2. Obiettivo visivo
Miniature con maschera arrotondata sono ruotate e disposte su un cerchio, con rotazioni opposte che le tengono dritte.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cinque miniature a 72° una dall'altra sul cerchio, tutte dritte (la prima in alto).
- Fine: Cerchio ruotato di `giro` gradi; le miniature hanno cambiato posizione ma sono ancora dritte.

## 5. Riferimenti e provenienza
- Create Epic Smooth Animations That Grab Attention (bart-vfx) — https://www.youtube.com/watch?v=LgWP29N54e0&t=27s (0:27–1:32)

In After Effects (dalla fonte):
- pre-comporre ogni miniatura e tenerla al centro
- Round Rectangle Tool per creare la maschera; copiarla e incollarla su tutti i layer
- selezionare tutti i layer, premere A e trascinare Y per alzare le miniature
- selezionare tutto, R e keyframe per la rotazione; disporre le miniature in cerchio
- Keyframe Assistant > Time-Reverse Keyframes per invertire il senso del movimento
- Alt+Shift+P per il keyframe di posizione; trascinare la prima miniatura in basso e la successiva dietro di essa

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `orbita` (shape, dentro `frame`)
- `braccio1` (shape, dentro `orbita`)
- `dritto1` (shape, dentro `braccio1`)
- `miniatura1` (image, dentro `dritto1`)
- `braccio2` (shape, dentro `orbita`)
- `dritto2` (shape, dentro `braccio2`)
- `miniatura2` (image, dentro `dritto2`)
- `braccio3` (shape, dentro `orbita`)
- `dritto3` (shape, dentro `braccio3`)
- `miniatura3` (image, dentro `dritto3`)
- `braccio4` (shape, dentro `orbita`)
- `dritto4` (shape, dentro `braccio4`)
- `miniatura4` (image, dentro `dritto4`)
- `braccio5` (shape, dentro `orbita`)
- `dritto5` (shape, dentro `braccio5`)
- `miniatura5` (image, dentro `dritto5`)

## 7. Principio di animazione
Miniature con maschera arrotondata sono ruotate e disposte su un cerchio, con rotazioni opposte che le tengono dritte.

## 8. Scomposizione temporale
Default: 48 fotogrammi a 30 fps (0-47).

## 9. Keyframe e trasformazioni
- `orbita.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)
- `miniatura1.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)
- `miniatura2.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)
- `miniatura3.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)
- `miniatura4.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)
- `miniatura5.rotate`: t=`0` → `0`; t=`1` → `giro` (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 48 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing della rotazione |
| `giro` | number | 72 | Rotazione del cerchio (gradi; negativo = antiorario, come Time-Reverse) |
| `diametroOrbita` | number | 720 | Diametro del cerchio su cui stanno le miniature (px) |
| `larghezza` | number | 240 | Larghezza miniatura (px) |
| `altezza` | number | 240 | Altezza miniatura (px) |
| `raggio` | number | 44 | Raggio degli angoli (px) |
| `immagine1` | string | "" | Miniatura 1 (URL o file; vuoto = gradiente) |
| `immagine2` | string | "" | Miniatura 2 (URL o file; vuoto = gradiente) |
| `immagine3` | string | "" | Miniatura 3 (URL o file; vuoto = gradiente) |
| `immagine4` | string | "" | Miniatura 4 (URL o file; vuoto = gradiente) |
| `immagine5` | string | "" | Miniatura 5 (URL o file; vuoto = gradiente) |
| `background` | color | "#0e1118" | Sfondo |

## 13. Limitazioni tecniche
- Struttura: orbita (ruota di giro) > braccio (angolo fisso di 72° × indice) > contenitore con la rotazione fissa opposta > miniatura (ruota di -giro). Somma delle rotazioni = 0: la miniatura resta dritta.
- Cinque miniature fisse, una immagine per parametro (immagine1…immagine5); senza immagine si vede un gradiente diagonale, che mostra l'orientamento.
- La disposizione in profondità del lotto (una miniatura portata in basso e la successiva dietro di essa, tramite posizione 3D/Alt+Shift+P) non è modellata: tutte le miniature stanno sullo stesso piano e si sovrappongono nell'ordine dell'elenco.
- Valori non citati nel lotto, quindi stimati: 5 miniature, rotazione di un posto (72°), durata 48 fotogrammi, dimensioni.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `circular-thumbnail-orbit`, `circular-thumbnail-orbit--antiorario-lungo`, `circular-thumbnail-orbit--giro-completo`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/circular-thumbnail-orbit/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/circular-thumbnail-orbit/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto antiorario-lungo](../library/techniques/circular-thumbnail-orbit/previews/antiorario-lungo/confronto.json)
- [confronto default](../library/techniques/circular-thumbnail-orbit/previews/default/confronto.json)
- [confronto giro-completo](../library/techniques/circular-thumbnail-orbit/previews/giro-completo/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9992 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [antiorario-lungo](../library/techniques/circular-thumbnail-orbit/previews/antiorario-lungo/foglio.jpg) · [default](../library/techniques/circular-thumbnail-orbit/previews/default/foglio.jpg) · [giro-completo](../library/techniques/circular-thumbnail-orbit/previews/giro-completo/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

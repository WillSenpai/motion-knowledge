---
id: motion-062
slug: testo-diviso-meta-maschera
name: Testo diviso a metà con maschera sfumata
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 5 video (voce di catalogo «testo-diviso-meta-maschera»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo","diviso","metà","con","maschera","sfumata","meta"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo diviso a metà con maschera sfumata

## Ricerca · testo diviso metà con maschera sfumata meta

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-062`, categoria testo. Una maschera con feather alto (circa 50) taglia il testo in una metà superiore e una inferiore con bordo sfumato; l'effetto (glow) si applica a una sola metà, l'altra resta più spenta: effetto di divisione luminosa. Le due metà sono complementari, quindi a riposo il testo è intero.

## 2. Obiettivo visivo
Un rettangolo con feather alto (circa 50) taglia il testo in una metà superiore e una inferiore, ciascuna con effetti diversi: glow solo su una metà, sweep più intenso sull'altra, dissolvenza sul bordo. Dà un effetto di divisione luminosa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo intero, senza alone (le due metà complementari si ricompongono).
- Fine: Una metà con glow acceso, l'altra attenuata: il taglio sfumato resta al centro del testo.

## 5. Riferimenti e provenienza
- Stand Out in 2025 as a Video Editor With This Technique! (bart-vfx) — https://www.youtube.com/watch?v=_Og2AEXD0-8&t=107s (1:47–2:17)
- Creating From Scratch by BartVFX (bart-vfx) — https://www.youtube.com/watch?v=_X2sGlpk7a4&t=788s (13:08–13:52)
- Make Eye-Catching 3D Lists in After Effects (bart-vfx) — https://www.youtube.com/watch?v=cpI6ako87Uk&t=85s (1:25–1:49)
- I Spilled My 3D Editing Secrets (bart-vfx) — https://www.youtube.com/watch?v=Nf586dnwrl8&t=237s (3:57–4:40)
- How to edit a Banger Hook for Instagram (bart-vfx) — https://www.youtube.com/watch?v=levu6s1YWS4&t=295s (4:55–5:36)

In After Effects (dalla fonte):
- Duplica il layer '2025' (Ctrl+D), elimina due effetti e isola il layer (solo)
- Rectangle tool: maschera sulla parte superiore
- Mask Feather e Expansion regolati per lasciare circa metà delle lettere
- Deep Glow (o Glow standard) sul layer
- Pre-componi i due layer come 'year'
- Duplicare il testo, tenere solo il contorno bianco; maschera nella parte bassa con feather
- Deep Glow sulla copia illuminata
- Screenshot in opacita 20%; keyframe di opacita; Time Reverse Keyframes per la dissolvenza in uscita
- Motion blur attivo su tutti i layer
- Strumento rettangolo sul testo; tasto F per la sfumatura (Feather) del bordo

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `metaAlta` (group, dentro `scena`)
- `testoAlto` (text, dentro `metaAlta`)
- `metaBassa` (group, dentro `scena`)
- `testoBasso` (text, dentro `metaBassa`)

## 7. Principio di animazione
Un rettangolo con feather alto (circa 50) taglia il testo in una metà superiore e una inferiore, ciascuna con effetti diversi: glow solo su una metà, sweep più intenso sull'altra, dissolvenza sul bordo. Dà un effetto di divisione luminosa.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `metaAlta.mask`: t=`0` → [`50`, `0`, `400`, `taglio`, `sfumatura`]; t=`1` → [`50`, `0`, `400`, `taglio`, `sfumatura`]
- `metaBassa.maskInv`: t=`0` → [`50`, `0`, `400`, `taglio`, `sfumatura`]; t=`1` → [`50`, `0`, `400`, `taglio`, `sfumatura`]
- `testoAlto.shadow`: t=`0` → [`0`, `0`, `raggio`, `0`]; t=`1` → [`0`, `0`, `raggio`, `metaLuminosa` (per opzione)] (`easing`)
- `testoBasso.shadow`: t=`0` → [`0`, `0`, `raggio`, `0`]; t=`1` → [`0`, `0`, `raggio`, `metaLuminosa` (per opzione)] (`easing`)
- `metaAlta.opacity`: t=`0` → `1`; t=`1` → `metaLuminosa` (per opzione) (`easing`)
- `metaBassa.opacity`: t=`0` → `1`; t=`1` → `metaLuminosa` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "2025" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `metaLuminosa` | enum | "alta" | Metà con il glow |
| `taglio` | number | 54 | Fine del bordo del taglio (% dell'altezza del riquadro; il centro del testo è al 50) |
| `sfumatura` | number | 15 | Feather del taglio (% del raggio: 15 con taglio 54 centra la sfumatura sul 50) |
| `raggio` | number | 70 | Raggio del glow (px) |
| `intensita` | number | 0.8 | Intensità del glow (0-1) |
| `opacitaMetaSpenta` | number | 0.55 | Opacità della metà senza glow (0-1) |
| `coloreGlow` | color | "#ffb27a" | Colore del glow |
| `easing` | easing | "power2.out" | Easing del glow |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 330 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il taglio è una maschera ellittica sfumata molto larga (rx 400%) con centro sul bordo superiore: nel tratto del testo il bordo è praticamente orizzontale. La metà superiore usa la maschera normale, la inferiore la invertita (complementari: a riposo il testo è intero, senza alone).
- Valori di Bart: feather 50 (qui 15% del raggio, stimato), Deep Glow con exposure 0,6 (qui intensità 0,8 e raggio 70 px, stimati), copia a opacità 20% per la dissolvenza. Deep Glow è un plugin a pagamento: l'aspetto è un'approssimazione con drop-shadow.
- Non modellati: sweep più intenso sull'altra metà, copia screenshot a opacità 20% con keyframe e Time Reverse, motion blur, pre-composizione year. La metà senza glow è solo attenuata (opacitaMetaSpenta).
- Le due copie del testo condividono la stessa cella di una griglia, con padding per lasciare spazio al glow: la maschera si riferisce al riquadro con padding, quindi, con taglio 54 e feather 15, la sfumatura è centrata sulla metà del testo (feather di Bart: 50 in pixel, qui in % del raggio).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `testo-diviso-meta-maschera`, `testo-diviso-meta-maschera--glow-sotto`, `testo-diviso-meta-maschera--taglio-alto`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/testo-diviso-meta-maschera/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/testo-diviso-meta-maschera/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/testo-diviso-meta-maschera/previews/default/confronto.json)
- [confronto glow-sotto](../library/techniques/testo-diviso-meta-maschera/previews/glow-sotto/confronto.json)
- [confronto taglio-alto](../library/techniques/testo-diviso-meta-maschera/previews/taglio-alto/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9990 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/testo-diviso-meta-maschera/previews/default/foglio.jpg) · [glow-sotto](../library/techniques/testo-diviso-meta-maschera/previews/glow-sotto/foglio.jpg) · [taglio-alto](../library/techniques/testo-diviso-meta-maschera/previews/taglio-alto/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

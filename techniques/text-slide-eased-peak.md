---
id: motion-041
slug: text-slide-eased-peak
name: Testo che entra con curva a picco
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 8 video (voce di catalogo «text-slide-eased-peak»)"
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
keywords: ["testo","che","entra","con","keyframe","curva","picco","text","slide","eased","peak"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo che entra con curva a picco

## Ricerca · testo che entra con keyframe curva picco text slide eased peak

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-041`, categoria testo. Il testo sale (o scende) da una posizione spostata fino alla posizione finale: partenza rapidissima e arrivo morbido (Easy Ease con picco di velocità a sinistra nel Graph Editor), con opacità 0-100%. Due righe: una piccola e una grande che entra poco dopo.

## 2. Obiettivo visivo
Il testo sale (o scende) da una posizione spostata con keyframe di posizione, Easy Ease F9 e picco di velocità a sinistra nel Graph Editor: partenza rapida e arrivo morbido, spesso con opacità 0-100%.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo spostato e invisibile.
- Fine: Testo in posizione, opaco.

## 5. Riferimenti e provenienza
- How To Make Trendy 3D Shadows (bart-vfx) — https://www.youtube.com/watch?v=KYsaHAj3LAo&t=254s (4:14–4:36)
- Grab Attention with Text Animations (bart-vfx) — https://www.youtube.com/watch?v=OCmevvDMdtg&t=8s (0:08–0:25)
- BartVFX 3D Viral Reel Recreated (bart-vfx) — https://www.youtube.com/watch?v=Od7ERuG9mX4&t=180s (3:00–3:43)
- How to Instantly Hook Viewers on Instagram (bart-vfx) — https://www.youtube.com/watch?v=WJIz-d4mQpI&t=204s (3:24–3:44)
- Use This Animation to Gain Attention on Instagram in 2025 (bart-vfx) — https://www.youtube.com/watch?v=WsZ2mgLG1t8&t=0s (0:00–0:22)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=363s (6:03–6:43)

In After Effects (dalla fonte):
- Alt+Shift+P per keyframe di posizione
- Spostare il testo in basso e farlo scorrere in posizione
- Applicare un grafico preimpostato
- strumento Testo, ricentrare, Ctrl+D e posizionare il secondo testo in basso
- selezionare i layer, P e stopwatch per la posizione; spostare i keyframe a destra
- trascinare il testo verso il basso
- Keyframe Assistant > Easy Ease
- Graph Editor: riempire la vista e creare un picco a sinistra
- Ritipare il testo originale; font indicato come 'Laura' (trascrizione incerta)
- Righe superiori: maiuscole disattivate, dimensione ridotta

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `gruppo` (group, dentro `frame`)
- `riga1` (text, dentro `gruppo`)
- `riga2` (text, dentro `gruppo`)

## 7. Principio di animazione
Il testo sale (o scende) da una posizione spostata con keyframe di posizione, Easy Ease F9 e picco di velocità a sinistra nel Graph Editor: partenza rapida e arrivo morbido, spesso con opacità 0-100%.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `riga1.translate`: t=`0` → `distance`; t=`1` → [`0`, `0`] (`easing`)
- `riga1.opacity`: t=`0` → `0`; t=`0.8` → `1` (`power2.out`)
- `riga2.translate`: t=`0` → `distance`; t=`ritardo` → `distance`; t=`1` → [`0`, `0`] (`easing`)
- `riga2.opacity`: t=`0` → `0`; t=`ritardo` → `0`; t=`0.8` → `1` (`power2.out`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, cubic-bezier(0.05, 0.9, 0.2, 1)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "STORIA VERA" | Testo principale |
| `sottotesto` | string | "una notte qualunque" | Riga superiore |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `direction` | enum | "up" | Direzione di entrata (up = sale dal basso) |
| `distance` | number | 120 | Distanza di partenza (% del testo) |
| `ritardo` | number | 0.2 | Ritardo del testo principale (quota della durata) |
| `easing` | easing | "expo.out" | Easing (picco a sinistra) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 170 | Dimensione (px) |
| `fontSizeSotto` | number | 60 | Dimensione riga superiore (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreSotto` | color | "#d97757" | Colore della riga superiore |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- La curva «picco a sinistra» del Graph Editor è approssimata da expo.out (arrivo con coda lunga): non è la stessa bezier.
- Il font indicato è incerto («Laura», poi Montserrat Black): il default resta Arial Black per coerenza tra i due motori.
- Ritardo 0,2 e distanza 120% sono stime: il tutorial sposta il testo «in basso» senza valori.
- Il 3D del testo e l'allineamento a sinistra non sono modellati.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `text-slide-eased-peak`, `text-slide-eased-peak--da-sinistra`, `text-slide-eased-peak--scende-lenta`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/text-slide-eased-peak/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/text-slide-eased-peak/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto da-sinistra](../library/techniques/text-slide-eased-peak/previews/da-sinistra/confronto.json)
- [confronto default](../library/techniques/text-slide-eased-peak/previews/default/confronto.json)
- [confronto scende-lenta](../library/techniques/text-slide-eased-peak/previews/scende-lenta/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9976 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [da-sinistra](../library/techniques/text-slide-eased-peak/previews/da-sinistra/foglio.jpg) · [default](../library/techniques/text-slide-eased-peak/previews/default/foglio.jpg) · [scende-lenta](../library/techniques/text-slide-eased-peak/previews/scende-lenta/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

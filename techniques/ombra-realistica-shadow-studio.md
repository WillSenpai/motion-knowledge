---
id: motion-103
slug: ombra-realistica-shadow-studio
name: Ombra realistica (Shadow Studio)
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «ombra-realistica-shadow-studio»)"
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
keywords: ["ombra","realistica","shadow","studio"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Ombra realistica (Shadow Studio)

## Ricerca · ombra realistica shadow studio

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-103`, categoria effetto. Ombra più naturale della drop shadow standard, colorata secondo la palette (arancio o rosso al posto del nero): tre ombre sovrapposte a diversa distanza, sfocatura e opacità (contatto netto, media, lontana e diffusa), più una piccola ombra sul testo. L'intensità cresce da 0.

## 2. Obiettivo visivo
Il plugin Shadow Studio sostituisce la drop shadow standard con un'ombra più naturale e colorabile secondo la palette. In web si ottiene con ombre multiple a diversa sfocatura e opacità.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Foglio e testo senza ombra.
- Fine: Foglio con ombra a tre strati del colore scelto e ombra leggera sul testo.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=905s (15:05–15:49)
- How to Make Documentary Editing Style | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=feVFs8OMfmg&t=695s (11:35–11:56)
- Stop Making Flat Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=nLrhFft-lS8&t=594s (9:54–10:36)

In After Effects (dalla fonte):
- Shadow Studio 3 sul testo, colore del testo bianco
- Shadow Studio copiato sul secondo foglio
- Opacità dell'ombra ridotta sul foglio
- Effetto Drop Shadow sul livello, regolare i valori
- In alternativa il plugin Shadow Studio (a pagamento) per un'ombra piu realistica, copiato anche sul soggetto
- Applicare Shadow Studio al testo, sopra al Drop Shadow.
- Disattivare Drop Shadow e tenere attivo Shadow Studio.
- Cambiare il colore dell'ombra (nel video: arancio, poi rosso) in base allo stile.

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `foglio` (shape, dentro `frame`)
- `ombraContatto` (shape, dentro `foglio`)
- `ombraMedia` (shape, dentro `foglio`)
- `ombraLontana` (shape, dentro `foglio`)
- `testo` (text, dentro `foglio`)

## 7. Principio di animazione
Il plugin Shadow Studio sostituisce la drop shadow standard con un'ombra più naturale e colorabile secondo la palette. In web si ottiene con ombre multiple a diversa sfocatura e opacità.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `ombraContatto.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `ombraMedia.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `ombraLontana.opacity`: t=`0` → `0`; t=`1` → `intensita` (`easing`)
- `testo.shadow`: t=`0` → [`0`, `0`, `0`, `0`]; t=`1` → [`0`, `6`, `10`, `intensita`] (`easing`)

## 10. Curve di easing
- `easing`: power2.out (alternative: expo.out, sine.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHADOW" | Testo |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "power2.out" | Easing |
| `coloreOmbra` | color | "#7a3b10" | Colore dell'ombra (arancio scuro; es. rosso #8a1c14) |
| `intensita` | number | 1 | Intensità complessiva (0-1) |
| `distanza` | number | 40 | Distanza dell'ombra media (px) |
| `sfocatura` | number | 50 | Sfocatura dell'ombra media (px) |
| `larghezza` | number | 820 | Larghezza del foglio (px) |
| `altezza` | number | 480 | Altezza del foglio (px) |
| `coloreFoglio` | color | "#fbf8f1" | Colore del foglio |
| `color` | color | "#2a2430" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 150 | Dimensione (px) |
| `background` | color | "#e4ddd0" | Sfondo |

## 13. Limitazioni tecniche
- Shadow Studio 3 è un plugin a pagamento: l'aspetto è un'approssimazione con tre box-shadow (un livello trasparente ciascuno, con opacità propria) invece di uno solo, come suggerisce la sintesi («ombre multiple a diversa sfocatura e opacità»).
- La fonte non cita valori numerici: contatto 4px/6px, media 40px/50px, lontana 90px/140px e opacità 45%/30%/20% sono stimati. Il colore predefinito è l'arancio scuro (la fonte cita arancio, poi rosso, come variante).
- Il testo bianco su sfondo del video originale è reso con testo scuro su foglio chiaro, perché l'ombra sia visibile: dimostrativo.
- Le ombre sono figli assoluti del foglio con zIndex -1 (dietro al testo); l'ombra esterna di box-shadow non è disegnata sotto il foglio, che è opaco.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `ombra-realistica-shadow-studio`, `ombra-realistica-shadow-studio--morbida-lontana`, `ombra-realistica-shadow-studio--rosso`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/ombra-realistica-shadow-studio/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/ombra-realistica-shadow-studio/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/ombra-realistica-shadow-studio/previews/default/confronto.json)
- [confronto morbida-lontana](../library/techniques/ombra-realistica-shadow-studio/previews/morbida-lontana/confronto.json)
- [confronto rosso](../library/techniques/ombra-realistica-shadow-studio/previews/rosso/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9987 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/ombra-realistica-shadow-studio/previews/default/foglio.jpg) · [morbida-lontana](../library/techniques/ombra-realistica-shadow-studio/previews/morbida-lontana/foglio.jpg) · [rosso](../library/techniques/ombra-realistica-shadow-studio/previews/rosso/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

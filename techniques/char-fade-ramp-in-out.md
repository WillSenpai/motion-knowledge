---
id: motion-231
slug: char-fade-ramp-in-out
name: Dissolvenza a rampa delle lettere, entrata e uscita
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 3 video (voce di catalogo «char-fade-ramp-in-out»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["dissolvenza","rampa","delle","lettere","entrata","uscita","char","fade","ramp","out","accensione","spegnimento","sinistra destra","entrata e uscita","fade in fade out","in"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Dissolvenza a rampa delle lettere, entrata e uscita

## Ricerca · dissolvenza rampa delle lettere entrata uscita char fade ramp out accensione spegnimento sinistra destra entrata e uscita fade in fade out in

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-231`, categoria testo. Le lettere si accendono da sinistra a destra, restano leggibili e si spengono nello stesso verso (due animatori opacità, Ramp Up e Ramp Down).

## 2. Obiettivo visivo
Animatore opacità 0% con offset -100% → 100% in 1 s, Ramp Up, Ease 25/25 o 50/50: le lettere si accendono da sinistra a destra; un secondo animatore duplicato con Ramp Down e keyframe a 2 s le spegne nello stesso verso. Il tempo di lettura è la distanza tra fine entrata e inizio uscita; le righe successive si incatenano.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo invisibile.
- Fine: Testo di nuovo invisibile.

## 5. Riferimenti e provenienza
- Text Fade In and Fade Out Animation Tutorial in After Effects | Text Animation | No Plugins (smertimba-testi) — https://www.youtube.com/watch?v=8IdYwy7qz7s&t=0s (0:00–2:50)
- 10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial (smertimba-testi) — https://www.youtube.com/watch?v=lRYGnwitZpY&t=120s (2:00–2:20)
- 5 BEST TEXT ANIMATION PRESETS in After Effects (smertimba-testi) — https://www.youtube.com/watch?v=OknCLOVI9RY&t=50s (0:50–1:00)

In After Effects (dalla fonte):
- Animate > Opacity 0
- Offset -100 → 100% in 1 s, Ramp Up, Ease 50/50
- Ctrl+D, Animator 2 keyframe a 2 s, Ramp Down
- Duplicare livello per la riga successiva
- Opacity 0
- Offset -100 → 100%
- Ramp Up, Ease 25/25
- Animation Presets > Text > Animate In > Slow Fade On

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `chars` (text-split, dentro `frame`)

## 7. Principio di animazione
Animatore opacità 0% con offset -100% → 100% in 1 s, Ramp Up, Ease 25/25 o 50/50: le lettere si accendono da sinistra a destra; un secondo animatore duplicato con Ramp Down e keyframe a 2 s le spegne nello stesso verso. Il tempo di lettura è la distanza tra fine entrata e inizio uscita; le righe successive si incatenano.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `chars.opacity` (stagger): t=`0` → `0`; t=`fineEntrata` → `1` (`easing`); t=`inizioUscita` → `1`; t=`1` → `0` (`easing`)

## 10. Curve di easing
- `easing`: sine.inOut (alternative: power1.inOut, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SLOW FADE" | Testo |
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `staggerFrames` | integer | 2 | Ritardo tra lettere (fotogrammi) |
| `fineEntrata` | number | 0.19 | Fine entrata (frazione della finestra di ogni lettera) |
| `inizioUscita` | number | 0.81 | Inizio uscita (frazione della finestra) |
| `easing` | easing | "sine.inOut" | Curva (Ease 50/50) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 130 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Stagger, frazioni di entrata e uscita (circa 0,5 s di dissolvenza per lettera, uscita che parte verso i 2 s), dimensione, durata totale di 3 s e sine.inOut sono stime; 1 s di scansione e uscita a 2 s dal tutorial.
- Il tempo di lettura è la distanza tra fineEntrata e inizioUscita. Le righe successive incatenate si ottengono con una ricetta (fuori da questa spec).
- durationInFrames - staggerFrames × (lettere - 1) ≥ 2.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `char-fade-ramp-in-out`, `char-fade-ramp-in-out--lettura-lunga`, `char-fade-ramp-in-out--scansione-rapida`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/char-fade-ramp-in-out/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/char-fade-ramp-in-out/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/char-fade-ramp-in-out/previews/default/confronto.json)
- [confronto lettura-lunga](../library/techniques/char-fade-ramp-in-out/previews/lettura-lunga/confronto.json)
- [confronto scansione-rapida](../library/techniques/char-fade-ramp-in-out/previews/scansione-rapida/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 1.0000 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (26/11: foglio default guardato; accensione da sinistra a destra, lettura, spegnimento nello stesso verso) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/char-fade-ramp-in-out/previews/default/foglio.jpg) · [lettura-lunga](../library/techniques/char-fade-ramp-in-out/previews/lettura-lunga/foglio.jpg) · [scansione-rapida](../library/techniques/char-fade-ramp-in-out/previews/scansione-rapida/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

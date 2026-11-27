---
id: motion-249
slug: testo-lungo-percorso
name: Testo che viaggia lungo un percorso
category: testo
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "smertimba-testi: 1 video (voce di catalogo «testo-lungo-percorso»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires: []
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["testo","che","viaggia","lungo","percorso","tracciato","curva","text on path","path options","first margin","cerchio","onda","testo che gira","segue la linea","textPath"]
tags: [motion-design, after-effects-inspired, testo]
generated_by: genera-note
updated: 2026-11-27
---
# Testo che viaggia lungo un percorso

## Ricerca · testo che viaggia lungo percorso tracciato curva text on path path options first margin cerchio onda testo che gira segue la linea textPath

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-249`, categoria testo. Il testo segue un tracciato curvo (Path Options di After Effects con Perpendicular to Path: ogni lettera si orienta lungo la curva) e lo percorre da fuori quadro a sinistra a fuori quadro a destra animando la posizione sul tracciato (First Margin → startOffset di <textPath>). Il tracciato può restare invisibile o comparire come linea guida.

## 2. Obiettivo visivo
Una maschera curva tracciata con la penna diventa il percorso del testo (Path Options), Perpendicular to Path attivo; First Margin animato in 5 s da fuori schermo all'altro lato fa scorrere le lettere lungo la curva; funziona anche su un'ellisse.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Testo all'inizio del tracciato, fuori quadro a sinistra (il tracciato parte a x -1500).
- Fine: Testo in fondo al tracciato (startOffset 100%): le lettere oltre la fine del tracciato non si disegnano, quindi è uscito a destra.

## 5. Riferimenti e provenienza
- Text Along Path Tutorial in After Effects | Text On Path (smertimba-testi) — https://www.youtube.com/watch?v=_CEpgznn-XU&t=0s (0:00–2:05)

In After Effects (dalla fonte):
- Pen tool sul testo: maschera curva
- Text > Path Options > Path: Mask 1
- Perpendicular to Path on, Force Alignment off
- First Margin: da fuori a sinistra → fuori a destra in 5 s
- Motion blur

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `tela` (svg, dentro `frame`)
- `guida` (path, dentro `tela`)
- `scritta` (svg-text, dentro `tela`)

## 7. Principio di animazione
Una maschera curva tracciata con la penna diventa il percorso del testo (Path Options), Perpendicular to Path attivo; First Margin animato in 5 s da fuori schermo all'altro lato fa scorrere le lettere lungo la curva; funziona anche su un'ellisse.

## 8. Scomposizione temporale
Default: 150 fotogrammi a 30 fps (0-149).

## 9. Keyframe e trasformazioni
- `guida.opacity`: t=`0` → `guida`; t=`1` → `guida`
- `scritta.startOffset`: t=`0` → `partenza`; t=`1` → `arrivo` (`easing`)

## 10. Curve di easing
- `easing`: linear (alternative: power2.inOut, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "IL TESTO SEGUE LA CURVA" | Testo |
| `durationInFrames` | integer | 150 | Durata (fotogrammi) |
| `percorso` | string | "M -1500 1080 C -900 760, -400 1260, 100 1000 S 700 760, 1000 960 S 1500 1140, 2100 900" | Tracciato SVG (spazio 1080x1920) |
| `partenza` | number | 0 | Posizione iniziale sul tracciato (%) |
| `arrivo` | number | 100 | Posizione finale sul tracciato (%) |
| `easing` | easing | "linear" | Curva del movimento |
| `guida` | number | 0.25 | Opacità della linea guida (0 = invisibile) |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 92 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del testo |
| `coloreGuida` | color | "#e8743b" | Colore della linea guida |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- First Margin di After Effects → startOffset in % della lunghezza del tracciato (in AE è in pixel). Perpendicular to Path è il comportamento predefinito di <textPath>; Force Alignment non è modellato.
- Le lettere fuori dal tracciato non si disegnano: per far entrare il testo da fuori quadro il tracciato inizia e finisce fuori quadro.
- Durata 5 s dal tutorial; tracciato, corpo e linea guida stimati. Easing lineare: il tutorial non applica easy ease al margine.
- Motion blur non modellato.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `testo-lungo-percorso`, `testo-lungo-percorso--cerchio`, `testo-lungo-percorso--senza-guida`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/testo-lungo-percorso/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/testo-lungo-percorso/motion-spec.json).

## 16. Relazioni

### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cerchio](../library/techniques/testo-lungo-percorso/previews/cerchio/confronto.json)
- [confronto default](../library/techniques/testo-lungo-percorso/previews/default/confronto.json)
- [confronto senza-guida](../library/techniques/testo-lungo-percorso/previews/senza-guida/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9999 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fogli default e cerchio guardati; il testo scorre lungo l'onda e attorno al cerchio con le lettere orientate sulla curva; motori identici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cerchio](../library/techniques/testo-lungo-percorso/previews/cerchio/foglio.jpg) · [default](../library/techniques/testo-lungo-percorso/previews/default/foglio.jpg) · [senza-guida](../library/techniques/testo-lungo-percorso/previews/senza-guida/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

---
id: motion-019
slug: edge-blur-mask
name: Edge Blur Mask
category: effetto
difficulty: intermediate
version: 1.0.1
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 16 video (voce di catalogo «sfocatura-bordi-maschera»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["adjustment","bordi","centro","con","dei","ellittica","invertita","maschera","nitido","regolazione","sfocatura","vignetta","edge","blur","mask"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Edge Blur Mask

## Ricerca · adjustment bordi centro con dei ellittica invertita maschera nitido regolazione sfocatura vignetta edge blur mask

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-019`, categoria effetto. Un livello di regolazione sfoca i bordi del quadro lasciando nitido il centro: una sfocatura limitata da una maschera ellittica invertita con feather ampio. La maschera si chiude dai bordi verso il centro mentre la sfocatura entra. Equivale a un adjustment layer con Gaussian Blur e maschera ellittica invertita. Implementata con una copia sfocata del contenuto, sovrapposta e mascherata.

## 2. Obiettivo visivo
Un adjustment layer con Gaussian, Fast Box o Radial Blur (amount circa 4-25) è limitato da una maschera ellittica invertita con feather ampio: il centro resta nitido e il bordo sfuma, guidando lo sguardo. Repeat Edge Pixels spento evita bordi duri; a volte con Scatter.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Nessuna sfocatura visibile (maschera fuori dal quadro).
- Fine: Centro nitido, bordi sfocati.

## 5. Riferimenti e provenienza
- This Transition Makes Your Edits 10x Better | After Effects (bart-vfx) — https://www.youtube.com/watch?v=5BUKcZuUNP4&t=894s (14:54–15:34)
- My Secret Editing Sauce | After Effects (bart-vfx) — https://www.youtube.com/watch?v=63GQXtRq3f4&t=516s (8:36–9:39)
- Documentary Editing + 3D is Insane! | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=ACz18GHdbjI&t=1254s (20:54–21:39)
- This animation opens Iman Gadzhi�s most popular video (bart-vfx) — https://www.youtube.com/watch?v=ERzbAhSttC4&t=470s (7:50–8:11)
- That UI Animation came out so SMOOTH (bart-vfx) — https://www.youtube.com/watch?v=F9NYRzG1pRs&t=171s (2:51–3:36)
- How to actually make eye-catching 3D Scenes | After Effects (bart-vfx) — https://www.youtube.com/watch?v=I5_TTAhPrxI&t=717s (11:57–12:37)

In After Effects (dalla fonte):
- Adjustment layer chiamato radial blur con Radial Blur, amount 3
- Ellisse con Ellipse tool, maschera invertita per mantenere nitido il centro
- Feather aumentato ed espansione ridotta
- Adjustment layer blur con CC Radial Blur, amount 4
- Ellipse tool con doppio clic: maschera circolare invertita
- Mask feather a 200, espansione ridotta per avvicinare il blur al soggetto
- Transform su un altro adjustment layer per eliminare i bordi
- Creare un livello di regolazione con effetto Radial Blur, Amount a 5
- Disegnare un'ellisse con doppio clic con lo Ellipse Tool e invertire la maschera
- Impostare Feather a 130 e ridurre leggermente Expansion

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `nitido` (group, dentro `frame`)
- `testoNitido` (text, dentro `nitido`)
- `sfocato` (group, dentro `frame`)
- `testoSfocato` (text, dentro `sfocato`)

## 7. Principio di animazione
Un adjustment layer con Gaussian, Fast Box o Radial Blur (amount circa 4-25) è limitato da una maschera ellittica invertita con feather ampio: il centro resta nitido e il bordo sfuma, guidando lo sguardo. Repeat Edge Pixels spento evita bordi duri; a volte con Scatter.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `sfocato.maskInv`: t=`0` → [`50`, `50`, `200`, `200`, `sfumatura`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumatura`] (`easing`)
- `nitido.mask`: t=`0` → [`50`, `50`, `200`, `200`, `sfumatura`]; t=`1` → [`50`, `50`, `raggioFinale`, `raggioFinale`, `sfumatura`] (`easing`)

## 10. Curve di easing
- `easing`: power3.inOut (alternative: power2.out, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "TOP\nSHARP CENTER\nBOTTOM" | Testo (a capo con \n; le righe estreme mostrano la sfocatura) |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `sfocatura` | number | 28 | Sfocatura ai bordi (px) |
| `raggioFinale` | number | 40 | Raggio finale dell'ellisse nitida (% del riquadro: 40 = 40% di larghezza e altezza) |
| `sfumatura` | number | 45 | Sfumatura del bordo della maschera (%) |
| `easing` | easing | "power3.inOut" | Easing |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 120 | Dimensione (px) |
| `background` | color | "#0b0909" | Sfondo |
| `interlinea` | number | 4.2 | Interlinea (multiplo del corpo: porta le righe verso i bordi) |

## 13. Limitazioni tecniche
- Niente backdrop-filter: il render di Remotion non lo applicava (la sfocatura spariva in un motore e restava nell'altro). Si sovrappone invece una copia del contenuto sfocata con blur() e mascherata.
- Il raggio dell'ellisse è in % delle dimensioni del riquadro (CSS radial-gradient), non della metà: 40 lascia nitido circa il 40% centrale e sfuma verso i bordi.
- Per un contenuto diverso dal testo, duplicare gli elementi nel gruppo «sfocato» (stessi elementi, stesso ordine).
- Il livello nitido ha la maschera complementare (normale) con gli stessi keyframe: la copia sfocata sostituisce il nitido ai bordi invece di sommarsi (altrimenti si vede un alone).

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `edge-blur-mask`, `edge-blur-mask--forte`, `edge-blur-mask--lieve`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/edge-blur-mask/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/edge-blur-mask/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/edge-blur-mask/previews/default/confronto.json)
- [confronto forte](../library/techniques/edge-blur-mask/previews/forte/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 2 casi × 5 fotogrammi per motore | SSIM minimo 0.9983 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (foglio forte: la sfocatura sostituisce il testo nitido ai bordi, identica nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/edge-blur-mask/previews/default/foglio.jpg) · [forte](../library/techniques/edge-blur-mask/previews/forte/foglio.jpg)

## 19. Problemi noti
- Corretto: con backdrop-filter la sfocatura spariva in Remotion (SSIM 0,99 ma assente a occhio); ora è una copia sfocata mascherata.
- Corretto: GSAP interpolava male le maschere radiali, ora usano il campionatore.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.1 | 2026-11-27 | Prima versione |

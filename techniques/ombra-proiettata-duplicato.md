---
id: motion-045
slug: ombra-proiettata-duplicato
name: Ombra a terra da duplicato
category: effetto
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 7 video (voce di catalogo «ombra-proiettata-duplicato»)"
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
keywords: ["ombra","terra","duplicato","proiettata"]
tags: [motion-design, after-effects-inspired, effetto]
generated_by: genera-note
updated: 2026-11-27
---
# Ombra a terra da duplicato

## Ricerca · ombra terra duplicato proiettata

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-045`, categoria effetto. Un duplicato del soggetto sotto l'originale, riempito di nero, rovesciato sull'asse X (180°), schiacciato, sfocato e mascherato, diventa un'ombra a terra: compare con opacità bassa (35%), si sposta e si sfoca. Inclinazione e schiacciamento decidono dove e quanto lunga cade l'ombra.

## 2. Obiettivo visivo
Un duplicato del soggetto sotto l'originale, riempito di nero e sfocato (radial blur o gaussian), diventa un'ombra: ruotata sull'asse X o di 180 gradi, schiacciata e mascherata. Con CC Radial Fast Blur l'ombra si dirama in raggi e segue il centro; opacità bassa per l'effetto naturale.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Solo il soggetto, nessuna ombra.
- Fine: Ombra nera rovesciata sotto il soggetto, schiacciata, sfocata e sfumata verso la punta, opacità dai parametri.

## 5. Riferimenti e provenienza
- 5 Editing Ideas You Should Try | After Effects (bart-vfx) — https://www.youtube.com/watch?v=201iywIy74c&t=352s (5:52–6:56)
- Make Your Videos Pop With That Shadow Trick (bart-vfx) — https://www.youtube.com/watch?v=CgaCC9IBpaw&t=129s (2:09–3:36)
- Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial (bart-vfx) — https://www.youtube.com/watch?v=N4PYgoJudbk&t=560s (9:20–10:01)
- Complex 3D Edit Made Easy (bart-vfx) — https://www.youtube.com/watch?v=ZdTzeKZKWKI&t=30s (0:30–1:21)
- How to Actually Create Viral Instagram Edits | After Effects (bart-vfx) — https://www.youtube.com/watch?v=blCH-34Y6yo&t=350s (5:50–7:42)
- How to Create Viral Instagram Paper Fold Effect (bart-vfx) — https://www.youtube.com/watch?v=iGwW5WHQ9os&t=140s (2:20–3:03)

In After Effects (dalla fonte):
- Duplicare il livello, rinominare il livello inferiore shadow e disattivarne la visibilità per lavorare meglio
- Fill effect: colore nero
- CC Radial Fast Blur, con amount e centro da regolare per decidere dove cade l'ombra
- Opacità del livello a 35%
- Alternativa a pagamento: Shadow Studio 3 per la stessa ombra con più opzioni
- Duplicare il layer del soggetto, rinominarlo 'Shadow', tasto R e ruotare la X per appoggiarlo al pavimento
- Avvicinare i talloni; eventualmente abbassarlo
- Scale: sbloccare le proporzioni, aumentare X e diminuire Y per accorciare l'ombra; riattivare le proporzioni
- Effetto Fill con colore nero
- Maschera con lo strumento penna intorno alla scarpa e all'ombra

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `coppia` (shape, dentro `frame`)
- `ombraBox` (shape, dentro `coppia`)
- `ombra` (text, dentro `ombraBox`)
- `soggetto` (text, dentro `coppia`)

## 7. Principio di animazione
Un duplicato del soggetto sotto l'originale, riempito di nero e sfocato (radial blur o gaussian), diventa un'ombra: ruotata sull'asse X o di 180 gradi, schiacciata e mascherata. Con CC Radial Fast Blur l'ombra si dirama in raggi e segue il centro; opacità bassa per l'effetto naturale.

## 8. Scomposizione temporale
Default: 30 fotogrammi a 30 fps (0-29).

## 9. Keyframe e trasformazioni
- `ombra.opacity`: t=`0` → `0`; t=`1` → `opacita` (`easing`)
- `ombra.blur`: t=`0` → `0`; t=`1` → `sfocatura` (`easing`)
- `ombra.translate`: t=`0` → [`0`, `0`]; t=`1` → [`distanzaX`, `distanzaY`] (`easing`)
- `ombra.mask`: t=`0` → [`50`, `100`, `120`, `120`, `sfumaturaMaschera`]; t=`1` → [`50`, `100`, `120`, `120`, `sfumaturaMaschera`]

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "SHADOW" | Testo del soggetto |
| `durationInFrames` | integer | 30 | Durata (fotogrammi) |
| `easing` | easing | "expo.out" | Easing di comparsa |
| `opacita` | number | 35 | Opacità dell'ombra (%) |
| `sfocatura` | number | 14 | Sfocatura dell'ombra (px) |
| `schiacciamento` | number | 0.45 | Altezza dell'ombra (0-1 del soggetto) |
| `inclinazione` | number | -30 | Inclinazione dell'ombra (gradi) |
| `distanzaX` | number | 0 | Spostamento X dell'ombra (px) |
| `distanzaY` | number | 10 | Spostamento Y dell'ombra (px) |
| `sfumaturaMaschera` | number | 70 | Sfumatura della maschera verso la punta (%) |
| `coloreOmbra` | color | "#000000" | Colore dell'ombra |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 190 | Dimensione (px) |
| `color` | color | "#f4efe6" | Colore del soggetto |
| `coloreFloor` | color | "#4a4a52" | Colore della linea di pavimento |
| `background` | color | "#cfd2d8" | Sfondo |

## 13. Limitazioni tecniche
- Il duplicato è un secondo elemento di testo (stesso parametro, stesso font) dentro un contenitore rovesciato con transform statico scaleY(-k) skewX(a) e origine sul bordo inferiore: l'ombra cade sotto la linea di base.
- Gaussian Blur: sfocatura in px stimata (softness 300 di Bart non ha una conversione esatta). CC Radial Fast Blur (ombra che si dirama in raggi dal centro e lo segue) NON è modellato: qui l'ombra è sfocata in modo uniforme.
- La maschera penna intorno alla scarpa è una maschera ellittica sfumata (non una forma libera): sfuma la punta dell'ombra. La rotazione 3D sull'asse X su un pavimento in prospettiva è approssimata da scala verticale negativa e inclinazione.
- Valori di Bart: opacità 35%, rotazione 180° (qui scaleY negativo), distanza 85, direzione 180, softness 300. Stimati: schiacciamento 0,45, inclinazione, sfocatura 14 px, sfumatura 70%, distanza Y 10 px, colori e soggetto dimostrativo (testo al posto di un personaggio).
- Shadow Studio 3 (plugin a pagamento) non modellato. La linea di pavimento (textShadow del soggetto) è solo un riferimento visivo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `ombra-proiettata-duplicato`, `ombra-proiettata-duplicato--lunga-sfumata`, `ombra-proiettata-duplicato--netta-sottile`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/ombra-proiettata-duplicato/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/ombra-proiettata-duplicato/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/ombra-proiettata-duplicato/previews/default/confronto.json)
- [confronto lunga-sfumata](../library/techniques/ombra-proiettata-duplicato/previews/lunga-sfumata/confronto.json)
- [confronto netta-sottile](../library/techniques/ombra-proiettata-duplicato/previews/netta-sottile/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9980 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/ombra-proiettata-duplicato/previews/default/foglio.jpg) · [lunga-sfumata](../library/techniques/ombra-proiettata-duplicato/previews/lunga-sfumata/foglio.jpg) · [netta-sottile](../library/techniques/ombra-proiettata-duplicato/previews/netta-sottile/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

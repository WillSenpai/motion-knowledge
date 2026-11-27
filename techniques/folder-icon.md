---
id: motion-132
slug: folder-icon
name: Cartella da rettangoli
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 2 video (voce di catalogo «folder-icon»)"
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
keywords: ["cartella","rettangoli","folder","icon"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Cartella da rettangoli

## Ricerca · cartella rettangoli folder icon

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-132`, categoria ui. Icona di cartella costruita con rettangoli arrotondati: retro e linguetta con gradiente giallo, fogli bianchi e grigi di larghezza diversa (rettangoli duplicati e schiacciati) con ombra a distanza zero, fronte con gradiente a due punti. La cartella compare con una crescita morbida e i fogli escono da dietro il fronte.

## 2. Obiettivo visivo
Rettangoli arrotondati duplicati e schiacciati formano fogli, fronte e retro (gradiente giallo a due punti); il fronte si modella convertendo in Bezier e abbassando i due punti superiori, con drop shadow a distanza zero.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Cartella invisibile e piccola, fogli nascosti dietro il fronte.
- Fine: Cartella a scala 1, fogli saliti di «salita» (foglio 1), 0,72 volte e 0,45 volte.

## 5. Riferimenti e provenienza
- Create Once. Reuse Forever. Folder Template for AE Projects (bart-vfx) — https://www.youtube.com/watch?v=8n2GSK9ZZLk&t=0s (0:00–1:45)
- Use that 3D Camera Movement to Draw Attention (bart-vfx) — https://www.youtube.com/watch?v=jik00NtT4zc&t=0s (0:00–2:14)

In After Effects (dalla fonte):
- Round Rectangle tool: crea la forma base tenendo Shift, centrala e rinominala Folder BG
- Crea i fogli con un secondo Round Rectangle dentro la prima forma, colore bianco, poi una terza forma grigia
- Ctrl+D sul rettangolo e spostalo in basso; ripeti deselezionando Constrain Proportions e schiaccia in X
- Position in Shape Transform per spostare il foglio a sinistra; Ctrl per regolazioni precise
- Drop Shadow sul foglio lasciando i valori di default
- Clic destro sul Rectangle Path 1 e Convert to Bezier Path
- Elimina i punti in eccesso, poi seleziona i due punti superiori e trascinali in basso con doppio clic
- Attiva i righelli e trascina una guida; con Alt e lo Pen tool allinea i punti alla guida
- Tieni Shift sul punto destro per una linea retta
- Ctrl+R per chiudere il percorso

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cartella` (shape, dentro `frame`)
- `retro` (shape, dentro `cartella`)
- `linguetta` (shape, dentro `cartella`)
- `foglio3` (shape, dentro `cartella`)
- `foglio2` (shape, dentro `cartella`)
- `foglio1` (shape, dentro `cartella`)
- `fronte` (shape, dentro `cartella`)

## 7. Principio di animazione
Rettangoli arrotondati duplicati e schiacciati formano fogli, fronte e retro (gradiente giallo a due punti); il fronte si modella convertendo in Bezier e abbassando i due punti superiori, con drop shadow a distanza zero.

## 8. Scomposizione temporale
Default: 42 fotogrammi a 30 fps (0-41).

## 9. Keyframe e trasformazioni
- `cartella.scale`: t=`0` → `0.6`; t=`0.7` → `1` (`easing`)
- `cartella.opacity`: t=`0` → `0`; t=`0.3` → `1` (`power2.out`)
- `foglio1.translate`: t=`0` → [`0`, `0`]; t=`0.35` → [`0`, `0`]; t=`1` → [`0`, `salita`] (`easing`)
- `foglio2.translate`: t=`0` → [`0`, `0`]; t=`0.45` → [`0`, `0`]; t=`1` → [`0`, `salita`] (`easing`)
- `foglio3.translate`: t=`0` → [`0`, `0`]; t=`0.55` → [`0`, `0`]; t=`1` → [`0`, `salita`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power3.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 42 | Durata (fotogrammi) |
| `salita` | number | 150 | Quanto salgono i fogli (px) |
| `easing` | easing | "expo.out" | Easing di entrata |
| `coloreRetro` | color | "#d9961a" | Retro e linguetta: colore scuro |
| `coloreRetro2` | color | "#f0b323" | Retro: colore chiaro |
| `coloreFronteA` | color | "#ffe27a" | Fronte: punto alto del gradiente |
| `coloreFronteB` | color | "#ffb62e" | Fronte: punto basso del gradiente |
| `coloreFoglio1` | color | "#ffffff" | Foglio 1 (bianco) |
| `coloreFoglio2` | color | "#d6dbe3" | Foglio 2 (grigio) |
| `coloreFoglio3` | color | "#f4f6fa" | Foglio 3 (bianco sporco) |
| `ombraSfumatura` | number | 150 | Morbidezza dell'ombra (px) |
| `ombraOpacita` | number | 0.35 | Opacità dell'ombra (0-1) |
| `background` | color | "#e8ecf2" | Sfondo |

## 13. Limitazioni tecniche
- Il fronte di Bart è un rettangolo convertito in Bezier con i due punti superiori abbassati; qui è reso come un rettangolo arrotondato più basso (approssimazione): una curva di Bezier a forma libera non è espressa dal motore con un gradiente a due punti.
- Valori di Bart: drop shadow distanza 0, softness 150, opacità 100% (nel digest) sul foglio. Con softness 150 e opacità piena l'ombra copre tutto: l'opacità di default è 0,35 (valore stimato, regolabile), la morbidezza resta 150 px (la softness di After Effects è resa 1:1 come raggio di sfocatura).
- Colori, dimensioni (640x520), posizioni e larghezze dei fogli sono stimati: il tutorial mostra una cartella gialla con fogli bianchi e grigi senza dare i valori.
- Il gradiente giallo a due punti è un linear-gradient verticale tra i parametri; la salita dei fogli e la crescita sono un'animazione aggiunta (nel tutorial la cartella è statica).
- I fogli e il fronte hanno ordine di sovrapposizione dall'elenco degli elementi (foglio 3, foglio 2, foglio 1, fronte): il fronte copre la base dei fogli mentre salgono.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `folder-icon`, `folder-icon--aperta-lenta`, `folder-icon--blu`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/folder-icon/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/folder-icon/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto aperta-lenta](../library/techniques/folder-icon/previews/aperta-lenta/confronto.json)
- [confronto blu](../library/techniques/folder-icon/previews/blu/confronto.json)
- [confronto default](../library/techniques/folder-icon/previews/default/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9978 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [aperta-lenta](../library/techniques/folder-icon/previews/aperta-lenta/foglio.jpg) · [blu](../library/techniques/folder-icon/previews/blu/foglio.jpg) · [default](../library/techniques/folder-icon/previews/default/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

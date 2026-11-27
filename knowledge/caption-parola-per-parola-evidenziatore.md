---
id: knowledge-caption-parola-per-parola-evidenziatore
slug: caption-parola-per-parola-evidenziatore
name: "Caption parola per parola con evidenziatore (stile After Effects)"
category: knowledge
type: knowledge
keywords: [caption, sottotitoli, karaoke, parola per parola, evidenziatore, highlight, pill, kinetic typography, after effects, animatore di testo, fantasma, parole chiave]
related: [split-text-into-layers]
source: "Catalogo HyperFrames (caption-highlight, caption-pill-karaoke, caption-editorial-emphasis) e animatori di testo per parola di After Effects; applicato in produzione/ore-libere-hf/build.mjs (26/11/2026)"
updated: 2026-11-26
---
# Caption parola per parola con evidenziatore (stile After Effects)

## Ricerca · caption animate professionali, sincronizzate parola per parola con la voce

## Regola
- **Frase intera subito, in fantasma:** opacità circa 38%, 16 px più in basso, scala 0,92, rotazione X −28° con `transformPerspective` propria di ogni parola (una prospettiva comune deforma le parole laterali).
- **Atterraggio** sulla parola detta (tempi delle parole della voce montata, −0,04 s): opacità 1, y 0, rotazione 0, `back.out(1.6)`, 0,28 s.
- **Evidenziatore:** un rettangolo arrotondato per parola dietro il testo (`z-index -1`, origine a sinistra), `scaleX` da 0 a 1 in 0,16 s `power3.out`. Testo avorio sopra. Si chiude (opacità e scaleX 1,04) quando parte la parola successiva, così sembra un solo evidenziatore che scivola. L'ultima parola lo tiene fino all'uscita.
- **Parole chiave:** colore d'accento, pop a 1,16 con `back.out(3)`, micro-scossa ±4 px in 3 fotogrammi.
- **Uscita** a cascata: 0,02 s tra parole, y −22, sfocatura 4 px, 0,16 s.
- **Colore** che segue lo sfondo, anche a metà frase. Ombra doppia (stretta più larga) per staccare dagli sfondi animati.

## Nel sistema
`produzione/ore-libere-hf/build.mjs`, blocco «caption»; frasi in `dati/frasi-caption.txt`, tempi in `dati/caption.json`.

## Collegamenti
### RELATED_TO
- [[split-text-into-layers]]

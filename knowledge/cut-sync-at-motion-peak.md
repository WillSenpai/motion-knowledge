---
id: knowledge-cut-sync-at-motion-peak
slug: cut-sync-at-motion-peak
name: "Taglio sincronizzato sul picco del movimento"
category: knowledge
type: knowledge
keywords: ["taglio","sincronizzato","sul","picco","del","movimento","cut","sync","motion","peak"]
fonte: bart-vfx
frequenza: 2
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Taglio sincronizzato sul picco del movimento

## Ricerca · taglio sincronizzato sul picco del movimento cut sync motion peak principio regola

> Principio ricavato da 2 video di bart-vfx (2 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Far cadere il taglio o il cambio nel punto di movimento più rapido (picco della curva) e farlo coincidere al frame con la transizione tra talking head e b-roll: uno scarto di un frame si nota.

## Come si fa in After Effects (dalla fonte)
- Selezionare i keyframe di posizione e applicare F9
- Nel Graph Editor spostare il picco a sinistra
- Spostare il livello in avanti in modo che il jump cut cada sul picco del movimento
- tagliare il b-roll sopra il video
- far coincidere il taglio del testo con il punto della transizione, senza scarti

## Fonti
- [Use these Effects to create Banger Animations](https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=320s) (5:20–6:07)
- [3 Editing Mistakes You're Overlooking](https://www.youtube.com/watch?v=qii2zjYCbx0&t=110s) (1:50–2:12)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]


## Teoria e fonti (23/11/2026)
- Il match cut è un taglio nel punto di massima velocità di un movimento condiviso tra due inquadrature (Figma Blog).
- Vane Motion lo applica sulla camera: si taglia dove la curva di velocità ha il picco e, se il keyframe non coincide con il punto più veloce, lo sposta di un frame (OV5U-0SGrcE, 46:22–46:43; WPyYEuz_iOs, 54:51).
- Il picco si legge nello speed graph ([[graph-editor-value-graph-o-speed-graph]]) e coincide con lo smear/stretch massimo ([[smear-stretch-alla-velocita-massima]]).
- Fonti: Figma Blog https://www.figma.com/blog/principles-in-motion/ ; [5 Animations You Need to Learn (Vane Motion)](https://www.youtube.com/watch?v=OV5U-0SGrcE&t=2782s) (46:22).

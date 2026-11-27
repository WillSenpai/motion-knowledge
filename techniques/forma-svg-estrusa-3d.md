---
id: motion-252
slug: forma-svg-estrusa-3d
name: Icona SVG estrusa in 3D
category: 3d
difficulty: media
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: Amin Ameri (lettere estruse) e SonduckFilm (oggetti 3D); icone di theSVG (MIT)
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: validated
status_hyperframes: validated
requires:
  - easing-curves
related:
  - lettere-giro-cambio-parola
  - corridoio-colonne-3d-volumetrico
  - card-flip-3d
  - separazione-z-con-scala
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["estrusione","oggetto 3d","icona 3d","forma 3d","spessore","svg 3d","extrude","3d shape","theSVG","rotazione 3d","fluttua","logo 3d","forma","svg","estrusa","3d"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Icona SVG estrusa in 3D

## Ricerca · estrusione oggetto 3d icona 3d forma 3d spessore svg 3d extrude 3d shape theSVG rotazione 3d fluttua logo 3d forma svg estrusa 3d

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-252`, categoria 3d. Un'icona SVG diventa un oggetto 3D con spessore: 32 copie della sua silhouette (mask-image, colore del fianco) impilate lungo Z formano il fianco, davanti c'è la faccia illuminata (stile «depth» o «glass» di theSVG). L'oggetto entra ruotando su Y e X (arrivo con coda lunga, come lo spin delle lettere estruse di Amin Ameri), poi si assesta e fluttua; un'ombra morbida a terra lo segue. Sostituisce l'estrusione di After Effects (Advanced 3D / Cinema 4D) con piani impilati, che il motore web disegna in prospettiva reale.

## 2. Obiettivo visivo
Un'icona piatta diventa un oggetto con spessore impilando molte copie della sua silhouette lungo Z (il fianco) e mettendo davanti la faccia illuminata; l'oggetto entra girando su due assi con coda lunga e poi fluttua senza fermarsi.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Oggetto piccolo, girato di taglio (Y −150°, X 28°): si vede il fianco.
- Fine: Oggetto a grandezza piena, di tre quarti (fianco visibile), sollevato di `fluttuazione` px; l'ombra a terra si stringe.

## 5. Riferimenti e provenienza
- Smooth 3D Text Morph Animation in After Effects (Amin Ameri) — https://www.youtube.com/watch?v=SXInx1rlxJI&t=30s (0:30–3:30)
- Make Hyper Cinematic 3D Motion Graphics in After Effects (SonduckFilm) — https://www.youtube.com/watch?v=EEs0YY4wE6M&t=12s (0:12–1:46)

In After Effects (dalla fonte):
- Advanced 3D: Extrusion Depth 120, bevel angolare (testo) / oggetti estrusi o importati in GLB
- Anchor point al centro della profondità (vista Top) per una rotazione equilibrata
- Camera grandangolare per enfatizzare la profondità
- Rotazione con curva veloce-lenta-veloce, poi assestamento

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `ombra` (shape, dentro `frame`)
- `oggetto` (group, dentro `frame`)
- `fianco` (repeater, dentro `oggetto`)
- `fronte` (shape, dentro `oggetto`)

## 7. Principio di animazione
Un'icona piatta diventa un oggetto con spessore impilando molte copie della sua silhouette lungo Z (il fianco) e mettendo davanti la faccia illuminata; l'oggetto entra girando su due assi con coda lunga e poi fluttua senza fermarsi.

## 8. Scomposizione temporale
Default: 90 fotogrammi a 30 fps (0-89).

## 9. Keyframe e trasformazioni
- `fianco.translateZ`: t=`0` → `0`; t=`1` → `0`
- `fronte.translateZ`: t=`0` → `spessore`; t=`1` → `spessore`
- `oggetto.rotateY`: t=`0` → `giroY`; t=`0.45` → `restoY` (`easingArrivo`); t=`1` → `oscillazione` (`sine.inOut`)
- `oggetto.rotateX`: t=`0` → `giroX`; t=`0.45` → `-6` (`easingArrivo`); t=`1` → `5` (`sine.inOut`)
- `oggetto.scale`: t=`0` → `0.35`; t=`0.4` → `1` (`easingArrivo`); t=`1` → `1`
- `oggetto.translate`: t=`0` → [`0`, `0`]; t=`0.45` → [`0`, `0`]; t=`1` → [`0`, `fluttuazione`] (`sine.inOut`)
- `ombra.translate`: t=`0` → [`0`, `420`]; t=`1` → [`0`, `420`]
- `ombra.scale`: t=`0` → `0.3`; t=`0.4` → `1` (`easingArrivo`); t=`0.45` → `1`; t=`1` → `0.88` (`sine.inOut`)

## 10. Curve di easing
- `easingArrivo`: expo.out (alternative: power4.out, back.out(1.4)) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 90 | Durata (fotogrammi) |
| `silhouette` | string | "url(\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' overflow='visible'%3E%3Cdefs%3E%3Cmask id='rocket-fill-k' maskUnits='userSpaceOnUse' x='0' y='0' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23fff'/%3E%3Cpath d='M13.8 9.5C13.8 10.494 12.994 11.3 12 11.3C11.006 11.3 10.2 10.494 10.2 9.5C10.2 8.506 11.006 7.7 12 7.7C12.994 7.7 13.8 8.506 13.8 9.5Z' fill='%23000' stroke='%23000' stroke-width='3.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/mask%3E%3Cmask id='rocket-fill-o' maskUnits='userSpaceOnUse' x='-2' y='-2' width='28' height='28'%3E%3Crect x='-2' y='-2' width='28' height='28' fill='%23fff'/%3E%3Cpath d='M12.995 3.716L16.161 7.586L16.5 8.535L16.5 14.697L15.832 15.945L12.832 17.945L11.168 17.945L8.168 15.945L7.5 14.697L7.5 8.535L7.839 7.586L11.005 3.716L12.995 3.716Z' fill='%23000'/%3E%3C/mask%3E%3C/defs%3E%3Cpath d='M12.995 3.716L16.161 7.586L16.5 8.535L16.5 14.697L15.832 15.945L12.832 17.945L11.168 17.945L8.168 15.945L7.5 14.697L7.5 8.535L7.839 7.586L11.005 3.716L12.995 3.716Z' fill='%23000' stroke='%23000' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter' mask='url(%23rocket-fill-k)'/%3E%3Cpath d='M7.5 12L4.387 16.003L4.606 16.327L7.5 15.5' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.5 12L19.613 16.003L19.394 16.327L16.5 15.5' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10 19.5L11.517 21.396L12.483 21.396L14 19.5' fill='none' stroke='%23000' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/svg%3E\")" | Silhouette (url data:image/svg+xml, stile fill di theSVG) |
| `faccia` | string | "url(\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' overflow='visible'%3E%3Cdefs%3E%3ClinearGradient id='rocket-depth-dlg-f' gradientUnits='userSpaceOnUse' x1='0' y1='0' x2='24' y2='24'%3E%3Cstop offset='0.3' stop-color='%23fff'/%3E%3Cstop offset='1' stop-color='%23999'/%3E%3C/linearGradient%3E%3Cmask id='rocket-depth-dl-f' maskUnits='userSpaceOnUse' x='-2' y='-2' width='28' height='28'%3E%3Crect x='-2' y='-2' width='28' height='28' fill='url(%23rocket-depth-dlg-f)'/%3E%3C/mask%3E%3C/defs%3E%3Cg opacity='0.45'%3E%3Cg transform='translate(1.27 1.27)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(1.13 1.13)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.99 0.99)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.85 0.85)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.71 0.71)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.57 0.57)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.42 0.42)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.28 0.28)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3Cg transform='translate(0.14 0.14)'%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3C/g%3E%3Cg mask='url(%23rocket-depth-dl-f)'%3E%3Cdefs%3E%3Cmask id='rocket-depth-f-k-f' maskUnits='userSpaceOnUse' x='0' y='0' width='24' height='24'%3E%3Crect width='24' height='24' fill='%23fff'/%3E%3Cpath d='M13.728 9.6C13.728 10.554 12.954 11.328 12 11.328C11.046 11.328 10.272 10.554 10.272 9.6C10.272 8.646 11.046 7.872 12 7.872C12.954 7.872 13.728 8.646 13.728 9.6Z' fill='%23000' stroke='%23000' stroke-width='3.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/mask%3E%3Cmask id='rocket-depth-f-o-f' maskUnits='userSpaceOnUse' x='-2' y='-2' width='28' height='28'%3E%3Crect x='-2' y='-2' width='28' height='28' fill='%23fff'/%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23000'/%3E%3C/mask%3E%3C/defs%3E%3Cpath d='M12.995 4.096L15.981 7.746L16.32 8.695L16.32 14.557L15.652 15.805L12.832 17.685L11.168 17.685L8.348 15.805L7.68 14.557L7.68 8.695L8.019 7.746L11.005 4.096L12.995 4.096Z' fill='%23e8743b' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter' mask='url(%23rocket-depth-f-k-f)'/%3E%3Cpath d='M7.68 12L4.691 15.843L4.902 16.154L7.68 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M16.32 12L19.309 15.843L19.098 16.154L16.32 15.36' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3Cpath d='M10.08 19.2L11.536 21.02L12.464 21.02L13.92 19.2' fill='none' stroke='%23e8743b' stroke-width='1.75' stroke-linecap='butt' stroke-linejoin='miter'/%3E%3C/g%3E%3C/svg%3E\")" | Faccia anteriore (url data:image/svg+xml colorata) |
| `dimensione` | number | 560 | Dimensione |
| `spessore` | number | 70 | Spessore (estrusione) |
| `coloreFianco` | color | "#7a2f10" | Colore del fianco |
| `giroY` | number | -150 | Rotazione Y di partenza |
| `giroX` | number | 28 | Rotazione X di partenza |
| `restoY` | number | 22 | Angolo Y a riposo (mostra il fianco) |
| `oscillazione` | number | 26 | Oscillazione Y durante la fluttuazione |
| `fluttuazione` | number | 28 | Fluttuazione verticale |
| `prospettiva` | number | 1300 | Prospettiva (focale) |
| `easingArrivo` | easing | "expo.out" | Arrivo |
| `coloreOmbra` | color | "#000000" | Colore dell'ombra a terra |
| `background` | color | "#101318" | Sfondo |

## 13. Limitazioni tecniche
- L'estrusione è fatta di 32 piani con la stessa silhouette: di profilo (Y = ±90°) lo spessore è a gradini sottili, a tre quarti sembra pieno. Più copie = fianco più liscio ma più peso.
- Silhouette e faccia vengono da theSVG (icone UI, MIT): generale con `node motion-knowledge/scripts/svg-per-spec.mjs <icona> <stile> <colore>`. Loghi di marchi solo per identificazione (produzione/risorse/svg/thesvg/LEGGIMI.md).
- Nessuna luce reale: il fianco ha un colore unico più scuro, la luce sta già disegnata nella faccia (stili depth/glass). Il riflesso che scorre si aggiunge sopra con light-sweep-text-cutout o simili.
- Valori stimati; principio dallo spin delle lettere estruse (Amin Ameri: un giro su X, curva veloce-lenta-veloce) e dagli oggetti 3D di SonduckFilm.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `forma-svg-estrusa-3d`, `forma-svg-estrusa-3d--cuore-vetro`, `forma-svg-estrusa-3d--stella-spessa`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/forma-svg-estrusa-3d/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/forma-svg-estrusa-3d/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### RELATED_TO
- [[lettere-giro-cambio-parola]]
- [[corridoio-colonne-3d-volumetrico]]
- [[card-flip-3d]]
- [[separazione-z-con-scala]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto cuore-vetro](../library/techniques/forma-svg-estrusa-3d/previews/cuore-vetro/confronto.json)
- [confronto default](../library/techniques/forma-svg-estrusa-3d/previews/default/confronto.json)
- [confronto stella-spessa](../library/techniques/forma-svg-estrusa-3d/previews/stella-spessa/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9995 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | sì (27/11: fogli guardati (razzo, cuore vetro, stella spessa): entrata girando su Y e X, fianco estruso visibile di tre quarti, ombra a terra; motori identici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [cuore-vetro](../library/techniques/forma-svg-estrusa-3d/previews/cuore-vetro/foglio.jpg) · [default](../library/techniques/forma-svg-estrusa-3d/previews/default/foglio.jpg) · [stella-spessa](../library/techniques/forma-svg-estrusa-3d/previews/stella-spessa/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

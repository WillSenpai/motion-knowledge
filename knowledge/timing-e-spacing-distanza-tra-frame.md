---
id: knowledge-timing-e-spacing-distanza-tra-frame
slug: timing-e-spacing-distanza-tra-frame
name: "Timing e spacing: la distanza tra i frame"
category: knowledge
type: knowledge
keywords: [timing, spacing, distanza tra i frame, onion skin, tracciato dei frame, stessi keyframe stesso tempo, feeling del movimento]
fonte: teoria-motion
updated: 2026-11-23
---
# Timing e spacing: la distanza tra i frame

## Ricerca · timing e spacing, stessa durata ma sensazione diversa, distanza tra un frame e l'altro, perché due animazioni con gli stessi keyframe sembrano diverse, vedere i frame con onion skin

## Regola
Il timing è quando avvengono i keyframe; lo spacing è come si distribuiscono i frame intermedi tra due keyframe. Due animazioni con keyframe identici negli stessi istanti possono dare sensazioni opposte solo per lo spacing: nel movimento lineare la distanza tra frame è uguale, con l'ease i frame si addensano all'inizio e alla fine e si allargano al centro dove la velocità è massima (Jake Bartlett). Per giudicare un movimento conviene guardare quella distanza (i puntini dei frame nel tracciato) più che il risultato in anteprima (Escape Studios).

## Valori pratici
- Jake Bartlett: nell'esempio i keyframe sono distanziati di 1 secondo in tutte le versioni; cambia solo lo spacing (lineare, Easy Ease, influenza aumentata).
- Escape Studios: nella demo quattro cubi percorrono la stessa distanza nello stesso tempo ma con curve diverse (lineare, hold, ease, ease con principi) e risultano animazioni completamente diverse.
- Un tracciato onion skin degli ultimi 30 frame (Jake Bartlett) è il modo per rendere visibile lo spacing.

## Errori comuni
- Cambiare la durata quando il problema è lo spacing: allungare i keyframe rallenta, ma non cambia il carattere.
- Giudicare la curva solo a velocità reale: a 24-60 fps l'occhio non separa i singoli frame.

## Fonti
- [The LAST graph editor tutorial you'll ever need (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=158s) (2:38–4:47)
- [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=1023s) (17:03–19:36)
- Figma Help, «Motion design fundamentals»: https://help.figma.com/hc/en-us/articles/41236826432791-Motion-design-fundamentals-Overview

## Collegamenti
- [[slow-in-slow-out-peso-e-accelerazione]]
- [[graph-editor-value-graph-o-speed-graph]]
- [[keyframe-duration-pacing]]
- [[easing-curves]]

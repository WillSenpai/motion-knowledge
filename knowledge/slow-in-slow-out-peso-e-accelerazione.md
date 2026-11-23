---
id: knowledge-slow-in-slow-out-peso-e-accelerazione
slug: slow-in-slow-out-peso-e-accelerazione
name: "Slow in e slow out: accelerazione e peso"
category: knowledge
type: knowledge
keywords: [slow in slow out, ease in, ease out, accelerazione, decelerazione, inerzia, peso, curva ripida, curva piatta, frenata]
fonte: teoria-motion
updated: 2026-11-23
---
# Slow in e slow out: accelerazione e peso

## Ricerca · accelerazione e decelerazione, perché non usare movimenti lineari, la curva ripida è veloce, inerzia, auto che frena, velocità e peso dell'oggetto, ease morbido

## Regola
Nel mondo reale gli oggetti prendono velocità e la perdono; un movimento a velocità costante appare meccanico. L'easing (slow in, slow out) riproduce questo e dà peso e timing (Figma). Una curva di velocità ripida significa accelerazione rapida, una piatta accelerazione lenta (Tuts+). Il carattere dell'oggetto sta nella forma della curva: un'auto sportiva scatta in pochi fotogrammi, un'auto vecchia impiega molto di più (Escape Studios). La frenata può essere dolce o brusca; un arresto istantaneo equivale a un urto contro un muro.

## Valori pratici
- Escape Studios: esempio di accelerazione da 0 a 100 mph in circa 6 frame per l'auto veloce, molto più lunga per quella lenta; nella demo il cubo usa circa 12 frame di accelerazione e di decelerazione.
- Morningstar: easing morbido, mai lineare né esagerato; timing deciso, senza accelerazioni esagerate, arresti bruschi o pause lunghe; per toni «tattici» ease più brevi e ripide.
- Escape Studios: tenere lineare il movimento quando è già in corso (un'auto a velocità costante, un ciclo di camminata).

## Errori comuni
- Lasciare l'Easy Ease di default ovunque: tutto ha lo stesso carattere e sembra generico (Jake Bartlett).
- Ease simmetrico quando l'oggetto dovrebbe arrivare di colpo o fermarsi dolcemente.
- Ease troppo lungo: l'oggetto sembra esitare a partire e a fermarsi.

## Fonti
- [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=1864s) (31:04–33:09) e [keyframe lineari ed eased](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=426s) (7:06–12:58)
- [The LAST graph editor tutorial (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=1120s) (18:40–19:56)
- Figma Blog: https://www.figma.com/blog/principles-in-motion/ ; Tuts+: https://design.tutsplus.com/the-principles-of-motion-design--ytc-79c ; Morningstar: https://design.morningstar.com/foundations/motion

## Collegamenti
- [[easing-curves]]
- [[easy-ease-graph-editor-speed-curve]]
- [[timing-e-spacing-distanza-tra-frame]]
- [[tipi-di-keyframe-lineare-ease-hold]]
- [[materialita-e-peso-del-movimento]]

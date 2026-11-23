---
id: knowledge-easing
slug: easing-curves
name: Curve di easing
category: knowledge
type: knowledge
keywords: [easing, curve, velocità, ease-in, ease-out, ease-in-out, cubic-bezier, spring, molla, overshoot, bounce, easy ease, influenza]
updated: 2026-11-19
---
# Curve di easing

## Ricerca · easing curve velocità ease-in ease-out ease-in-out cubic-bezier spring molla overshoot · easing curves speed

## Principio
Un easing trasforma il tempo lineare `t ∈ [0,1]` nella quota di movimento compiuta. L'*easy ease* di After Effects con influenza alta equivale a una `cubic-bezier` simmetrica (influenza 80% ≈ `cubic-bezier(0.8, 0, 0.2, 1)`); un keyframe con easy ease solo in arrivo corrisponde a un ease-out.

## Implementazione condivisa
[easing.mjs](../runtimes/shared/easing.mjs): stessi nomi di GSAP (`power1-4`, `sine`, `expo`, `circ`, `back`, `bounce` con `.in/.out/.inOut`), `cubic-bezier(x1,y1,x2,y2)`, `spring(z)` (z = rapporto di smorzamento). Remotion la campiona; HyperFrames la passa a GSAP come funzione: la curva è identica nei due motori.

## Regole per ruolo (motion-doctrine, motion-design)
| Ruolo | Curva | Nota |
|---|---|---|
| Entrata, arrivo | `expo.out`, `power4.out` | coda lunga, il movimento si posa |
| Camera, riempimenti | `power2.inOut` | movimento in entrambi i versi |
| Uscita, zoom in partenza | `power3.in` | accelera via; 40-50% più corta dell'entrata |
| Molla premium | `spring(0.7-0.85)` | posizione e scala sì, opacità e colore mai |
| Overshoot | `back.out(1.4-1.7)` | ammesso |
| Rimbalzo | `bounce.out` | supportato ma **sconsigliato** (il validatore avvisa) |

Non usare la stessa curva per tutto: lo stesso `power2.out` a 0,5 s su ogni elemento dà un video «generato».

## Approfondimenti
- `.agents/skills/motion-design/SKILL.md` (sezione Integrazione HyperFrames)
- `.agents/skills/motion-doctrine/` e `cut-the-curve/` (tagli al picco di velocità)

## Usata da
- [[masked-text-reveal]]
- [[character-stagger]]


## Teoria e fonti (23/11/2026)
Cosa aggiungono le nuove fonti (tutte di teoria, nessun valore da copiare come norma):
- Ease in/out dà peso e timing (Figma); la curva ripida è veloce, la piatta lenta (Tuts+); easing morbido, mai lineare né esagerato (Morningstar, che per i toni tattici suggerisce ease più brevi e ripide).
- Entrate e uscite: per elementi che compaiono, poco ease in partenza e ease forte in arrivo (Jake Bartlett, 20:18); movimento che parte molto veloce e rallenta gradualmente per lo zoom di introduzione (Vane Motion, 8:53).
- Partire e arrivare con velocità zero salvo quando l'oggetto non deve fermarsi (Jake Bartlett, strumenti di velocità, 3:02).
- Quanta influenza: valori usati da un autore nella nota [[influenza-easing-valori-di-riferimento]].
- Principi collegati: [[slow-in-slow-out-peso-e-accelerazione]], [[timing-e-spacing-distanza-tra-frame]], [[tipi-di-keyframe-lineare-ease-hold]], [[graph-editor-value-graph-o-speed-graph]], [[overshoot-e-assestamento]], [[coerenza-easing-tra-elementi-sincronizzati]].
- Fonti: [The LAST graph editor tutorial (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=1220s) (20:20); [Making the most of the 12 basic principles (Escape Studios)](https://www.youtube.com/watch?v=zfaZtLyyxAI&t=1864s) (31:04); Figma Blog https://www.figma.com/blog/principles-in-motion/ ; Morningstar https://design.morningstar.com/foundations/motion

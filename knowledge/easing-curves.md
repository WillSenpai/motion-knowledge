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

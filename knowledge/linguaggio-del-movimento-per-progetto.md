---
id: knowledge-linguaggio-del-movimento-per-progetto
slug: linguaggio-del-movimento-per-progetto
name: "Linguaggio del movimento: la scheda da fissare all'inizio di ogni progetto"
category: knowledge
type: knowledge
keywords: ["direzione artistica","linguaggio del movimento","motion language","personalità del movimento","tono","energia","coerenza","famiglia di easing","unità di tempo","budget di movimento","cosa non animare","giocoso","premium","bambini"]
related: ["coerenza-easing-tra-elementi-sincronizzati", "esagerazione-in-base-al-tipo-di-lavoro", "sequenza-e-gerarchia-nel-tempo", "keyframe-duration-pacing"]
source: "iart-ai/motion-design-skills, skill motion-art-direction (MIT), letta il 02/12/2026"
updated: 2026-12-02
---
# Linguaggio del movimento: la scheda da fissare all'inizio di ogni progetto

## Ricerca · come rendere coerente il movimento di un intero video, che easing e che tempi scegliere per il tono del progetto

## Regola
Prima si scrive il linguaggio del movimento, poi si anima. Una scelta sola per voce:

| Voce | Esempio |
|---|---|
| Famiglia di easing (circa il 90% dei movimenti) | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Unità di tempo base (il resto ne è multiplo) | 0,4 s: ingressi 0,4, mosse grandi 0,8, micro 0,2 |
| Famiglia di transizioni | solo dissolvenze e match cut; niente rotazioni |
| Ritmo dello sfalsamento | 60 ms a cascata, dall'alto in basso |
| Budget di intensità | spostamento ≤ 24 px, scala 0,96 → 1, overshoot ≤ 2% |
| Pausa minima | ≥ 0,3 s di quiete dopo ogni battuta |

**Matrice del tono:**

| | Morbido (organico) | Secco (preciso) |
|---|---|---|
| **Calmo** | lusso, editoriale: lento, ease lunghe, pause | tech premium: pulito, deciso |
| **Cinetico** | giocoso, **bambini**: overshoot, molle, tempi sciolti | sport, hype: tagli rapidi, scatti, overshoot aggressivo |

Personalità tipiche: giocosa 150-300 ms con `back.out` e overshoot 10-20%; premium 350-600 ms senza overshoot; corporate 200-400 ms, 0-3%; energica 100-250 ms con `expo.out`, 15-30%.

**Gerarchia:** un protagonista (il movimento più ampio e morbido, sulla battuta), i comprimari (più piccoli e rapidi, si scansano), la trama (solo ambientale, lenta, a basso contrasto). **Passaggio di sottrazione:** si toglie ogni movimento che non porta significato.

## Nel sistema
- Scrivila in testa a `build.mjs` (o nel `concept.json`) come costanti: easing, unità di tempo, budget; le scene le usano al posto di valori sparsi. Controllo finale: ogni scena rispetta la scheda.
- Esempio Elmer (bambini, cinetico-morbido): `back.out(1.7)` per gli ingressi, unità 0,5 s, overshoot 10-15%, transizioni a quadretti tra le parti e dissolvenze dentro le parti.

## Collegamenti
### RELATED_TO
- [[coerenza-easing-tra-elementi-sincronizzati]]
- [[esagerazione-in-base-al-tipo-di-lavoro]]
- [[sequenza-e-gerarchia-nel-tempo]]
- [[keyframe-duration-pacing]]

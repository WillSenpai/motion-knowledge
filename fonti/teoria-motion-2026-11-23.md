# Estrazione della teoria del motion design (23/11/2026)

Fonti usate: digest di Escape Studios (zfaZtLyyxAI), Jake Bartlett (0Br9_fKoK1s, 6zrEKEuJGKs, 7pOCtlrrE3Y, IIBqi3K32c4, nFNNwRV0p4w), Vane Motion (letti per intero o per passaggi: U2O0imATh5c, NUQyUctGQIQ, mslz-rSdH9Q, WPyYEuz_iOs, OV5U-0SGrcE, eWHMsblDuhg, d5bRm4tuvos, WXYG1oFWBhY, _lxqdW9miRo; cercati per parole chiave: gli altri) e `fonti/teoria-testi.md` (Figma, Tuts+, Morningstar).

## Note nuove (20)
| Nota | Fonti principali |
|---|---|
| anticipazione-prima-del-movimento | Escape 29:02, 36:40; Figma; Tuts+ |
| overshoot-e-assestamento | Figma; Jake (Framer, Curves, graph editor); Escape |
| squash-and-stretch-principio | Escape 28:13, 40:33; Jake nFNN; Morningstar |
| slow-in-slow-out-peso-e-accelerazione | Escape 31:04; Figma; Tuts+; Morningstar |
| timing-e-spacing-distanza-tra-frame | Jake 7pOC 2:38; Escape 17:03 |
| tipi-di-keyframe-lineare-ease-hold | Escape 7:06–15:47 |
| influenza-easing-valori-di-riferimento | Vane (75, 70, 90, 100, 45, 65, 80); Jake |
| graph-editor-value-graph-o-speed-graph | Jake 7pOC, 6zrE |
| movimento-camera-fluido-senza-arresto | Vane U2O0 17:53, eWH, mslz |
| coerenza-easing-tra-elementi-sincronizzati | Jake 7pOC 18:40, IIBq (Ease Copy); Escape |
| animazione-secondaria-a-strati | Morningstar; Tuts+ (sintesi non affidabile, dichiarato) |
| smear-stretch-alla-velocita-massima | Escape 49:36 |
| esagerazione-in-base-al-tipo-di-lavoro | Escape 33:09; Figma; Morningstar |
| sequenza-e-gerarchia-nel-tempo | Tuts+; Figma Help; Escape; Jake IIBq |
| materialita-e-peso-del-movimento | Morningstar; Escape |
| struttura-narrativa-breve-hook-curiosita-finale | Vane NUQ 1:24 |
| organizzazione-progetto-cartelle-e-riferimenti | Vane NUQ, U2O0, nS7; Escape 55:06 |
| loop-continuo-stato-finale-uguale-iniziale | Vane U2O0 21:08, _lxq, WXYG |
| parallasse-profondita-z-dei-livelli | Vane U2O0 2:31–6:49 |
| transizioni-di-stato-ui-idle-hover | Jake 0Br9 |

## Note aggiornate (sezione «Teoria e fonti (23/11/2026)», 7)
easing-curves, easy-ease-graph-editor-speed-curve, stagger-keyframe-offset, drag-chain-follow-through, keyframe-duration-pacing, clean-composition-layout, cut-sync-at-motion-peak.

## Principi scartati
- Tre principi di Iowa State (Motion Hierarchy, Unity in Motion, Variety in Motion): definizioni non lette, nessuna nota (come da istruzioni).
- «Match cut» e «sincronia con il suono» come note separate: il primo è già coperto da cut-sync-at-motion-peak (aggiornata), il secondo è sostenuto solo da una riga di Figma e una frase di Vane (eWHMsblDuhg, 7:02): troppo poco per una nota.
- Follow-through come nota nuova: già in drag-chain-follow-through (aggiornata); styling e «conoscere le regole per romperle» (Tuts+, parte non affidabile): scartati.
- Hold/settle come note separate: assorbiti in tipi-di-keyframe, overshoot-e-assestamento e keyframe-duration-pacing.
- Tecniche specifiche (preset di squash, estensioni di easing, effetti degli esempi Vane): lasciate alla libreria di tecniche.
- Altri video di Vane: lette solo le parti con valori generali; i tutorial passo-passo non sono stati riassunti.

## Verifica
`node motion-knowledge/scripts/aggiorna.mjs`: tutti i controlli ok; prova di recupero 20/20 (3 nuove domande in tests/recupero.json: anticipazione, influenza dell'easing, camera fluida). Nessun commit.

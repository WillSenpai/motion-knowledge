---
id: knowledge-influenza-easing-valori-di-riferimento
slug: influenza-easing-valori-di-riferimento
name: "Influenza dell'easing: valori di riferimento"
category: knowledge
type: knowledge
keywords: [influenza, influence, percentuale, keyframe velocity, maniglie, handle, 75%, 90%, 100%, velocità zero, easy ease, curva ripida]
fonte: teoria-motion
updated: 2026-11-27
---
# Influenza dell'easing: valori di riferimento

## Ricerca · quanta influenza dare all'easing, percentuale di influenza dei keyframe, valore tipico 75%, curva più ripida con 90%, velocità zero a inizio e fine, easy ease di default troppo debole

## Regola
L'influenza è la lunghezza delle maniglie di un keyframe: più è alta, più l'accelerazione o la frenata si concentrano vicino al keyframe e più la curva è ripida e «scattante». Il default di Easy Ease dà un risultato generico e uniforme; alzare l'influenza è il modo più rapido per rendere un movimento deciso (Jake Bartlett). Si lavora con maniglie orizzontali (Shift mentre si trascina) in modo che il movimento parta e arrivi da fermo; spostare un po' verso l'alto una maniglia evita che la camera o l'oggetto si fermi del tutto (Vane Motion). I valori sotto sono pratiche di un singolo autore, non una norma.

## Valori pratici
- Vane Motion, valore più usato: 75% (video «Smooth 3D Camera Animation», 6:11, 20:40, 26:07 e molti altri punti).
- Vane Motion, camera fluida: 75% in uscita e 70% in arrivo, maniglia leggermente verso l'alto (17:53–19:41 del video «How to become a Motion Graphics Designer»).
- Vane Motion, curve più ripide: 90% (rotazione e profondità), 100% per zoom molto morbidi o per partenze da fermo; 45% sul lato opposto per un'uscita progressiva (video 74 min, 64:16–65:06).
- Vane Motion, altri casi: 65% per spostamenti lenti di camera, 80% prima di un taglio al picco, 50% e 70% in uno stesso movimento (dai video su reel e documentario).
- Jake Bartlett: con gli strumenti di velocità, partire e finire con velocità 0 per uscire e arrivare da fermi; solo il valore di influenza cambia il carattere (Duik Angela, 2:14–3:22 del video sugli strumenti).
- Jake Bartlett: ritocco rapido su molti keyframe: selezionarli e tirare una sola maniglia aggiorna tutti coerentemente (19:56–20:41).

- Vijay Gupta, camera tra scene: Keyframe Velocity 75% in entrata e 75% in uscita sui passaggi (curva simmetrica); il primo movimento con influenza 0% sul keyframe di partenza, quindi picco di velocità a sinistra (parte deciso e frena a lungo); l'uscita finale con la curva speculare (video sulla camera 3D, 32:30–35:00 e 39:40–40:05).

## Errori comuni
- Spingere l'influenza al 100% su tutto: i movimenti diventano frenetici e senza respiro (deduzione).
- Curva con «gradino» o piega nel grafico: il movimento non è liscio; le curve devono essere continue (Jake Bartlett, 6:32–6:55 del video sulle curve).
- Dimenticare il caso del movimento da non fermare: se la camera deve continuare a muoversi lentamente, la maniglia non va portata a zero (Vane Motion).

## Fonti
- [The LAST graph editor tutorial (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=296s) (4:56–5:33 e 19:56–20:41)
- [Top Easing Tools for After Effects in 2023 (Jake Bartlett)](https://www.youtube.com/watch?v=IIBqi3K32c4&t=134s) (2:14–3:22)
- [Beautiful easing curves in After Effects (Jake Bartlett)](https://www.youtube.com/watch?v=6zrEKEuJGKs&t=126s) (2:06–2:57)
- [How to become a Motion Graphics Designer (Vane Motion)](https://www.youtube.com/watch?v=U2O0imATh5c&t=1073s) (17:53–19:41)
- [Smooth 3D Camera Animation (Vane Motion)](https://www.youtube.com/watch?v=WPyYEuz_iOs&t=371s) (6:11), [stesso](https://www.youtube.com/watch?v=WPyYEuz_iOs&t=1240s) (20:40) e [curva ripida al 90%](https://www.youtube.com/watch?v=WPyYEuz_iOs&t=3271s) (54:31)
- [How to design and animate a template (Vane Motion)](https://www.youtube.com/watch?v=d5bRm4tuvos&t=3856s) (64:16–65:06)
- [5 Animations You Need to Learn (Vane Motion)](https://www.youtube.com/watch?v=OV5U-0SGrcE&t=435s) (7:15–9:23)
- [Understand 3D Camera in After Effects (Vijay Gupta)](https://www.youtube.com/watch?v=r8ogd5AvBko&t=1950s) (32:30–40:05)

## Collegamenti
- [[easing-curves]]
- [[easy-ease-graph-editor-speed-curve]]
- [[movimento-camera-fluido-senza-arresto]]
- [[graph-editor-value-graph-o-speed-graph]]
- [[coerenza-easing-tra-elementi-sincronizzati]]

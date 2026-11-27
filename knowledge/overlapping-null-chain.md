---
id: knowledge-overlapping-null-chain
slug: overlapping-null-chain
name: "Catena di null con keyframe sovrapposti"
category: knowledge
type: knowledge
keywords: ["catena","null","con","keyframe","sovrapposti","overlapping","chain"]
fonte: bart-vfx
frequenza: 21
curata_a_mano: true
updated: 2026-11-27
---
# Catena di null con keyframe sovrapposti

## Ricerca · catena null con keyframe sovrapposti overlapping chain principio regola, keyframe sovrapposti per un oggetto da A a B a C, il secondo movimento parte a metà del primo, perché si sente la pausa nel punto B

> Principio ricavato da 21 video di bart-vfx (22 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Per movimenti (soprattutto di camera) che non si fermano mai: ogni movimento vive su un null controller duplicato dal precedente (Ctrl+D, U, elimina l'ultimo keyframe) e parentato in catena, così il nuovo movimento parte mentre il precedente finisce (entrata circa 20-25 frame con sovrapposizione). Mantiene lo slancio e dà curve morbide; in motore equivale a comporre trasformazioni annidate con offset temporali sovrapposti.

## Come si fa in After Effects (dalla fonte)
- Duplicare 'controller 1' con Ctrl+D, premere U, eliminare l'ultimo keyframe, parentare 1 a 2
- Spostare avanti nel tempo e regolare X position e il grafico
- Selezionare i due layer e aggiungere keyframe di opacita che finiscono a 0 per la dissolvenza
- Duplicare il controller cam control con Ctrl+D
- Eliminare il keyframe finale del nuovo controller e fare parent 1 a 2
- Spostare il nuovo controller in avanti nel tempo
- Cambiare la posizione Y con un nuovo keyframe per continuare il movimento
- Usa un null per ogni movimento invece di animare direttamente la camera
- Per un nuovo controllo duplica l'ultimo null e tieni solo i primi due keyframe
- Dopo più null in catena, correggi X e Y per centrare l'asset
- Creare un null controller e parentarci i due livelli inferiori
- Keyframe di posizione con B, far uscire il gruppo oltre lo schermo e applicare F9 con un picco centrale nel Graph Editor

Valori citati: rotazione_controller = -270 · frame_entrata = 20-25 · frame_uscita = 5-10 · frame_scala = 7 · opacita_livello_precedente_percentuale = 80

- Mettere in fila i movimenti sulla stessa proprietà dello stesso elemento: in B resta una sosta che rende il movimento rigido.

## Variante di Vijay Gupta: un null nuovo per ogni movimento
- **Una sola proprietà Position per null, con due keyframe.** Per il movimento successivo non si aggiungono keyframe allo stesso null: si crea un null nuovo, 3D, e si imparenta il null precedente al nuovo. La catena cresce verso l'esterno: Camera → Null 24 → Null 25 → Null 26 → Null 27, il null più recente è il genitore di tutti (31:30–33:40; catena visibile a 40:05).
- **Il movimento successivo parte prima che il precedente finisca**: si spostano un po' indietro i suoi keyframe, così la camera non si ferma tra una scena e l'altra (35:10–35:30, 38:40–39:00).
- **Curve per ruolo**: primo movimento con picco a sinistra (parte deciso e arriva lungo, influenza in partenza 0%); passaggi tra scene con Keyframe Velocity 75% in entrata e in uscita (curva simmetrica); uscita finale in Y con curva a campana (32:30–33:00, 34:50–35:00, 37:30, 39:40–40:05).
- **Ritmo complessivo**: per allungare o accorciare tutto insieme si selezionano i keyframe di tutti i null e si trascina l'ultimo tenendo Alt (scala proporzionale nel tempo), poi si ridistribuiscono i livelli (38:20–38:40).
- Ricostruzione nel motore: [[viaggio-camera-scene-impilate]] (gruppi annidati, uno per movimento).

## Variante di jayd3nfx («LARP»: livelli, attributi, parenting)
- **Si imparenta il mondo, non la camera**: la camera resta fuori dal null; tutti i livelli (tranne lo sfondo pieno) sono figli di un null 3D che si muove in verso opposto. Imparentare la camera al null, in quel metodo, «non funziona» (9:00–9:30).
- **Un null nuovo a metà del grafico precedente**: il null successivo diventa genitore del precedente e i suoi keyframe partono nel mezzo della curva in corso; Position, Scale e Rotation insieme su ogni null; curve con le maniglie strette al massimo su tutti i keyframe insieme (10:30–12:30).
- **Mai un fotogramma fermo**: se in un punto la scena è rigida, sopra la curva esistente si aggiunge un movimento lineare continuo (8:30).
- **Se la camera attraversa una parola**, la parola svanisce in opacità in pochi frame invece di tagliare il campo (13:00).

## Fonti
- [This Editing Method Makes Any Reel Look Premium](https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=247s) (4:07–4:49)
- [The Editing Style Every Editor Should Learn | After Effects](https://www.youtube.com/watch?v=3dCImrHBHD0&t=382s) (6:22–7:06)
- [BartVFX Secret to 3D Editing](https://www.youtube.com/watch?v=49Mta68ZNH0&t=261s) (4:21–4:42)
- [How to make Trending UI Animations in After Effects](https://www.youtube.com/watch?v=8xRhfmUNeRU&t=157s) (2:37–5:01)
- [Use these Effects to create Banger Animations](https://www.youtube.com/watch?v=BcqgBZDSzKQ&t=191s) (3:11–4:18)
- [Banger Animation Step by Step | After Effects Tutorial](https://www.youtube.com/watch?v=EGbdyIUKCgk&t=380s) (6:20–6:43)
- [You Need This Editing Style in Your Videos](https://www.youtube.com/watch?v=F6t0c6EhEUw&t=556s) (9:16–9:59)
- [The Only Movement You Need To Learn | After Effects](https://www.youtube.com/watch?v=I3nEgsPc0mQ&t=194s) (3:14–4:18)
- [I made a FAKE APPLE AD for Severance and showed you how](https://www.youtube.com/watch?v=OGGCp4Q6S6Q&t=696s) (11:36–13:03)
- [Steal that Interactive UI Animation!](https://www.youtube.com/watch?v=PInsfrmov2s&t=625s) (10:25–11:30)
- [Watch Me Edit 3D Animation From Scratch: BartVFX](https://www.youtube.com/watch?v=UzSu6cfVEC8&t=231s) (3:51–5:26)
- [How to actually make Trending UI Animations in After Effects!](https://www.youtube.com/watch?v=YXOSnWXWo_I&t=474s) (7:54–11:21)
- … altre 10 in `fonti/bart-vfx/catalogo.json`
- [Overlapping Keyframes: Biggest Trick to Smooth Animation (MahdiEdits)](https://www.youtube.com/watch?v=jp-XjJGxXHg&t=35s) (0:35-2:30)
- [Understand 3D Camera in After Effects (Vijay Gupta)](https://www.youtube.com/watch?v=r8ogd5AvBko&t=1830s) (30:30–40:30)
- [Professional 3D CAMERA Movement, larping method (jayd3nfx)](https://www.youtube.com/watch?v=fdGzWXM_UPY&t=510s) (8:30–13:30)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]
- [[movimento-sovrapposto-abc]]

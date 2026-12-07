---
id: knowledge-personaggio-posa-da-posa-a-posa
slug: personaggio-posa-da-posa-a-posa
name: "Posa e animazione di un personaggio: da posa a posa, breakdown, archi e mani"
category: knowledge
type: knowledge
keywords: [posa personaggio, pose to pose, breakdown, key pose, archi, motion path, blender pose mode, rotazione locale, individual origins, mani, dita, palmo, gesto, stick figure, riferimento video, mixamo]
fonte: tutorial-youtube
updated: 2026-12-03
---
# Posa e animazione di un personaggio: da posa a posa, breakdown, archi e mani

## Ricerca · come mettere in posa un personaggio 3D in Blender da un'immagine di riferimento, come animare un gesto del braccio dalla posa A alla posa B, pose chiave e breakdown, la mano segue un arco, dita rilassate senza spazi, palmo in su, rotazioni locali delle ossa, partire dal busto, stick figure guida, riferimento video

## Regola
1. **Prima le pose chiave, approvate, poi il movimento** (Joey Carlino, BaM): si fissano le pose che reggono l'animazione (qui: braccia lungo i fianchi → palmo in su), poi i breakdown, poi gli intermedi.
2. **Il breakdown non sta a metà**: con una partenza lenta la posa intermedia è più vicina a quella di partenza (BaM 12:40). Il breakdown decide l'arco.
3. **Archi**: polso e mano descrivono un arco, mai una linea retta. In Blender: *Motion Paths* sulle ossa (da aggiornare a mano); in 2D: una guida ad arco su un livello separato.
4. **Dal centro verso l'esterno** (nero, Fortnite posing): bacino e schiena, poi spalle, braccio, mano. «Se non si vede movimento nella schiena la posa non viene». Ruotare nelle assi **locali** delle ossa; per curvare dita o catene usare *Individual Origins*.
5. **Mani** (Alessandro Camporota): mano rilassata = dita vicine senza spazi, pollice che segue la gravità; dita aperte = tensione. Le falangi finali si muovono poco fino alla fine e poi chiudono; sfasamento tra le dita di 1 fotogramma al massimo; il braccio non sta mai fermo mentre le dita si muovono.
6. **Principi sul gesto** (BaM): easing (spaziatura), anticipazione breve all'indietro, oltre-corsa di 1-2 fotogrammi e assestamento, eventuale fotogramma «smear» nel punto più veloce.
7. **Guida prima del pupazzo** (BaM, Mike Rocco): animare prima una figura stilizzata (o un rig 3D semplice) da riferimento video, poi far seguire il pupazzo finale. Rig già pronti: Mixamo (+ add-on controlli), personaggi Blender Studio, Auto IK con lunghezza catena.

## Applicazione nel progetto (Blender, script)
- Posa del braccio con vincolo IK (`chain_count=2`) verso un empty + pole target, non con direzioni scritte a mano; verificare proiettando le articolazioni con `world_to_camera_view` contro i punti misurati sul riferimento.
- La supinazione (palmo in su) è una rotazione dell'avambraccio sul suo asse Y, misurata con la normale del palmo, non indovinata.

## Fonti
- [Character animation for impatient people (Joey Carlino)](https://www.youtube.com/watch?v=GAIZkIfXXjQ) (3:40-11:30)
- [How to pose in Blender (nero)](https://www.youtube.com/watch?v=4exGYhRUnqo) (0:20-6:20)
- [3 tips to immediately improve hands animation (Alessandro Camporota)](https://www.youtube.com/watch?v=jknQultfZGg)
- [How to Start Animating Your Characters: 4 Principles (BaM Animation)](https://www.youtube.com/watch?v=ynBENQJBQbE) (1:00-13:30)

## Collegamenti
- [[personaggio-rig-ritagli-articolazioni]]
- [[anticipazione-prima-del-movimento]]
- [[overshoot-e-assestamento]]
- [[easing-curves]]

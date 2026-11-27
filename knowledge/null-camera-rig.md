---
id: knowledge-null-camera-rig
slug: null-camera-rig
name: "Rig camera 3D con null controller"
category: knowledge
type: knowledge
keywords: ["rig","camera","con","null","controller"]
fonte: bart-vfx
frequenza: 29
curata_a_mano: true
updated: 2026-11-27
---
# Rig camera 3D con null controller

## Ricerca · rig camera con null controller principio regola

> Principio ricavato da 29 video di bart-vfx (29 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Si crea una camera (di solito preset 35 mm, two-node) e un null «cam control» con la camera in parent; tutti i livelli passano in 3D e ogni movimento si anima sul null invece che sulla camera. Il null diventa il singolo punto di controllo, con sfondo eventualmente lasciato 2D.

## Come si fa in After Effects (dalla fonte)
- Nuova camera con preset 35 mm, tipo two-node (trascritto come "note camera")
- Nuovo null object come controller, camera in parent al null
- Attivare il 3D sui livelli e sulla camera
- Alt+Shift+P per la position keyframe del controller, Alt+Shift+R per le rotazioni, poi cancellare orientation
- Muovere X, Z e Y sui keyframe, poi applicare il preset mid graph con il picco al centro dell'espansione del cerchio
- Per il testo: rotazione -90, poi Y rotation e X sulla camera perché il testo risulti visibile
- Shift-selezionare i layer e pre-comporre come 'text'
- New > Camera con preset 35mm, lasciare la camera come detto nel parlato
- New > Null Object 'cam control 1', camera parentata al null
- Attivare il 3D su tutti i layer
- Seconda vista: selezionare il video, spostarlo su Z, poi scalarlo per riempire il frame
- Su cam control 1: P e keyframe di posizione

Valori citati: lunghezza_focale = 35 o 50 · lunghezza_focale_mm = 35 · risoluzione_larghezza = 1920 · risoluzione_altezza = 1080 · frame_rate = 15 · durata_secondi = 10 · preset_camera = 35mm · focale_mm = 35 · tipo_camera = 2-node · preset_camera_mm = 35 · risoluzione = 1080x1920 · frame_rate_comp = 15 · durata_comp_s = 10

## Regole precise (Vijay Gupta)
- **Mai keyframe sulla camera.** Sulla posizione della camera si mette al massimo un solo piccolo movimento (per esempio un avanzamento in Z); appena i movimenti sono più di uno o si passa da una scena all'altra, si anima un null e la camera ne è figlia (30:30–31:20).
- **Camera a un nodo o a due nodi.** Si sceglie quella a un nodo quando la camera viaggia di scena in scena senza guardare un punto preciso; quella a due nodi (Point of Interest) quando deve girare attorno a un soggetto tenendolo inquadrato (12:12–16:20, 30:00–30:30).
- **Obiettivo.** 50 mm come scelta normale (35-50 mm in genere); su una comp 1920x1080 il 50 mm corrisponde a uno zoom di 2666,7 px, che è anche la distanza della camera dal piano Z 0 (17:37).
- **Cosa resta 2D.** Lo sfondo fermo per tutto il video e il logo finale non si convertono in 3D: non devono seguire la camera (25:00, 40:20).
- **Profondità di campo spenta mentre si anima** (anteprime lente) e accesa solo alla fine, con un'apertura piccola; motion blur solo sui livelli che si muovono (30:30, 44:45–45:30).

## Fonti
- [I Edited 3D GPS Map and showed you how | After Effects Tutorial](https://www.youtube.com/watch?v=2uqByzETpYU&t=379s) (6:19–11:08)
- [This Editing Method Makes Any Reel Look Premium](https://www.youtube.com/watch?v=3E9IqnLcy9Q&t=391s) (6:31–7:32)
- [The Editing Style Every Editor Should Learn | After Effects](https://www.youtube.com/watch?v=3dCImrHBHD0&t=71s) (1:11–2:20)
- [BartVFX Secret to 3D Editing](https://www.youtube.com/watch?v=49Mta68ZNH0&t=51s) (0:51–2:40)
- [The Editing Style Every Editor Should Learn | After Effects](https://www.youtube.com/watch?v=579g9MPOkBs&t=250s) (4:10–6:18)
- [This Transition Makes Your Edits 10x Better | After Effects](https://www.youtube.com/watch?v=5BUKcZuUNP4&t=77s) (1:17–2:27)
- [Creating 3D Scene from Scratch](https://www.youtube.com/watch?v=7uu3rbpD2vM&t=22s) (0:22–0:47)
- [Making Animation in 10 minutes (Editing Challenge)](https://www.youtube.com/watch?v=BMkp7LLVqvY&t=101s) (1:41–2:33)
- [This animation opens Iman Gadzhi�s most popular video](https://www.youtube.com/watch?v=ERzbAhSttC4&t=256s) (4:16–4:37)
- [Slow It Down (3D Editing)](https://www.youtube.com/watch?v=H5rGPLmVjhs&t=77s) (1:17–1:38)
- [Use Opacity to Grab Attention](https://www.youtube.com/watch?v=L_YIgP-JrAE&t=8s) (0:08–0:59)
- [Create Epic Smooth Animations That Grab Attention](https://www.youtube.com/watch?v=LgWP29N54e0&t=114s) (1:54–2:15)
- … altre 17 in `fonti/bart-vfx/catalogo.json`
- [Understand 3D Camera in After Effects (Vijay Gupta)](https://www.youtube.com/watch?v=r8ogd5AvBko&t=710s) (11:50–20:25) e (30:00–31:20)

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]

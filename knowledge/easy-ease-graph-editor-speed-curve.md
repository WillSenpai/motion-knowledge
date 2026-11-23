---
id: knowledge-easy-ease-graph-editor-speed-curve
slug: easy-ease-graph-editor-speed-curve
name: "Easy Ease e curva di velocità nel Graph Editor"
category: knowledge
type: knowledge
keywords: ["easy","ease","curva","velocità","nel","graph","editor","speed","curve"]
fonte: bart-vfx
frequenza: 25
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Easy Ease e curva di velocità nel Graph Editor

## Ricerca · easy ease curva velocità nel graph editor speed curve principio regola

> Principio ricavato da 25 video di bart-vfx (26 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Mai keyframe lineari: applicare sempre Easy Ease (F9) e poi modellare la curva di velocità. Picco spostato a sinistra (o curva «intro») per un ingresso scattante che frena dolcemente; picco al centro («mid graph») per movimenti simmetrici e fluidi; picco ripido e keyframe ravvicinati per un movimento secco. Usare la stessa curva su tutti i livelli di una scena per un ritmo coerente, e spostare di un frame l'ultimo keyframe se il movimento si spegne prima della fine. In motore: easing cubic-bezier con picco asimmetrico (es. ease-out forte per l'ingresso).

## Come si fa in After Effects (dalla fonte)
- Selezionare i due keyframe, Keyframe Assistant > Easy Ease
- Graph Editor; creare un picco a sinistra o al centro trascinando il punto giallo
- Eventualmente comprimere i keyframe per rendere il movimento piu rapido
- Keyframe assistant > Easy Ease sui due keyframe di Z
- Nel graph editor spostare i punti gialli verso il centro per un picco più ripido
- Spostare il picco a sinistra per la velocità massima all'inizio
- Selezionare i keyframe e premere F9 per easy ease
- Aprire il Graph Editor e fare Fit Graph
- Trascinare il punto giallo del picco verso sinistra per movimento fluido
- Trascinare il picco verso l'alto per aumentare il rimbalzo
- Usare il grafico a meta' (mid graph), con entrambi i punti al centro, per un movimento simmetrico
- Selezionare i keyframe e applicare il mid graph

Valori citati: durata_movimento_secondi = 2 · spostamento_keyframe_frame = 1 · tasto_easy_ease = F9 · opacita_level_up = 50

## Fonti
- [Create Seamless 3D Transition](https://www.youtube.com/watch?v=0cqvUn_ju5I&t=187s) (3:07–3:28)
- [The Editing Style Every Editor Should Learn | After Effects](https://www.youtube.com/watch?v=3dCImrHBHD0&t=319s) (5:19–5:40)
- [Your Edits Look CHEAP? Watch This | After Effects](https://www.youtube.com/watch?v=6NzEuOXCS10&t=113s) (1:53–3:01)
- [How to create 3D Timeline Effect](https://www.youtube.com/watch?v=7AlUAz5cuBE&t=327s) (5:27–5:49)
- [Your animations don't feel smooth? Watch This.](https://www.youtube.com/watch?v=DZ8wARtYT1A&t=623s) (10:23–10:43)
- [Use Opacity to Grab Attention](https://www.youtube.com/watch?v=L_YIgP-JrAE&t=133s) (2:13–2:13)
- [Create Epic Smooth Animations That Grab Attention](https://www.youtube.com/watch?v=LgWP29N54e0&t=49s) (0:49–3:26)
- [I wanted to share it with you for a while](https://www.youtube.com/watch?v=N4Gvpjj850o&t=161s) (2:41–3:02)
- [Make your Edits look Premium (Editing Starbucks AD)  | After Effects Tutorial](https://www.youtube.com/watch?v=N4PYgoJudbk&t=127s) (2:07–2:28)
- [This Editing Niche is Underrated | After Effects](https://www.youtube.com/watch?v=Oc9OO2oStQQ&t=560s) (9:20–9:44)
- [Make Epic Transtion in a Few Clicks!](https://www.youtube.com/watch?v=PuZM4zkp4q0&t=181s) (3:01–3:24)
- [Emphasize Assets with that Glow Technique](https://www.youtube.com/watch?v=Ql5giJKHQIc&t=46s) (0:46–0:46)
- … altre 14 in `fonti/bart-vfx/catalogo.json`

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]


## Teoria e fonti (23/11/2026)
- Easy Ease è solo il punto di partenza: il vero controllo è nel graph editor, dove si aumenta l'influenza delle maniglie con Shift per mantenerle orizzontali (Jake Bartlett, 4:47–5:33 e 9:18). Con gli stessi keyframe nello stesso tempo cambia solo lo spacing ([[timing-e-spacing-distanza-tra-frame]]).
- Speed graph: coerente su ogni proprietà, abbinato al motion path; value graph per rimbalzi e overshoot. Dettagli in [[graph-editor-value-graph-o-speed-graph]].
- Valori di influenza usati da un autore (75%, 90%, 100%, 45%) in [[influenza-easing-valori-di-riferimento]].
- Un picco di velocità spostato verso sinistra e il picco come punto di taglio sono confermati da Vane Motion (OV5U-0SGrcE, 46:22; WPyYEuz_iOs, 54:51).
- Fonti: [The LAST graph editor tutorial (Jake Bartlett)](https://www.youtube.com/watch?v=7pOCtlrrE3Y&t=287s) (4:47); [Beautiful easing curves (Jake Bartlett)](https://www.youtube.com/watch?v=6zrEKEuJGKs&t=126s) (2:06–2:57).

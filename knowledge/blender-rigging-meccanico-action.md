---
id: knowledge-blender-rigging-meccanico-action
slug: blender-rigging-meccanico-action
name: "Blender rigging meccanico: driver, Copy Rotation, Transformation e vincolo Action"
category: knowledge
type: knowledge
keywords: [blender, rigging meccanico, mechanical rig, action constraint, vincolo action, transformation constraint, driver, curva del driver, automazione, pistoni, braccio robotico, pezzi che si muovono insieme, pugno, limit location, affect transform, slotted actions]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender rigging meccanico: driver, Copy Rotation, Transformation e vincolo Action

## Ricerca · un controllo che muove più pezzi meccanici in sequenza, gomito robotico che si sposta quando il braccio si piega, far partire un'animazione già pronta trascinando un osso, chiudere la mano a pugno con un cursore

## Regola
I fondamenti del rig meccanico sono gli stessi del rig organico: posizione del perno, roll e pesi. Le parti rigide si assegnano intere a un osso. Prima di automatizzare un pezzo conviene chiedersi se ne valga la pena, perché a volte basta animarlo a mano in un secondo passaggio.

L'automatismo va agganciato alla catena **MCH**, quella vincolata sia all'IK sia all'FK, così funziona in entrambe le modalità.

## Valori pratici
**Pezzo del gomito che scorre quando il braccio si piega (L3 358:15).** Tre modi equivalenti:
1. **Driver** sulla rotazione X del pezzo: variabile Transform Channel, X rotation local dell'MCH lower arm, espressione `var * 0.2`. In alternativa si tiene `var` e si abbassa il secondo punto della curva nel Drivers editor. Il driver però blocca l'animazione manuale.
2. **Copy Rotation** local/local, solo X, influenza 0,2, mix **Add**: il pezzo resta animabile a mano.
3. **Transformation**: rotazione → rotazione, X da 0 a 100 → X da 0 a 20.

Il controllo è figlio dell'MCH lower arm. Il suo DEF ha un Copy Transforms. Con Parent With **Empty Groups** si aggiungono i nuovi gruppi senza toccare i pesi già dipinti.

**Vincolo Action (L3 372:14), «sembra di barare»**
1. Si anima la sequenza dei pezzi dal fotogramma 1 al 10, con interpolazione **lineare**, in un'azione `AC_nome`. Le si dà il fake user (scudo) e la si scollega dall'armatura.
2. Ogni pezzo riceve un vincolo Action con target l'osso di controllo, canale **Y Location local**, Min 0, Max uguale alla distanza misurata spostando il controllo dove l'animazione deve finire, e frame 1-10.
3. Pose → Constraints → Copy Constraints to Selected.

I pezzi restano animabili a mano. Lo stesso controllo può far partire un'altra parte della stessa azione con un altro canale: scala da 1 a 0,5 → pugno sulle dita.

**Limiti del controllo**
- Il controllo ha Limit Location local con **Affect Transform**, altrimenti il valore va oltre il limite senza che si veda.
- Le rotazioni sono bloccate in Euler XYZ.
- Si aggiunge con Shift+M alle collezioni IK e FK del braccio.

**Blender 4.4+ (slotted actions)**
- Si sceglie l'azione contenitore e poi lo slot.
- Più azioni AC possono stare sotto un'unica azione contenitore.

## In Python (Blender in -b)
```python
c = pb['pezzo'].constraints.new('ACTION')
c.target = rig; c.subtarget = 'controllo'; c.transform_channel = 'LOCATION_Y'; c.target_space = 'LOCAL'
c.action = bpy.data.actions['AC_pezzi']; c.frame_start, c.frame_end = 1, 10; c.min, c.max = 0.0, 0.109
```
Con le slotted actions di Blender 4.4 serve anche lo slot (`c.action_slot`): da verificare nella prima ricetta che lo usa. Prima di salvare, l'azione deve avere `use_fake_user = True`.

## Errori comuni
- Animazione AC con ease in/out: il pezzo non segue linearmente il controllo.
- Lasciare l'azione AC attiva sull'armatura: si riproduce nella timeline.
- Range Min e Max invertiti per la scala: per un controllo che si rimpicciolisce si va da 1 a 0,5.

## Fonti
- [Livello 3](https://www.youtube.com/watch?v=A147p_zDwO4&t=21098s) (meccanico 351:38-399:28; driver 366:03, Copy Rotation 369:22, Transformation 370:47, Action 372:14-399:06)

## Collegamenti
- [[blender-rigging-torsioni-ikfk-piede]]
- [[blender-shape-keys-driver]]
- [[blender-interpolazione-keyframe]]

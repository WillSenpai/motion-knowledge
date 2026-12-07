---
id: knowledge-blender-rigging-pesi
slug: blender-rigging-pesi
name: "Blender rigging: pittura dei pesi (weight paint) dai pesi automatici al risultato pulito"
category: knowledge
type: knowledge
keywords: [blender, weight paint, pesi, vertex groups, gruppi di vertici, automatic weights, auto normalize, deformazione, compenetrazione, mesh che si stacca, lock, levels, preserve volume, bone heat weighting failed, hard surface]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender rigging: pittura dei pesi (weight paint) dai pesi automatici al risultato pulito

## Ricerca · la mesh si deforma male o si stacca quando muovo le ossa, correggere i pesi automatici, polso che si strozza, gomito molle, pezzi rigidi che devono seguire un osso solo

## Regola
Si parte dai pesi automatici: coprono circa l'80% del lavoro. Il resto si ottiene così:
- **pochi ossi per zona**: le mesh si staccano quando troppe ossa si contendono la stessa area;
- **pittura in posa**, su una breve animazione di prova con pose estreme;
- **pesi duri con una leggera compenetrazione**, che sono meglio di pesi troppo morbidi e «molli».

## Valori pratici
**Impostazioni del pennello**
- Blend Add, weight 1, strength 0,1-0,2, **Auto Normalize sempre attivo**.
- Click aggiunge, Ctrl+click toglie, Shift+click sfuma.
- Add toglie davvero fino a 0; Mix lascia uno 0,001 che non si cancella.

**Visualizzazione e selezione**
- Front Faces Only spento. Falloff **Projected** per dipingere attraverso la mesh, solo in vista ortogonale, poi si torna a Sphere.
- Overlay: Zero Weights «Active» e weight contours.
- Mask a vertici (tasto 2) per non sporcare l'altra gamba; Ctrl+I inverte la selezione.

**Metodo**
- Si lavora dal piede in su. Il tallone va al 100% sul piede.
- Animazione di prova: chiavi a 1, 10, 20, 30 con pose estreme (spaccata, braccio su e giù). In weight paint, Alt+rotella scorre i fotogrammi.
- Si bloccano i gruppi già finiti: Weights → Locks → Lock Selected.

**Cuciture**
- Sulle cuciture tra due oggetti (manica e mano, colletto e collo) si usa un pennello Mix duplicato, weight 0,5 e strength 1: si dipinge fino a un verde uniforme. Il 50/50 tiene unite le due mesh. 0,75/0,25 per sbilanciare.
- Per un gap tra scarpa e pantaloni: si toglie l'osso che invade e si estende il piede sui pantaloni.

**Gruppi interi**
- Denti e occhi: in edit, Item → Vertex Weights, si imposta DEF-head a 1, si toglie il resto, Copy su tutti i selezionati, poi Weights → Clean.
- Ctrl+J unisce le mesh per dipingerle insieme, P le separa di nuovo: non perde nulla.

**Hard surface (L3 321:02)**
- Se compare «Bone heat weighting failed», si separano le parti con L e P e si assegna ogni parte a un gruppo DEF-.
- Le parti morbide usano Weights → Assign Automatic From Bones, solo con le ossa selezionate e solo sui vertici selezionati.
- Per indurire i pesi: Weights → Levels con offset negativo su Selected Pose Bones, poi Normalize All con Lock Active spento.

**Preserve Volume**
- Elimina l'effetto caramella, ma gonfia l'ascella.
- Correzione: si duplica il modificatore armatura; il secondo è senza Preserve Volume, con **Multi Modifier** e un gruppo «preserve» dipinto dove gonfia. Non si esporta nei motori di gioco.

**Gruppi inutili**
- I gruppi lasciati dalle ossa non deformanti si eliminano così: lock di tutti i gruppi DEF → Delete All Unlocked.

## In Python (Blender in -b)
- Gruppo intero: `g = ob.vertex_groups.new(name='DEF-x'); g.add(indici, 1.0, 'REPLACE')`.
- Pesi automatici: `bpy.ops.object.parent_set(type='ARMATURE_AUTO')` con la mesh selezionata e l'armatura attiva. In -b va provato caso per caso; per oggetti rigidi conviene assegnare i gruppi a mano.

## Errori comuni
- Lasciare Deform acceso su ossa di controllo: i pesi automatici le includono.
- Lisciare troppo: la deformazione diventa gommosa.
- Lasciare Projected attivo in prospettiva: si dipinge dove non si vuole.

## Fonti
- [Livello 1](https://www.youtube.com/watch?v=Ldki5txSn5U&t=1531s) (25:31-29:32)
- [Livello 2](https://www.youtube.com/watch?v=FzQVpzXcFX0&t=5345s) (89:05-108:54, Preserve Volume 110:12)
- [Livello 3](https://www.youtube.com/watch?v=A147p_zDwO4&t=16004s) (266:44-350:52)
- [Preserve Volume corretto](https://www.youtube.com/watch?v=n_waiAcd8xY)

## Collegamenti
- [[blender-rigging-armatura-ik]]
- [[blender-rigging-volto-shape-key]]

---
id: knowledge-blender-rigging-torsioni-ikfk-piede
slug: blender-rigging-torsioni-ikfk-piede
name: "Blender rigging: torsioni, switch IK/FK, Foot Roll, isolamento degli arti e dita"
category: knowledge
type: knowledge
keywords: [blender, rigging, rig 3D, passare da IK a FK, switch IK FK, cursore IK FK, proprietà fk_ik, twist bones, torsione, candy wrapper, IK FK switch, copy transforms, driver, custom property, foot roll, piede, perni, limit rotation, isolamento arti, follow, dita, transformation constraint, rigify, colonna]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender rigging: torsioni, switch IK/FK, Foot Roll, isolamento degli arti e dita

## Ricerca · passare da IK a FK con un cursore nel rig 3D di Blender, polso che si attorciglia come una caramella, piede che rolla su tallone e punta con un solo controllo, braccia che non seguono il busto, dita che si chiudono scalando un controllo

## Regola
Gli automatismi di un rig si costruiscono con pochi schemi ripetuti:
- **copia MCH vincolata + originale figlio della copia**: l'osso resta animabile a mano sopra l'automatismo;
- **due Copy Transforms** (FK e IK) sulla catena principale, con l'influenza del secondo guidata da una proprietà;
- **perni concatenati** per il piede;
- **Copy Rotation in modalità Add** con influenze decrescenti per distribuire una rotazione su più ossa.

## Valori pratici
**Torsioni (L3 21:32)**
- 4 ossa per segmento: oltre 5 è inutile.
- Avambraccio: ogni osso ha Copy Rotation local/local verso la mano più Damped Track. Damped Track non tocca la rotazione sull'asse Y, quindi resta solo la torsione. Influenze 1 / 0,66 / 0,33 / 0,1.
- Braccio: Copy Location in catena (ognuno sulla coda del precedente) + Damped Track verso la coda + Copy Rotation 1 / 0,66 / 0,33 / 0,05.
- La pila dei vincoli si valuta dall'alto, quindi conta l'ordine.

**Colonna come in Rigify (L3 45:52)**
- Copie capovolte (Alt+F) del bacino fanno da controlli e gli originali diventano loro figli.
- Il controllo del petto curva la colonna con Copy Rotation local in modalità Add.
- Il torso è il padre di tutto, sotto la root.

**IK/FK (L3 57:55)**
- La catena principale ha Copy Transforms → FK e Copy Transforms → IK.
- Le catene FK e IK sono duplicate, costruite spostate (X ±0,3 o Z 0,2) e poi riportate in posizione. Ctrl+F2 per rinominarle in blocco.
- Una proprietà «FK IK» (float 0-1, dove 1 = IK) sta su un osso «settings», figlio della testa, e si vede in N → Item.
- Driver: Copy Data Path dalla proprietà, poi sull'influenza Add Driver → espressione `var`, Single Property sull'armatura.
- Si usano solo valori 0 o 1: a 0,86 l'arto è un po' FK.

**Foot Roll (L3 97:23)**
- Perni senza padre, concatenati: IK target → ball → toe → heel → inside → outside → caviglia, e la caviglia è il nuovo controllo IK.
- La punta ha un Damped Track verso un bersaglio figlio del perno toe.
- Il controllo Roll dà Copy Rotation local a ogni perno, più un Limit Rotation (owner local): heel X da -90 a 0, toe X da 0 a 90, inside Z da -90 a 0, outside Z da 0 a 90.
- Il Roll non deve essere figlio di un perno (loop di dipendenza): va figlio del controllo IK.

**Isolamento degli arti (L3 119:46)**
- Catena: MCH parent (figlio del bacino) → MCH follow (Copy Location + Copy Rotation + Copy Scale, tutti in world) → osso FK figlio di follow.
- L'influenza della Copy Rotation, guidata dalla proprietà «follow», sceglie se l'arto segue il busto.
- Senza Copy Scale l'arto non si scala con la root.

**Dita (L3 157:21)**
- Un controllo per dito, copiato dalla base e ingrandito: dà Copy Rotation + Copy Location (local, mix Add) alla base.
- Le falangi hanno un vincolo **Transformation**: scala Z da 0 a 1 del controllo → rotazione Z da 90 a 0 (local/local), con Extrapolate per piegare anche all'indietro. Si scala il controllo e il dito si chiude.
- Il driver `1 - var` farebbe lo stesso, ma blocca la rotazione manuale.
- Palmo: l'osso esterno guida gli altri con Copy Rotation local mix Add a 0,5 e 0,25. Sono movimenti di circa 5°.

## In Python (Blender in -b)
- Proprietà: `pb['settings']['fk_ik'] = 1.0`.
- Driver sull'influenza: `fc = vincolo.driver_add('influence')`, una variabile `SINGLE_PROP` con `targets[0].id = rig` e `data_path = 'pose.bones["settings"]["fk_ik"]'`, espressione `var`.
- Limit Rotation: `use_limit_x`, `min_x`, `max_x` in radianti, `owner_space = 'LOCAL'`.

## Errori comuni
- Mettere i controlli FK in Euler e lasciare i quaternioni sulle ossa a un asse: si perdono i blocchi degli assi. Upper arm in quaternioni per evitare il gimbal lock.
- Dimenticare che Symmetrize non copia i driver.
- Usare Copy Rotation local/local verso un osso con padre ruotato: serve «Local with Parent» oppure lo schema vincolo + figlio.

## Fonti
- [Livello 2](https://www.youtube.com/watch?v=FzQVpzXcFX0&t=2065s) (polso 34:25, spalla 45:18, piede 55:32)
- [Livello 3](https://www.youtube.com/watch?v=A147p_zDwO4&t=1292s) (twist 21:32-45:31, colonna 45:52, IK/FK 57:55-97:01, piede 97:23-119:46, isolamento 119:46-134:23, mano 157:21-178:22)

## Collegamenti
- [[blender-rigging-armatura-ik]]
- [[blender-rigging-meccanico-action]]
- [[blender-shape-keys-driver]]

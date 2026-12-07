---
id: knowledge-blender-rigging-armatura-ik
slug: blender-rigging-armatura-ik
name: "Blender rigging: armatura, IK con pole, root e ossa DEF/MCH/controlli"
category: knowledge
type: knowledge
keywords: [blender, rigging, rig, armatura, armature, ossa, bones, IK, inverse kinematics, cinematica inversa, pole target, root, bone roll, DEF, MCH, controlli, bone collections, widget, custom shape, symmetrize, personaggio 3d]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender rigging: armatura, IK con pole, root e ossa DEF/MCH/controlli

## Ricerca · come costruire lo scheletro di un personaggio 3D in Blender, gamba con cinematica inversa e ginocchio che punta, osso root, separare ossa che deformano da controlli e meccanismi

## Regola
Un rig ha tre tipi di ossa, e conviene tenerli separati:
- le **DEF** deformano la mesh;
- le **MCH** fanno i meccanismi e nessuno le anima a mano;
- i **controlli** sono le uniche ossa che l'animatore tocca.

Tutto discende da una **root** a terra.

Le ossa vanno messe al **centro della massa** che muovono, non dove sta l'osso anatomico: la colonna va verso il centro del corpo, la spalla in profondità. Il **roll** si orienta in modo che ogni articolazione si pieghi su un solo asse locale, così le curve d'animazione restano semplici.

## Valori pratici
**Preparazione**
- Il modello va al centro del mondo, appoggiato al piano, rivolto verso -Y, con le trasformazioni applicate (Ctrl+A).
- L'armatura nasce all'origine e non si sposta mai in object mode.
- I nomi usano `.L` e `.R`, così Symmetrize e la simmetria in posa funzionano.

**IK della gamba (L1 16:54, L2 25:38)**
- Il vincolo IK va sullo stinco, con chain length 2.
- Il target nasce estruso dalla caviglia e poi si separa dal padre con Alt+P, altrimenti si crea un loop di dipendenza.
- Il pole parte dal ginocchio, spostato in avanti. Il pole angle si regola tra -90 e 90 finché la gamba non salta più; un valore fine tipo -89,1 elimina anche lo scarto residuo.
- Nella posa di riposo il ginocchio deve essere già leggermente piegato.
- Il piede è figlio del target (Keep Offset) e ha un Copy Location verso la coda dello stinco (head/tail = 1), così non affonda e non si stacca.
- Il pole è figlio del target.

**IK del braccio (L3 142:53)**
- Il target è una copia della mano, orientata come la mano, e dà alla mano un Copy Transforms.
- Il pole è figlio della clavicola.

**Vincoli specifici dell'IK**
- L'IK ignora Limit Rotation e i blocchi degli assi: si usano i lock nella sezione Inverse Kinematics dell'osso. Per esempio stinco e avambraccio meccanico bloccano Y e Z.
- L'IK viene valutato per ultimo.

**Root e deformazione**
- Root, target, pole e tutte le ossa non DEF hanno Deform spento.
- Dopo aver cambiato quali ossa deformano, si rifanno i pesi automatici.
- Verifica: muovendo, ruotando e scalando la root, tutto deve seguire. Nell'outliner non devono restare ossa senza padre, salvo la root.

**Separazione delle ossa DEF (L3 204:13)**
1. Si copiano tutte le ossa deformanti (Shift+D) e si rinominano con il prefisso `DEF-`.
2. Si tolgono i vincoli copiati (Ctrl+Alt+C).
3. Ogni osso DEF riceve un Copy Transforms verso l'osso omonimo senza prefisso.

La gerarchia delle DEF diventa così libera: si parenta in modo logico per l'export verso Unity o altri motori. Gli originali diventano ossa di «connessione» e non vanno più toccati.

**Collezioni**
- Struttura: CTRL (contenitore) con sotto-collezioni per funzione (Left Arm IK, Left Arm FK, Left Hand, Torso Main, Torso Secondary, Root); MCH (IK, FK, twist, altro); DEF in fondo.
- Shift+M aggiunge un osso a una seconda collezione.

**Widget (L2 76:14, L3 246:01)**
- Sono mesh wireframe con prefisso `WGT-`, tenute in una collezione nascosta.
- L'asse Y dell'oggetto corrisponde alla lunghezza dell'osso.
- **Override Transform** mostra la forma su un altro osso: la forma «curvy» delle anche sta sulla colonna vera.
- Colori: sinistra blu, destra rossa, controlli secondari gialli, torso arancio, root viola, settings verde. Wire width 2.

## In Python (Blender in -b)
- Le ossa si creano con `arm.edit_bones.new` dopo `bpy.ops.object.mode_set(mode='EDIT')`, che funziona anche in -b. Si impostano `head`, `tail`, `roll`, `parent` e `use_deform`.
- I vincoli si aggiungono in posa con `pb[nome].constraints.new('IK')` e poi `target`, `subtarget`, `pole_target`, `pole_subtarget`, `pole_angle`, `chain_count`.
- Esempio completo, con verifica numerica: `strumenti/blender/ricette/rig_palla.py`.

## Errori comuni
- Disattivare «Inherit Rotation» per non far affondare il piede: ignora anche la root.
- Premere Ctrl+Z una sola volta dopo aver cancellato delle ossa: vincoli e proprietà tornano solo premendolo di nuovo, finché si torna a prima della cancellazione.
- Symmetrize non copia i driver: in Blender 4.2+ si usa «Copy Driver to Selected» e si ricreano le proprietà dell'altro lato.
- La simmetria X in edit mode allinea i lati al primo G/R/S, quindi va spenta per arti asimmetrici. In posa invece conta solo il nome.

## Fonti
- [Livello 1](https://www.youtube.com/watch?v=Ldki5txSn5U&t=1014s) (IK 16:54-24:26, root 29:32, shape 32:02)
- [Livello 2](https://www.youtube.com/watch?v=FzQVpzXcFX0&t=308s) (posizione 5:08, roll 11:46, IK 25:38, widget 76:14)
- [Livello 3](https://www.youtube.com/watch?v=A147p_zDwO4&t=12253s) (DEF 204:13-227:34, collezioni 227:54, widget 246:01)

## Collegamenti
- [[blender-rigging-torsioni-ikfk-piede]]
- [[blender-rigging-pesi]]
- [[parenting-rig]]
- [[personaggio-rig-ritagli-articolazioni]]

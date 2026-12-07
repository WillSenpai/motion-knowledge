---
id: knowledge-blender-rigging-volto-shape-key
slug: blender-rigging-volto-shape-key
name: "Blender rigging del volto: shape key correttive, 16 espressioni e controlli sul viso"
category: knowledge
type: knowledge
keywords: [blender, face rig, volto, viso, espressioni, shape key, blend shapes, morph targets, corrective shape key, gomito, ginocchio, labiale, lip sync, sorriso, smile, frown, ARKit, Stop Staring, mandibola, jaw, occhi, lingua, stretch to, squash and stretch, controlli sul viso]
fonte: cgdive-rigging
updated: 2026-12-07
---
# Blender rigging del volto: shape key correttive, 16 espressioni e controlli sul viso

## Ricerca · dare espressioni e labiale a un personaggio 3D, gomito o ginocchio che si deformano male quando si piegano, sorriso e bocca aperta insieme, controlli da trascinare sulla faccia

## Regola
Le shape key si creano **a modello, rig e pesi finiti**: sono spostamenti rispetto a «Basis». Hanno tre proprietà importanti:
- sono **lineari**: una rotazione scolpita diventa una traslazione dritta;
- più chiavi **si sommano**;
- vanno oltre 0..1 con i Range, e -1 dà la direzione opposta.

Le ossa fanno ciò che ruota (mandibola, occhi, lingua); le shape key fanno la pelle. Ogni chiave è guidata da un osso: un driver sul valore oppure un controllo trascinabile sul viso.

## Valori pratici
**Correttive (L3 406:53)**
- Nome `CS_` (corrective shape). Si scolpisce nella posa estrema con il pennello Grab, Smooth 0,2 e automasking topology.
- Per modificarle in edit mode si attivano «On Cage» ed «Edit Mode» sul modificatore armatura.
- Driver sul valore: Transform Channel, X rotation **local** dell'MCH lower arm, che funziona sia in IK sia in FK.
- La curva del driver parte piatta e arriva a 1 solo a piega completa. Nel Drivers editor si spegne lo snapping per spostare i punti, poi si riaccende.
- Ginocchio: `-var` per il verso del roll.
- Spalla: si usa come sorgente il primo twist del braccio (Copy Location + Damped Track, non gira sul proprio asse). L'upper arm, che si torce, fa scattare la chiave.

**Ossa del volto (L3 429:36)**
- Mandibola, occhi e lingua sono DEF con una copia MCH e Copy Transforms. Le MCH sono figlie della testa.
- Occhi: Damped Track verso un eye target; i due target sono figli di un eye master centrato su X = 0.
- Jaw master estruso dalla coda della mandibola, con Damped Track: la mandibola si apre trascinando invece di ruotare.
- Lingua: 3 controlli con **Stretch To** (squash e stretch), figli della mandibola. Tra i controlli c'è un Copy Transforms local a 0,5 e 0,25, così basta muovere la punta.

**Shape key dal libro «Stop Staring» (L3 450:12)**
- Bocca: mouth wide; smile (scolpito **sopra** wide attivo); frown; narrow (pucker).
- Labbra: upper lip up, lower lip down, upper lip in, lower lip in.
- Occhi e sopracciglia: eyes closed, brows up e down, inner brow up e down, brow squeeze.
- Altre: sneer, squint, più mouth left/right e up/down.
- Per il mocap si usano invece le 52 shape key di ARKit.
- Lavoro di scultura: focale 85 mm, uno specchio sul tavolo, verifica delle combinazioni (smile + jaw aperta) e ritocco delle chiavi.

**Sinistra e destra**
- Si crea un vertex group per metà viso (Select → Side of Active), poi Smooth 1-2.
- Si attiva una sola chiave, si fa **New Shape From Mix**, e le due copie ricevono il campo Vertex Group sinistro e destro.
- Per forme asimmetriche: Mirror Shape Key.

**Controlli sul viso (L3 475:18)**
- Ossa `SK_` posizionate dove agiscono. Quelle della bocca e del labbro inferiore sono figlie della mandibola.
- Angolo della bocca: X → wide, Y → smile, -Y → frown con `-var`. Il clamp 0..1 delle chiavi separa da solo smile e frown.
- La scala del driver si regola in due modi: `var * 100` oppure alzando il punto della curva.
- Limit Location local con Affect Transform, con il massimo misurato. Symmetrize copia anche i vincoli. Sul lato destro X usa `-var`.
- Bocca: scala X → narrow con `(1 - var) * 2`.

## In Python (Blender in -b)
- Chiavi: `kb.shape_key` in `strumenti/blender/kit_blender.py`.
- Driver da osso: variabile `TRANSFORMS` con `targets[0].id = rig`, `bone_target = 'SK_mouth_corner.L'`, `transform_type = 'LOC_Y'`, `transform_space = 'LOCAL_SPACE'`. Lo stesso schema è usato per il driver dei quaternioni in `strumenti/blender/ricette/rig_palla.py`.
- `key_block.slider_min = -1` per il range negativo; `key_block.vertex_group = 'SK_left'` per il lato.

## Errori comuni
- Scolpire con il valore della chiave a 0: non succede niente.
- Fare New Shape From Mix con più chiavi attive: si duplica il mix, non la chiave.
- Smile e frown sullo stesso driver senza il segno: si attivano insieme.

## Fonti
- [Livello 3](https://www.youtube.com/watch?v=A147p_zDwO4&t=23988s) (basi 399:48, correttive 406:53-426:09, volto 426:35-500:50)

## Collegamenti
- [[blender-shape-keys-driver]]
- [[blender-rigging-pesi]]
- [[blender-rigging-armatura-ik]]

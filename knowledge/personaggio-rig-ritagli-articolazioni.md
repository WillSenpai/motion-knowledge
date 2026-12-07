---
id: knowledge-personaggio-rig-ritagli-articolazioni
slug: personaggio-rig-ritagli-articolazioni
name: "Rig di un personaggio a ritagli: tagli alle articolazioni, catena e IK"
category: knowledge
type: knowledge
keywords: [rig personaggio, cutout, ritagli, articolazioni, braccio, avambraccio, mano, duik, puppet pin, ik, cinematica inversa, perno, anchor point, gomito, spalla, animare illustrazione]
fonte: tutorial-youtube
updated: 2026-12-03
---
# Rig di un personaggio a ritagli: tagli alle articolazioni, catena e IK

## Ricerca · animare il braccio di un personaggio 2D ritagliato da un'illustrazione, dove tagliare le articolazioni, perno sul gomito, catena braccio avambraccio mano, cinematica inversa IK con Duik o puppet pin, sovrapposizione a diagramma di Venn, starch pin contro la deformazione del gomito, illustrazione ferma che si muove in Blender con ossa

## Regola
1. **Ogni parte che si muove è un livello a sé** (Cory Kerr): mano, avambraccio, braccio, busto. Il perno sta sull'articolazione e la parte figlia continua oltre il perno con lo stesso riempimento: le due parti si sovrappongono come in un diagramma di Venn, così ruotando non si apre mai un buco. Sul giunto: stesso tono, nessuna luce o mezzotono, meglio ancora un'ombra che nasconde la cucitura.
2. **Il taglio si progetta per l'escursione che serve.** Un pezzo disegnato per ruotare di 20° si rompe a 90°. Se un'illustrazione nasce per una posa (braccio appeso) non può fare un gesto ampio solo ruotando: servono disegni sostitutivi (sostituzione della mano o dell'avambraccio) o una guida 3D.
3. **Catena gerarchica + IK** (Duik Angela, Nijat Ibrahimli): mano → avambraccio → braccio → busto collegati in parentela, poi Auto-rig/IK genera un controllore unico per la mano; il gomito segue da solo. Si anima il controllore (posizione) e la rotazione della catena, non i singoli segmenti a mano.
4. **Puppet pin** (SonduckFilm) se il personaggio è un livello unico: perni sulle articolazioni, *overlap pin* per portare il braccio davanti al busto, *starch pin* sotto il gomito perché non si deformi, *advanced pin* sul palmo per ruotare e scalare la mano (lo scorcio verso la camera è una scala).
5. **Da illustrazione a Blender** (Kyokaz): parti separate su mesh, parti sovrapposte allungate «intere» sotto quelle davanti, gruppi di vertici con lo stesso nome delle ossa, modificatore Armature, IK con Shift+I su un osso bersaglio vicino alla mano.

## Errori comuni
- Ruotare solo l'avambraccio lasciando fermi spalla e busto: il gesto sembra meccanico (vedi [[personaggio-posa-da-posa-a-posa]]).
- Bordi del ritaglio chiusi da una linea di contorno: la cucitura si vede appena ruota.
- Usare un ritaglio oltre l'escursione per cui è disegnato (caso Ergo, 03/12/2026: avambraccio appeso ruotato di 130°, bocciato da William).

## Fonti
- [DUIK ANGELA: IK Rigging in 2 Minute (Nijat Ibrahimli)](https://www.youtube.com/watch?v=nFrhDJ57Nts) (0:18-2:45)
- [DUIK ANGELA: Hand Rigging with 2 ways (Nijat Ibrahimli)](https://www.youtube.com/watch?v=JLzEg3J2SEs) (1:12-3:28)
- [4 Puppet Pin Techniques (SonduckFilm)](https://www.youtube.com/watch?v=Fqls8BOZ-u0) (0:50-3:40)
- [Where to cut at the joints (Cory Kerr)](https://www.youtube.com/watch?v=RlfvgbcB-Us) (0:40-11:00)
- [Animate a 2D still image character in Blender (Kyokaz)](https://www.youtube.com/watch?v=4W75kBCFhdA) (0:06-2:12)

## Collegamenti
- [[personaggio-posa-da-posa-a-posa]]
- [[anticipazione-prima-del-movimento]]
- [[overshoot-e-assestamento]]

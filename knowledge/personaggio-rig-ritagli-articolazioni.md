---
id: knowledge-personaggio-rig-ritagli-articolazioni
slug: personaggio-rig-ritagli-articolazioni
name: "Rig di un personaggio a ritagli: tagli alle articolazioni, catena e IK"
category: knowledge
type: knowledge
keywords: [loopOut, oscillazione, testa che ruota sul collo, foto a livelli, psd, personaggio fotografico, parallasse 3d, rig personaggio, cutout, ritagli, articolazioni, braccio, avambraccio, mano, duik, puppet pin, ik, cinematica inversa, perno, anchor point, gomito, spalla, animare illustrazione]
fonte: tutorial-youtube
updated: 2026-12-09
---
# Rig di un personaggio a ritagli: tagli alle articolazioni, catena e IK

## Ricerca · animare il braccio di un personaggio 2D ritagliato da un'illustrazione, dove tagliare le articolazioni, perno sul gomito, catena braccio avambraccio mano, cinematica inversa IK con Duik o puppet pin, sovrapposizione a diagramma di Venn, starch pin contro la deformazione del gomito, illustrazione ferma che si muove in Blender con ossa

## Regola
1. **Ogni parte che si muove è un livello a sé** (Cory Kerr): mano, avambraccio, braccio, busto. Il perno sta sull'articolazione e la parte figlia continua oltre il perno con lo stesso riempimento: le due parti si sovrappongono come in un diagramma di Venn, così ruotando non si apre mai un buco. Sul giunto: stesso tono, nessuna luce o mezzotono, meglio ancora un'ombra che nasconde la cucitura.
2. **Il taglio si progetta per l'escursione che serve.** Un pezzo disegnato per ruotare di 20° si rompe a 90°. Se un'illustrazione nasce per una posa (braccio appeso) non può fare un gesto ampio solo ruotando: servono disegni sostitutivi (sostituzione della mano o dell'avambraccio) o una guida 3D.
3. **Catena gerarchica + IK** (Duik Angela, Nijat Ibrahimli): mano → avambraccio → braccio → busto collegati in parentela, poi Auto-rig/IK genera un controllore unico per la mano; il gomito segue da solo. Si anima il controllore (posizione) e la rotazione della catena, non i singoli segmenti a mano.
4. **Puppet pin** (SonduckFilm) se il personaggio è un livello unico: perni sulle articolazioni, *overlap pin* per portare il braccio davanti al busto, *starch pin* sotto il gomito perché non si deformi, *advanced pin* sul palmo per ruotare e scalare la mano (lo scorcio verso la camera è una scala).
5. **Da illustrazione a Blender** (Kyokaz): parti separate su mesh, parti sovrapposte allungate «intere» sotto quelle davanti, gruppi di vertici con lo stesso nome delle ossa, modificatore Armature, IK con Shift+I su un osso bersaglio vicino alla mano.

6. **Personaggio fotografico a livelli, movimento «vivo» minimo** (Motion Graphics Zone, stile Earn Edits): la foto è un PSD già diviso in livelli (Body, Face, Arm, Hand). Ancore sulle articolazioni (testa sul collo, braccio alla spalla, avambraccio al gomito), mano imparentata al braccio. Ogni parte oscilla poco in Z: braccio 0° → −10° → 0° (0, 1, 2 s), mano 0° → 15° → 0° (0, 1:15, 3 s), testa −8° → 10° → −8°; easy ease con influenza 70% e `loopOut()` perché non si fermi. Le chiavi della testa si spostano di qualche fotogramma rispetto al braccio, così le parti non si muovono insieme. Il personaggio sta poi in una scena 3D a profondità (es. Z 1400) su un nullo che lo fa scivolare via in X durante il passaggio di camera.
7. **Foto di una persona reale** (caso Trump, 09/12/2026): con una sola foto la testa è un livello rigido ritagliato lungo la mascella; il busto è lo stesso ritratto senza testa, eroso di circa 20 px, così sul collo i due livelli si sovrappongono. Si tiene la rotazione entro circa 3° e il su e giù entro 8 px, altrimenti sotto la guancia o il mento si vede il taglio. L’espressione si anima sulla stessa foto con un deformatore localizzato: vedi [[viso-foto-espressione-deformatore]]. Le teste di ricambio da altre foto sono state bocciate da William (09/12/2026): non combaciano con il corpo.

## Errori comuni
- Ruotare solo l'avambraccio lasciando fermi spalla e busto: il gesto sembra meccanico (vedi [[personaggio-posa-da-posa-a-posa]]).
- Bordi del ritaglio chiusi da una linea di contorno: la cucitura si vede appena ruota.
- Deformare la testa con una griglia (puppet pin) invece di ruotarla intera: il volto sembra «tirato» (bocciato da William, 09/12/2026).
- Bordo bianco da adesivo attorno a un ritaglio fotografico: bocciato da William (09/12/2026).
- Testa di ricambio ritagliata con un poligono che taglia capelli o mascella in linea retta: sembra «tagliata» (William, 09/12/2026). Scontornare la foto su un’area ampia, togliere la dominante dello sfondo (es. verde delle foglie) e mettere la testa dietro il busto, col collo che entra nel colletto.
- Testa di ricambio fuori asse rispetto al collo (William, 09/12/2026): allinearla al colletto, non agli occhi della testa originale. Se la testa nuova è girata, il collo vero della sua foto deve entrare al centro del colletto; togliere dal busto la pelle del collo vecchio.
- Usare un ritaglio oltre l'escursione per cui è disegnato (caso Ergo, 03/12/2026: avambraccio appeso ruotato di 130°, bocciato da William).

## Fonti
- [DUIK ANGELA: IK Rigging in 2 Minute (Nijat Ibrahimli)](https://www.youtube.com/watch?v=nFrhDJ57Nts) (0:18-2:45)
- [DUIK ANGELA: Hand Rigging with 2 ways (Nijat Ibrahimli)](https://www.youtube.com/watch?v=JLzEg3J2SEs) (1:12-3:28)
- [4 Puppet Pin Techniques (SonduckFilm)](https://www.youtube.com/watch?v=Fqls8BOZ-u0) (0:50-3:40)
- [Where to cut at the joints (Cory Kerr)](https://www.youtube.com/watch?v=RlfvgbcB-Us) (0:40-11:00)
- [How to Animate Viral Reels like Earn Edits (Motion Graphics Zone)](https://www.youtube.com/watch?v=y6eCo0rJ4IM) (47:37-54:12)
- [Character Animation Tutorial in After Effects, Puppet Pin Tool (Smertimba Graphics)](https://www.youtube.com/watch?v=Vu3RHRnoRM4) (0:16-1:45)
- [Animate a 2D still image character in Blender (Kyokaz)](https://www.youtube.com/watch?v=4W75kBCFhdA) (0:06-2:12)

## Collegamenti
- [[personaggio-posa-da-posa-a-posa]]
- [[anticipazione-prima-del-movimento]]
- [[overshoot-e-assestamento]]

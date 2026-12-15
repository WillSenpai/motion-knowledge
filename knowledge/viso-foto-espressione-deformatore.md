---
id: knowledge-viso-foto-espressione-deformatore
slug: viso-foto-espressione-deformatore
name: "Espressione del viso su una sola foto: ammiccamento e sorriso che si spegne con un deformatore localizzato"
category: knowledge
type: knowledge
keywords: [pollice in giù, pollice in su, girare la mano, ribaltare la mano, gesti del corpo, spalle, respiro, accasciarsi, sobbalzo, puppet pin corpo, espressione facciale, animare il viso, foto, ritratto, ammiccare, blink, palpebra, sopracciglia, angoli della bocca, sorriso, smorfia, liquify, puppet, mesh warp, deformatore, griglia, persona reale, personaggio fotografico, canvas, hyperframes]
fonte: tutorial-web
updated: 2026-12-09
---
# Espressione del viso (e gesti del corpo) su una sola foto: ammiccamento e sorriso che si spegne con un deformatore localizzato

## Ricerca · animare l'espressione del volto di una persona fotografata senza seconda foto, far ammiccare un ritratto, abbassare gli angoli della bocca, alzare le sopracciglia, smorfia dopo un sorriso, Liquify e Puppet di After Effects su una foto ferma, deformazione a griglia solo su occhi e bocca

## Regola
1. **Una sola foto, nessuna testa di ricambio.** Una testa presa da un'altra foto non combacia mai con il corpo (luce, angolo del collo, scala): bocciata da William il 09/12/2026. Il viso si anima deformando la foto stessa.
2. **Deformazione localizzata, non della testa intera** (Daniel Gies, «Facial expressions with Liquify», After Effects; TutKit «Comic face Liquify»). Una griglia fine (passo 4 px) copre solo la zona del volto; ogni vertice si sposta con bolle gaussiane centrate sui punti del viso, scalate da un'unica intensità *e(t)*. Il resto della foto resta identico. Se si deforma l'intera testa, il volto sembra «tirato» (errore della v1).
3. **Sorriso che si spegne** (valori provati su un volto largo circa 140 px, raggio delle bolle 11-18 px):
   - interno delle sopracciglia su di circa 10 px, esterno giù di 3 px (preoccupazione); per la rabbia, il contrario: interno giù;
   - angoli della bocca giù di circa 14 px e verso il centro di 7 px;
   - labbro superiore giù di 3 px, labbro inferiore su di 6 px, mento su di 4 px;
   - guance giù di 6 px.

   Il passaggio dura 0,38 s con ease-out cubico, agganciato al colpo (timbro, scossa).
4. **Ammiccamento** (AEJuice, «How to make a picture wink»): la pelle della palpebra superiore scende fino alla palpebra inferiore. Nella griglia i vertici tra il bordo alto dell'occhio e la palpebra inferiore vanno tutti sulla palpebra inferiore, e quelli tra sopracciglio e occhio si stirano in proporzione. La finestra orizzontale è morbida sulla larghezza dell'occhio. Tempi: 0,07 s per chiudere, 0,03 s chiuso, 0,1 s per riaprire. Due ammiccamenti in 4 s bastano a far sembrare vivo il ritratto.
5. **In HyperFrames:**
   - la testa è un `<canvas>` con le stesse coordinate del livello e si ridisegna solo dal tempo (`hf-seek` e `onUpdate` della timeline), con `buildReady` che aspetta l'immagine;
   - i triangoli si disegnano con una trasformazione affine e una clip allargata di 0,6 px, e con `imageSmoothingQuality = 'high'`;
   - le rotazioni GSAP della testa restano sul canvas.

   Il codice è in `produzione/trump-bitcoin/prova-trump/index.html`, funzioni `sposta`, `chiusura`, `espressione`.
6. **Persona reale:** solo espressioni, mai labiale o frasi messe in bocca (regola di William). Lo stile resta da ritaglio, riconoscibile come animazione.

7. **Gesti del corpo sulla stessa foto** (09/12/2026, prova Trump v7, approvata la tecnica del viso):
   - il busto diventa un canvas con una griglia più larga (passo 12 px), come i perni Puppet di After Effects;
   - si va dal centro verso l'esterno, con i principi di [[personaggio-posa-da-posa-a-posa]]:
     - respiro: il petto sale e scende di 3,5 px ogni 1,7 s;
     - la spalla del pollice si alza fino a 14 px insieme alla rotazione del braccio;
     - al colpo le spalle scattano su di 26 px in 0,14 s e ricadono in 0,25 s;
     - poi c'è l'accasciamento: in 0,5 s le spalle scendono di 30 px moltiplicati per la leva (più in alto, più si muove) e vanno in dentro, mentre il busto si piega di lato di 12 px;
   - le gambe restano ferme: il peso scende a zero tra y 1150 e 1320;
   - la parte alta del braccio si sposta come un osso rigido (peso uniforme dalla spalla al gomito), non come gomma;
   - testa e avambraccio sono livelli a parte dentro un contenitore che trasla seguendo lo spostamento del punto del corpo a cui sono attaccati (collo, gomito), così le giunture non si aprono;
   - il pollice pompa con una carica di +3° all'indietro, poi −16°, poi si assesta a −9°.
8. **Buco dietro un livello che si muove:** se il braccio ruota, sotto deve esserci tessuto. Il riempimento si fa in una sola passata larga (media normalizzata dei pixel della giacca, raggio circa 45 px, più una grana di 2 livelli) con un bordo sfumato; più passate di raggio diverso lasciano strisce.

9. **Pollice in su → pollice in giù con la stessa mano** (09/12/2026, v8):
   - la mano è un livello separato, ritagliato con un poligono disegnato sul contorno (non con una soglia di colore: in questa foto le ombre della pelle tendono al blu e la soglia le buca);
   - il livello della mano sta dentro il livello del braccio, quindi segue le sue rotazioni;
   - il giro reale è una rotazione attorno all'asse dell'avambraccio (pronazione); in 2D si rende con `scaleY` da 1 a −1, con il perno al centro del pugno (in HyperFrames `transform-origin` sul livello della mano). Una mano a pugno ribaltata in verticale si legge come pollice in giù;
   - tempi: carica a 1,08 in 0,08 s, giro fino a −1,12 in 0,2 s (`power2.inOut`), rimbalzo a −0,95 e assestamento a −1;
   - scia: sfocatura solo verticale (filtro SVG `feGaussianBlur` con `stdDeviation "0 9"` animato con `attr`) nel punto più veloce, cioè quando `scaleY` passa per zero. È l'equivalente del motion blur o dello smear frame di After Effects;
   - dopo il giro il braccio ribadisce il gesto con due spinte verso il basso;
   - dal livello del braccio va tolta la mano allargata di circa 7 px, altrimenti dopo il giro resta il contorno del pollice originale. Va tolto anche il pezzo di giacca che nella foto stava dietro il pollice.

## Errori comuni
- Spostamenti di 5-9 px: su un volto di 140 px il cambio quasi non si vede (prima prova). Servono 10-14 px sugli angoli della bocca.
- Bolle troppo larghe (raggio oltre 20 px): spostano anche naso e zigomi e il viso si gonfia.
- La zona della griglia deve finire dove gli spostamenti sono nulli, altrimenti al bordo si vede uno scalino.
- Teste di ricambio da altre foto: vedi la regola 1.

## Fonti
- Creative Cow, finto giro 3D di un ritaglio 2D con molto motion blur: https://creativecow.net/?p=59715
- Toon Boom Harmony, ribaltare le parti di un personaggio a ritagli: https://docs.toonboom.com/help/harmony/Content/HAR/Stage/017_Cut-out_Animation/055_H1_Flipping_Parts.html
- Character Animator, sostituire le mani con «Auto Swap»: https://community.adobe.com/t5/character-animator-discussions/how-to-flip-hands/m-p/13678126
- Battleaxe, Schmeeer (smear frame in After Effects): https://help.battleaxe.co/freebies/schmeeer
- Daniel Gies, «Facial expressions with Liquify» (After Effects), riassunto da PremiumBeat: https://www.premiumbeat.com/blog/after-effects-video-tutorial-facial-expressions-with-liquify-tool
- AEJuice, «How to make a picture wink in After Effects»: https://aejuice.com/blog/how-to-make-a-picture-wink-in-after-effects/
- TutKit, «Comic face Liquify in Photoshop»: https://www.tutkit.com/en/text-tutorials/28325-comic-face-liquify-in-photoshop-deliberately-changing-facial-expressions
- PremiumBeat, «Lo-fi cartoon mouth animation» (bocca mossa dall'audio, non usata per persone reali): https://www.premiumbeat.com/blog/after-effects-tutorial-lo-fi-cartoon-mouth-animation/

Collegate: [[personaggio-rig-ritagli-articolazioni]], [[blender-rigging-volto-shape-key]]

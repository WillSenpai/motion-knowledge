---
type: fonte
slug: zanehoyer-motion-graphics-resolve
updated: 2026-12-09
---
# Fonte: Zane Hoyer, «How to Edit High-End Motion Graphics | DaVinci Resolve»

## Ricerca · fonte motion graphics vetro liquido grafico widget cubi 3D

- **URL:** https://www.youtube.com/watch?v=HrJjO48E_Kg (Zane Hoyer; 10:54; Fusion di DaVinci Resolve). Il pacchetto a pagamento (super bouncy, quick bevel) è citato ma non serve.
- **Stile:** interfaccia «premium», con sfondi a gradiente a quattro angoli, sfere morbide con bevel, pannelli di vetro, testi bianchi sottili e rimbalzi elastici. Motion blur sempre acceso. Tutto entra con un ease «parte veloce, finisce lenta».

## Voci
1. **Sfere a gradiente con bevel che entrano di lato** (1:12-2:59). È una variante di [[sfondo-gradiente-colori]]: cerchi con gradiente a quattro angoli (arancio in un angolo) e un bevel leggero (spread basso, luce alta) che dà un bordo in rilievo. Entrano da fuori campo in 55 fotogrammi, con l'ease sopra.
2. **Pannello di vetro liquido che rimbalza in larghezza** (2:59-4:25, risultato 1:02-1:04). È una variante di [[vetro-distorsione-displacement]]: displace con offset -1 e rifrazione -4 su un rettangolo arrotondato, e lo sfondo dietro sfocato. La larghezza è animata con un overshoot a mano: 0, poi oltre la misura in 8 fotogrammi, sotto in 7, di nuovo oltre in 7, e si assesta in 10.
3. **Grafico a linea con punto che pulsa ed etichetta** (5:21-7:18, risultato 8:10-8:13). È una variante di [[chart-line-growth-mask]] e [[callout-punto-linea-etichette]]: un poligono smussato si disegna dal fotogramma 10 al 115, con motion blur. Sul picco un punto bianco cresce (0, grande in 8 fotogrammi, misura finale in 7) e l'etichetta «Buy» compare con un rimbalzo elastico. Le etichette dell'asse (3M, 5M, 10M) compaiono a scatti.
4. **Cambio di colore dello sfondo sincronizzato a un evento** (7:18-8:05). È una variante di [[background-color-flip]]: quando arriva l'etichetta, sfondo e sfere passano da arancio a viola in 20 fotogrammi. Funziona come un «accento» del momento chiave.
5. **Cubi 3D sparsi con numeri e pillola del titolo** (8:13-10:40, risultato 0:13-0:16). **Nuova** (Three.js): quattro cubi viola con gradiente, ruotati a caso intorno al centro, con numeri grandi in bassa opacità sulle facce. Al centro c'è una pillola lilla in rilievo con il titolo («Part 1»). La camera parte molto vicina e arretra.
6. **Bevel morbido sulle forme piatte** (0:47-0:53, prima e dopo). È un principio: ombra interna e luce di bordo trasformano un'icona piatta in un tasto in rilievo. È coperto in CSS da [[inner-glow-gradiente-logo]]; da aggiungere come preset «tasto in rilievo».
7. **Testo super elastico** (0:22-0:30). È esistente: [[bounce-posizione]] e [[lettere-cadono-rimbalzano]].

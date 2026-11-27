---
type: fonte
slug: smertimba-testi
updated: 2026-11-27
---
# Fonte: smertimba-testi

## Ricerca · fonte canale tutorial smertimba-testi after effects

64 video, 85 tecniche estratte, 49 voci nel catalogo (nuova 23, variante 11, esistente 8, non-implementabile 5, principio 2).
Le voci già in libreria sono collegate con [[link]]; le altre sono in `catalogo.json`, con fonti e minuti.

## Voci più frequenti
- [[tracking-collapse-reveal]] (nuova, 5 video): Tracking -100/-110 (lettere sovrapposte al centro), Y +100-150 e opacità 0; Start 0 → 100% in 1 s con Speed Graph a picco centrale (maniglie verso l'interno) o influenze 100/75-80: le lettere schizzano dal centro e salgono. Variante: secondo animatore di tracking 0 → 30 sfasato di 10 frame per una spinta finale. Implementata e validata (26/11).
- `range-ramp-text-reveal` (variante, 5 video): Animatore di posizione (Y da +75 a +150 px, o X 400 di lato, o Y negativa dall'alto) e opacità 0, range selector offset -100% → 100% in 1 s con Shape Ramp Up, Ease High 25-50%, Ease Low 100%: le lettere salgono e compaiono in sequenza morbida. Già coperta da character-stagger con distanza e direzione.
- [[cinematic-blur-random-reveal]] (nuova, 4 video): Animatore blur 100-200, scala 150% e opacità 0 a rampa in 1-2 s (Ease High 0, Ease Low 0/50) con Randomize Order: le lettere si mettono a fuoco e si rimpiccioliscono a caso; un secondo animatore porta il tracking da 0 a 5-10 in 3 s per una lenta espansione. Preset Evaporate invertito: stessa idea.
- [[char-scale-up-ramp]] (nuova, 4 video): Animatore di scala 0% (con o senza opacità 0) e range a rampa 1 s, Ease High 25-50%, Ease Low 100%: ogni lettera cresce dal suo centro in sequenza; il preset Scale In From Point parte dal centro della parola (ordine dal centro) o da sinistra.
- [[char-fade-ramp-in-out]] (nuova, 3 video): Animatore opacità 0% con offset -100% → 100% in 1 s, Ramp Up, Ease 25/25 o 50/50: le lettere si accendono da sinistra a destra; un secondo animatore duplicato con Ramp Down e keyframe a 2 s le spegne nello stesso verso. Il tempo di lettura è la distanza tra fine entrata e inizio uscita; le righe successive si incatenano.
- [[char-flip-3d-reveal]] (nuova, 3 video): Per-character 3D, rotazione Y ±90° (o X -90°) e opacità 0, range a rampa 1 s Ease 50/50 o 50/100: ogni lettera ruota dal profilo verso lo spettatore in sequenza; preset 3D Rotate by Character X.
- [[typewriter-text]] (esistente, 3 video): Preset Typewriter o animatore opacità 0 con Start 0 → 100% e Smoothness 0%: le lettere compaiono a scatto; la distanza tra i keyframe regola la velocità.
- [[masked-text-reveal]] (esistente, 3 video): Maschera rettangolare (o shape come track matte) sopra il testo con il bordo appena sotto: il testo sale da fuori maschera alla posizione in 1 s con F9 e maniglia finale tirata a sinistra (partenza rapida, frenata lunga).
- [[immagine-dentro-testo-zoom]] (nuova, 3 video): Il video usa il testo come track matte alpha e si vede solo dentro le lettere; con l'anchor spostato su una lettera, la scala del testo cresce in 5 s (partenza lenta, accelera) finché si entra nella lettera e resta solo il video.
- [[lettere-cadono-rimbalzano]] (nuova, 3 video): Le lettere arrivano una a una (Y -100/-200 dall'alto o +100 dal basso, scala Y 0 → 100) con un rimbalzo smorzato: con un expression selector di overshoot (frequency 1 = lento, 10 = nervoso; decay 5 ideale) oppure senza espressioni con tre animatori di posizione (-100, +50, -10) sfasati di 5 frame più una dissolvenza di 0,5 s.
- `testo-estruso-3d` (non-implementabile, 3 video): Renderer Cinema 4D: testo 3D estruso (50-100, bevel convesso o angolare), spot/parallel light e ambient bassa, environment layer per i riflessi; rotazione Y 0 → 359° in loop o camera che orbita.
- [[random-order-char-reveal]] (nuova, 2 video): Rampa con Ease 50/50 e Randomize Order: le lettere compaiono (anche salendo dal basso) in ordine casuale, il Random Seed cambia l'ordine; un animatore duplicato con Ramp Down e seed diverso, sfasato di circa 2 s, le fa svanire in un altro ordine casuale.
- [[pop-overshoot-carattere]] (variante, 2 video): Animatore 1 di scala 0% (con Y +200 e opacità 0) a rampa 1 s Ease 50/50; animatore 2 duplicato sfasato di 10 frame con scala 150% e Y -100 (metà, segno opposto): ogni lettera supera la misura e la posizione e si assesta. Comp a 60 fps.
- [[shape-pop]] (esistente, 2 video): Anchor al centro, scala del livello 0 → 125% in 3-4 frame → 100% in 3-4 frame, motion blur: pop secco, molto usato per i sottotitoli; split e duplicato del livello per le righe successive.
- [[random-flicker-reveal]] (nuova, 2 video): Opacità 0, Smoothness 0%, Randomize Order, Start 0 → 100% e Random Seed 0 → 25/50 in 1 s: le lettere si accendono a scatti in ordine casuale e cambiante. Variante: copia solo contorno (stroke 1 px) con seed diverso sopra la piena, e due Glow (default + raggio 500).
- [[turbulent-forme-liquide]] (variante, 2 video): Turbulent Displace amount 15, size 15 sul testo; il Random Seed animato (0 → 25-100, o espressione time*5) cambia la deformazione a ogni fotogramma o a scatti: testo che ribolle come disegnato a mano; due Glow (default + raggio 600).
- `element-3d-testo` (non-implementabile, 2 video): Element 3D: testo cromato estruso; con Multi-Object le lettere partono ruotate a caso (-180) e allargate e si ricompongono in 6 s; versioni a strati con texture luminose, piano a specchio e profondità di campo.
- `preset-e-uscita-invertita` (principio, 2 video): Un'animazione riuscita si salva come Animation Preset e si riapplica ai nuovi testi; l'uscita si ottiene duplicando il precomp dell'entrata e invertendolo nel tempo (Time Reverse Layer).
- `word-based-text-reveal` (variante, 1 video): Come la rampa per lettera con Based On: Words: le parole intere salgono (Y 100) e compaiono in sequenza, Ease High 25%, Ease Low 100%.
- [[stretch-pop-larghezza]] (nuova, 1 video): Effetto Transform con scala non uniforme: larghezza 0 → 125 in 3 frame → 100 in 3 frame, altezza fissa: il testo si spalanca in orizzontale con un superamento; shutter angle alto per il motion blur; salvato come preset.
- [[lampeggio-opacita-hold]] (variante, 1 video): Animatore opacità 0% con wiggly selector a 50 wiggles/s, correlation 50% (100% tutte insieme, 0% singole); un keyframe di opacità 0 → 100% dell'animatore ferma il lampeggio.
- [[wiggly-letters]] (esistente, 1 video): Animatore di posizione 20,20 (50,50 più forte) con wiggly selector, 30 wiggles/s; Based On Words per muovere parole intere.
- [[wiggle-posizione-tremolio]] (esistente, 1 video): Preset Wiggle Position su un precomp del testo: velocità 1 e ampiezza 20 per fluttuare, 10 e 50 per tremare; il precomp permette di cambiare parola senza interrompere il movimento.
- [[lettere-quattro-direzioni-scie]] (nuova, 1 video): Ogni lettera è un livello: la prima entra da sinistra, l'ultima da destra, quelle centrali dall'alto e dal basso arrivando stirate in verticale (anchor sul bordo opposto) e tornando al 100% in 20 frame con un rimbalzo inerziale; tratti bianchi (44 px) che si disegnano e si cancellano in 15 frame fanno da scie di velocità.
- [[onda-lettere-loop]] (nuova, 1 video): Animatore di posizione Y -50/-100 con range Shape Smooth che scorre da -100% a +100% in 2 s, un secondo uguale sfasato di 1 s, loopOut su entrambi: un'onda (o un rimbalzo) attraversa la parola all'infinito.
- [[number-counter-expression]] (variante, 1 video): Uno Slider Control in secondi (60 → 0 su tutta la comp) letto da un'espressione su Source Text, formattata in minuti e secondi a due cifre.
- [[testo-lungo-percorso]] (nuova, 1 video): Una maschera curva tracciata con la penna diventa il percorso del testo (Path Options), Perpendicular to Path attivo; First Margin animato in 5 s da fuori schermo all'altro lato fa scorrere le lettere lungo la curva; funziona anche su un'ellisse.
- [[trim-path-draw]] (variante, 1 video): Maschere aperte ricalcate al centro del tratto di ogni lettera di un font corsivo; l'effetto Stroke (Reveal Original Image, All Masks, Stroke Sequentially, brush 30) con End 0 → 100% in 2 s scopre il testo come scritto a mano.
- `contorno-luminoso-bagliori` (nuova, 1 video): Create Masks from Text: l'effetto Stroke (brush 4, hardness 100, tutte le maschere insieme) disegna i contorni di tutte le lettere con End 0 → 100% in 2 s; un lens flare in Screen per ogni contorno segue la punta del tratto, entra ed esce in 10 frame.
- [[text-glow]] (variante, 1 video): Sette Drop Shadow con distanza 0, opacità 100 e softness 10, 50, 100, 200, 400, 1000, 2000 (l'ultima al 50%) su un font sottile danno un neon morbido; il colore viene da un solo Color Control.
- [[testo-casella-adattiva]] (esistente, 1 video): Shift Channels (alpha Full On), Fill, Minimax (raggio) e CC Composite: un riquadro colorato che segue la lunghezza del testo; nel web è un padding attorno al testo.
- [[testo-riflesso-specchio]] (nuova, 1 video): Mirror su adjustment layer (angolo 90°, centro sotto il testo) crea il riflesso capovolto; una maschera con feather 150 lo sfuma verso il basso; il testo sale da una maschera in 2 s con frenata lunga e il riflesso lo segue a specchio.
- [[text-tracking-expansion]] (esistente, 1 video): Tracking 0 → 75 in 5 s con easy ease (o picco a sinistra), opacità 100 → 0 nell'ultimo mezzo secondo, due Glow (default + raggio 500 a 0,5).
- [[testo-diviso-meta-maschera]] (variante, 1 video): Due copie del testo, metà superiore e inferiore (maschera e maschera invertita); in 15 frame la metà alta va a (+20, -10) e la bassa a (-20, +10) con picco a sinistra, un'ombra morbida (200) compare sulla metà alta; skew -10 su tutto.
- [[parole-impilate-che-si-aprono]] (nuova, 1 video): Ogni parola compare con un reveal snappy (Y 60, tracking -150, 15 frame, picco centrale), poi le sue due metà (stessa maschera, una invertita) si separano in alto e in basso in 1 s e al centro compare la parola successiva più piccola; tre parole impilate, skew -8, zoom finale 100 → 90%.
- [[titolo-due-righe-linea-centrale]] (nuova, 1 video): Due parole sopra e sotto la linea orizzontale centrale, ciascuna visibile solo nella sua metà: la riga alta sale dal basso (Y 120) e la bassa scende dall'alto (Y -120) con tracking -100 e Start 0 → 100% in 2 s a picco centrale, la seconda sfasata di 15 frame; zoom 100 → 90%, skew -8; uscita = stessa animazione al contrario.
- [[linea-tergicristallo-scambia-parole]] (nuova, 1 video): Una linea verticale bianca (20 px) cresce dal centro in 15 frame, poi attraversa la parola in 1 s trascinando una maschera collegata: dietro di lei compare la prima parola; tornando indietro nasconde la prima e rivela la seconda (maschera invertita), poi si richiude. Speed graph simmetrico.
- [[callout-punto-linea-etichette]] (nuova, 1 video): Un cerchio (stroke 5) e due linee spezzate si disegnano con trim End 0 → 100% in 10 frame, sfasati di 5; due barre piene (400×90) crescono in larghezza dal lato della linea e i testi salgono dal basso dentro di loro (visibili solo dentro la barra); tutto in 2 s, testi con picco a sinistra.
- [[odometer-number-roll]] (variante, 1 video): CC RepeTile ripete il testo in colonna, una fessura orizzontale larga quanto lo schermo fa da track matte, la colonna scorre in Y fino al testo originale con frenata lunga: le parole rotolano e si fermano.
- [[lettere-a-rullo-alternate]] (nuova, 1 video): Ogni lettera (isolata da una maschera) scorre come un rullo con l'effetto Offset: le dispari arrivano dall'alto (-2000), le pari dal basso (+2200) e tutte si fermano insieme a 4 s con forte frenata; apertura con barre CC Jaws in 5 frame, zoom 125 → 100%, tre Glow (default, 500, 1000 a 0,2).

## Video → voci
- [Smooth Text Animation in After Effects | Text Reveal Animation | Title Animation](https://www.youtube.com/watch?v=zJIgPIOk6nI): [[tracking-collapse-reveal]]
- [5 Title Animations in After Effects | After Effects Tutorial](https://www.youtube.com/watch?v=50jjngdM1Eo): [[tracking-collapse-reveal]], `range-ramp-text-reveal`, [[cinematic-blur-random-reveal]], [[char-scale-up-ramp]]
- [Snappy Text Animation in After Effects | After Effects Text Animation](https://www.youtube.com/watch?v=JngZAn0gcQk): [[tracking-collapse-reveal]]
- [10 Text Animations in After Effects | 10 Title Animations | After Effects Tutorial](https://www.youtube.com/watch?v=lRYGnwitZpY): [[tracking-collapse-reveal]], `range-ramp-text-reveal`, [[cinematic-blur-random-reveal]], [[char-scale-up-ramp]], [[char-fade-ramp-in-out]], [[char-flip-3d-reveal]], [[typewriter-text]], [[masked-text-reveal]], [[shape-pop]], [[random-flicker-reveal]]
- [Snappy Text Animation Tutorial in After Effects | Typography Tutorial](https://www.youtube.com/watch?v=y8LWMIcfZbQ): [[tracking-collapse-reveal]], [[testo-fantasma-gigante-sfondo]]
- [Smooth Text Animation in After Effects](https://www.youtube.com/watch?v=-VCxTi8sJ-s): `range-ramp-text-reveal`
- [SMOOTH TEXT Animation in After Effects](https://www.youtube.com/watch?v=G8QnnVfJsnE): `range-ramp-text-reveal`
- [Text Position Animation in After Effects | Text Reveal Animation | Title Animations](https://www.youtube.com/watch?v=708O2-6IJ8g): `range-ramp-text-reveal`
- [Cinematic Text Tutorial in After Effects | Cinematic Blur Effect | Text Animation](https://www.youtube.com/watch?v=3eZI6E2jApw): [[cinematic-blur-random-reveal]]
- [5 BEST TEXT ANIMATION PRESETS in After Effects](https://www.youtube.com/watch?v=OknCLOVI9RY): [[cinematic-blur-random-reveal]], [[char-scale-up-ramp]], [[char-fade-ramp-in-out]], [[char-flip-3d-reveal]]
- [Scale Text Animation in After Effects | Text Animation Tutorial](https://www.youtube.com/watch?v=r3Hs9eP3muk): [[char-scale-up-ramp]]
- [Text Fade In and Fade Out Animation Tutorial in After Effects | Text Animation | No Plugins](https://www.youtube.com/watch?v=8IdYwy7qz7s): [[char-fade-ramp-in-out]]
- [Text Flip Animation in After Effects | Text Animation | Text Reveal](https://www.youtube.com/watch?v=xdSx_c_V3NM): [[char-flip-3d-reveal]]
- [How To Make TYPEWRITER Effect in After Effects](https://www.youtube.com/watch?v=Yc2KvUguMuQ): [[typewriter-text]]
- [Typewriter Text Effect Tutorial in After Effects | Without Expressions](https://www.youtube.com/watch?v=JnlTu5fdaGY): [[typewriter-text]]
- [Text Reveal Animation in After Effects | Sliding Text Animation](https://www.youtube.com/watch?v=5uyi28nY4wk): [[masked-text-reveal]]
- [How to Reveal Text in After Effects | New Track Matte | After Effects 2026](https://www.youtube.com/watch?v=I5aqP_cn4J8): [[masked-text-reveal]]
- [How to Add VIDEO INSIDE TEXT in After Effects | Video In Text](https://www.youtube.com/watch?v=DOpIqhq2nHI): [[immagine-dentro-testo-zoom]]
- [How to Add VIDEO INSIDE TEXT in After Effects](https://www.youtube.com/watch?v=WsAjgLyHYC0): [[immagine-dentro-testo-zoom]]
- [How to add VIDEO inside TEXT | After Effects Tutorial](https://www.youtube.com/watch?v=2u5R8yt53v4): [[immagine-dentro-testo-zoom]]
- [Smooth Bouncy Text Animation Tutorial in After Effects | Overshoot Bounce | No Plugins](https://www.youtube.com/watch?v=9xI9Yn6TE4A): [[lettere-cadono-rimbalzano]]
- [Text Bounce Animation Tutorial in After Effects | Text Bounce Effect](https://www.youtube.com/watch?v=A-yrKA46g4U): [[lettere-cadono-rimbalzano]]
- [Text Bounce Effect Tutorial in After Effects | No Expressions](https://www.youtube.com/watch?v=rDwdXeouQVU): [[lettere-cadono-rimbalzano]]
- [3D Text Tutorial in After Effects | No Plugins | 3D Text Animation](https://www.youtube.com/watch?v=YXntLUAXIeE): `testo-estruso-3d`
- [3D Text Animation in After Effects | No Plugins | Extrude Text](https://www.youtube.com/watch?v=eUpSgRDUmYU): `testo-estruso-3d`
- [3D Text Animation Tutorial in After Effects | NO PLUGINS | Reflective 3D Text](https://www.youtube.com/watch?v=yR5bparLMNI): `testo-estruso-3d`
- [Smooth Randomized Text Animation in After Effects](https://www.youtube.com/watch?v=0G3NjWK_mDU): [[random-order-char-reveal]]
- [Smooth Text Fade Animation in After Effects](https://www.youtube.com/watch?v=LfsQU7O6NYE): [[random-order-char-reveal]]
- [POP UP BOUNCE Animation in After Effects | TEXT ANIMATION](https://www.youtube.com/watch?v=p-ycZBTEoMU): [[pop-overshoot-carattere]]
- [BOUNCE TEXT Animation in After Effects | NO EXPRESSIONS](https://www.youtube.com/watch?v=gPL0YoR6F4s): [[pop-overshoot-carattere]]
- [POP UP Text Tutorial in After Effects | Text Bounce Effect](https://www.youtube.com/watch?v=pB87DPnq_qU): [[shape-pop]]
- [Flicker Text Animation Tutorial in After Effects | Flickering Text Effect](https://www.youtube.com/watch?v=leryJQre62o): [[random-flicker-reveal]]
- [How to Add WIGGLE TEXT in After Effects](https://www.youtube.com/watch?v=tAXDS01FhRw): [[turbulent-forme-liquide]]
- [Turbulent Displace Text Effect in After Effects | NO PLUGINS | Text Effects for TIKTOK](https://www.youtube.com/watch?v=IDWLfMn1Msw): [[turbulent-forme-liquide]]
- [3D Cinematic Title Animation Tutorial in After Effects | Element 3D Text Animation](https://www.youtube.com/watch?v=g4mCN6kewHM): `element-3d-testo`
- [Element 3D Text Tutorial in After Effects | 3D Text Animation in Element 3D](https://www.youtube.com/watch?v=vYR9ESkNiWM): `element-3d-testo`
- [Stretching Text Effect in After Effects | Text Bounce Effect](https://www.youtube.com/watch?v=F-1PmHuIwrs): `preset-e-uscita-invertita`, [[stretch-pop-larghezza]]
- [Animated Title Tutorial in After Effects | Text Animation](https://www.youtube.com/watch?v=v8NIICaq51I): `preset-e-uscita-invertita`, [[titolo-due-righe-linea-centrale]]
- [How to Make SMOOTH TEXT ANIMATION in After Effects](https://www.youtube.com/watch?v=5e9ubDgmWTs): `word-based-text-reveal`
- [How to Make Text Flicker in After Effects](https://www.youtube.com/watch?v=Ud9Z5a4ReZ8): [[lampeggio-opacita-hold]]
- [How to ADD SHAKE TO TEXT in After Effects](https://www.youtube.com/watch?v=KlwOili8Txo): [[wiggly-letters]]
- [Float Shake Text in After Effects | Float Effect | Shake Effect | No Plugins](https://www.youtube.com/watch?v=ZgmTOcjSs6w): [[wiggle-posizione-tremolio]]
- [Dynamic Text Animation Tutorial in After Effects | Motion Graphics Tutorial](https://www.youtube.com/watch?v=hs5ikCOqCG0): [[lettere-quattro-direzioni-scie]]
- [Make Text Bounce Infinitely With This Trick in After Effects](https://www.youtube.com/watch?v=NDJgK1bJq04): [[onda-lettere-loop]]
- [Countdown Timer Tutorial in After Effects](https://www.youtube.com/watch?v=99FUeOo4fiQ): [[number-counter-expression]]
- [Text Along Path Tutorial in After Effects | Text On Path](https://www.youtube.com/watch?v=_CEpgznn-XU): [[testo-lungo-percorso]]
- [Handwriting Text Effect Animation Tutorial in After Effects | Write On Effect](https://www.youtube.com/watch?v=Z-adNJoI-Xw): [[trim-path-draw]]
- [Light Stroke Text Tutorial in After Effects | Text Reveal | Text Animation](https://www.youtube.com/watch?v=hfCAdQQJrqw): `contorno-luminoso-bagliori`
- [Easy Neon Glow Tutorial in After Effects | No Plugins](https://www.youtube.com/watch?v=gsihkt5sO2w): [[text-glow]]
- [AUTO RESIZING TEXT BOX in After Effects](https://www.youtube.com/watch?v=h6VgmO0rAcY): [[testo-casella-adattiva]]
- [Mirror Text Animation in After Effects | Text Reflection Effect | Cinematic Title](https://www.youtube.com/watch?v=SLUvxnrmAKE): [[testo-riflesso-specchio]]
- [Expanding Text Animation Tutorial in After Effects | Expanding Text Effect](https://www.youtube.com/watch?v=IkdDOeFau5s): [[text-tracking-expansion]]
- [Slice Text Animation in After Effects | No Plugins](https://www.youtube.com/watch?v=je1dGqiiNQg): [[testo-diviso-meta-maschera]]
- [Split Typography Animation Tutorial in After Effects | Creative Typography | Split-Stack Text](https://www.youtube.com/watch?v=3LYKtywGQz0): [[parole-impilate-che-si-aprono]], `sfondo-rumore-blocchi-bordi`
- [Line Text Reveal Animation Tutorial in After Effects | Mask Text Reveal](https://www.youtube.com/watch?v=7cMQWBSf3ME): [[linea-tergicristallo-scambia-parole]]
- [Callout Title Tutorial in After Effects | Animated Call Out Title | Motion Track](https://www.youtube.com/watch?v=8x2bGXbKvgk): [[callout-punto-linea-etichette]]
- [Scrolling Text Animation in After Effects | Rolling Text Animation](https://www.youtube.com/watch?v=q1BY5bEOnnE): [[odometer-number-roll]]
- [Rolling Text Animation Tutorial in After Effects | Scrolling Text | No Plugins](https://www.youtube.com/watch?v=g0bK8ug-7PM): [[lettere-a-rullo-alternate]]
- [Stretch Text Tutorial in After Effects | No Plugins | Stretch Effect](https://www.youtube.com/watch?v=_ljbkDL23iU): [[stretch-wipe-in-out]], `rifinitura-onda-rgb`
- [Dripping Liquid Text Tutorial in After Effects  | Drip Effect](https://www.youtube.com/watch?v=MP5bqOgMr6E): `colatura-liquida-testo`
- [Cinematic Trailer Title Animation Tutorial in After Effects | No Plugins](https://www.youtube.com/watch?v=P_8z8_wO2y8): [[titolo-trailer-cinematografico]]
- [Camera Fly Through 3D Text Tutorial in After Effects](https://www.youtube.com/watch?v=kzAfU_0dylo): `testo-tracciato-camera-3d`
- [Add Text Behind Moving Object in After Effects | Rotobrush Tutorial](https://www.youtube.com/watch?v=_c_xSyOevCI): [[rotoscope-text-behind-subject]]
- [Outline Text Effect Tutorial in After Effects | Text Outline Effect](https://www.youtube.com/watch?v=j4Q_BQbnMVw): `testo-dietro-soggetto-contorno`

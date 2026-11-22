import fs from 'node:fs';
const base='C:/Users/William Casotto/AI Video Editor/motion-knowledge/library/techniques/';
const P=(n)=>({param:n});
const cv={width:1080,height:1920,fps:30,aspectRatio:'9:16'};
const dur={param:'durationInFrames'};
const durP=(d)=>({type:'integer',default:d,min:4,max:600,label:'Durata (fotogrammi)'});
const bg={type:'color',default:'#0b0909',label:'Sfondo'};
const font={type:'string',default:'Arial Black',label:'Font'};
const fs_=(d)=>({type:'number',default:d,min:12,max:600,step:1,unit:'px',label:'Dimensione (px)'});
const frame={id:'frame',type:'frame',style:{background:P('background')}};
const num=(d,min,max,step,label,unit)=>({type:'number',default:d,min,max,step,...(unit?{unit}:{}),label});
const eas=(d,sug,label)=>({type:'easing',default:d,suggested:sug,label});
const kd=(t,v,e)=>e?{t,value:v,easing:e}:{t,value:v};
function write(slug,spec,tests){
  const dir=base+slug+'/';fs.mkdirSync(dir+'tests',{recursive:true});
  fs.writeFileSync(dir+'motion-spec.json',JSON.stringify({$schema:'../../../schema/motionspec.schema.json',schemaVersion:'1.0',...spec},null,1)+'\n');
  for(const [n,v] of Object.entries(tests)) fs.writeFileSync(dir+'tests/'+n+'.params.json',JSON.stringify(v)+'\n');
}
// 117
write('text-bounce-expression',{id:'motion-117',slug:'text-bounce-expression',name:'Testo con rimbalzo da espressione',category:'testo',version:'1.0.0',
description:"Le parole entrano con un movimento di posizione rigido e rimbalzano dopo l'arrivo; ogni parola è sfasata di 1-2 fotogrammi dalla precedente, così il rimbalzo si propaga lungo la frase. Una breve sfocatura iniziale simula il motion blur dei primi fotogrammi. Approssima l'espressione di rimbalzo applicata a Position in After Effects.",
canvas:cv,duration:dur,parameters:{
 text:{type:'string',default:'smooth bounce',label:"Testo (le parole rimbalzano una dopo l'altra)"},
 durationInFrames:durP(32),
 direzione:{type:'enum',options:['up','down','left','right'],default:'up',label:'Direzione di partenza'},
 distanza:num(260,0,1200,10,'Distanza di partenza (px)','px'),
 staggerFrames:{type:'integer',default:2,min:0,max:8,label:'Sfasamento tra le parole (fotogrammi)'},
 sfocatura:num(14,0,60,1,'Sfocatura iniziale (px, motion blur)','px'),
 easing:eas('spring(0.5)',['spring(0.5)','spring(0.4)','spring(0.6)','back.out(1.5)','back.out(1.7)'],"Rimbalzo (approssima l'espressione)"),
 color:{type:'color',default:'#f4efe6',label:'Colore del testo'},fontFamily:font,fontSize:fs_(110),background:bg},
elements:[frame,{id:'titolo',type:'text-split',parent:'frame',split:'words',text:P('text'),style:{fontFamily:P('fontFamily'),fontSize:{param:'fontSize',unit:'px'},color:P('color'),textAlign:'center'}}],
tracks:[
 {element:'titolo',property:'translate',unit:'px',stagger:P('staggerFrames'),keyframes:[{t:0,value:{param:'distanza',direction:'direzione'}},{t:1,value:[0,0],easing:P('easing')}]},
 {element:'titolo',property:'opacity',stagger:P('staggerFrames'),keyframes:[{t:0,value:0},{t:0.12,value:1,easing:'power2.out'},{t:1,value:1}]},
 {element:'titolo',property:'blur',stagger:P('staggerFrames'),keyframes:[{t:0,value:P('sfocatura')},{t:0.25,value:0,easing:'power2.out'},{t:1,value:0}]}],
states:{initial:'Parole fuori posto di `distanza` verso `direzione`, invisibili e sfocate.',final:"Parole in posizione, nitide, dopo l'oscillazione smorzata."},
constraints:["L'espressione di rimbalzo (nei commenti del video, non nel parlato) non è nota: la resa usa spring(0.4-0.6) o back.out(1.4-1.7). Approssimazione dichiarata, non l'oscillazione esatta.","Valori di Bart: keyframe a 3-4 fotogrammi di distanza, sfasamento di 2 fotogrammi tra i livelli, movimento di 4 fotogrammi. Distanza, sfocatura, font e testo sono stimati.","Il keyframe con easing e il «ripristino del rimbalzo» nel graph editor sono assorbiti dall'easing finale: non c'è un picco separato.","Lo sfasamento è per parola (split words); per lo sfasamento per lettera usare bounce-posizione."],
requires:['easing-curves'],
validation:{checks:[{frame:0,element:'titolo',property:'translate',equals:[0,260],when:{direzione:'up',distanza:260}},{frame:'end',element:'titolo',property:'translate',equals:[0,0]},{frame:'end',element:'titolo',property:'opacity',equals:1}]}},
{'dal-basso-back':{direzione:'down',easing:'back.out(1.7)',staggerFrames:1},'senza-blur-lento':{sfocatura:0,staggerFrames:3,durationInFrames:40,text:'one two three'}});
// 118
write('pointer-cursor-shape',{id:'motion-118',slug:'pointer-cursor-shape',name:'Forma del cursore a freccia',category:'ui',version:'1.0.0',
description:"Puntatore a freccia: un triangolo con tre punti e angoli arrotondati, riempimento bianco, contorno scuro sottile e ombra morbida (poca distanza, molta sfumatura), scala di circa 75%. Il puntatore compare con un piccolo pop. In After Effects: Star tool, Convert to Bezier Path, Round Corners 5, Drop Shadow.",
canvas:cv,duration:dur,parameters:{
 durationInFrames:durP(24),
 scala:num(0.75,0.2,2,0.05,'Scala finale (Bart: circa 75%)'),
 coloreCursore:{type:'color',default:'#ffffff',label:'Colore del riempimento'},
 coloreBordo:{type:'color',default:'#1a1a1a',label:'Colore del contorno (quasi nero)'},
 spessoreBordo:num(2.5,0,8,0.5,'Spessore del contorno (unità del disegno)'),
 ombraDistanza:num(5,0,40,1,"Distanza dell'ombra (px)",'px'),
 ombraSfocatura:num(12,0,60,1,"Morbidezza dell'ombra (px)",'px'),
 dimensione:num(480,100,1000,10,'Dimensione del disegno prima della scala (px)','px'),
 easing:eas('back.out(1.4)',['back.out(1.4)','expo.out','power4.out'],'Easing del pop'),
 background:{type:'color',default:'#3b4a6b',label:'Sfondo'}},
elements:[frame,
 {id:'puntatore',type:'svg',parent:'frame',attrs:{viewBox:'0 0 40 44'},style:{width:{param:'dimensione',unit:'px'},height:{param:'dimensione',scale:1.1,unit:'px'},filter:{template:'drop-shadow(0px {ombraDistanza|px} {ombraSfocatura|px} rgba(0,0,0,0.45))'}}},
 {id:'sagoma',type:'path',parent:'puntatore',attrs:{d:'M 6 3 L 7 37 L 27 27 Z',fill:P('coloreCursore'),stroke:P('coloreBordo'),strokeWidth:P('spessoreBordo'),strokeLinejoin:'round'}}],
tracks:[{element:'puntatore',property:'scale',keyframes:[kd(0,0),kd(1,P('scala'),P('easing'))]},
 {element:'puntatore',property:'opacity',keyframes:[kd(0,0),kd(0.2,1,'power2.out'),kd(1,1)]}],
states:{initial:'Puntatore invisibile (scala 0).',final:'Puntatore bianco con contorno scuro e ombra morbida, scala `scala`.'},
constraints:["Triangolo a tre punti, già ruotato come il puntatore finale (il Rotation 180 del Star tool è incorporato nel disegno).","Round Corners 5 di After Effects è reso con strokeLinejoin round sul contorno: gli angoli del riempimento restano appuntiti sotto lo spessore del contorno. Approssimazione dichiarata.","Scala 75% dal video; spessore del contorno, distanza e morbidezza dell'ombra, colori e dimensione sono stimati.","Per il movimento del cursore usare pointer-cursor-move."],
requires:['easing-curves'],
validation:{checks:[{frame:0,element:'puntatore',property:'scale',equals:0},{frame:'end',element:'puntatore',property:'scale',equals:0.75,when:{scala:0.75}},{frame:'end',element:'puntatore',property:'opacity',equals:1}]}},
{'ombra-profonda':{ombraDistanza:14,ombraSfocatura:28,background:'#e8e4da',coloreBordo:'#000000'},'grande-piatto':{scala:1.1,ombraDistanza:0,ombraSfocatura:0,easing:'expo.out'}});
// 119
write('click-response-expansion',{id:'motion-119',slug:'click-response-expansion',name:'Risposta del layout al click',category:'ui',version:'1.0.0',
description:"Dopo un click il pannello si allarga e la mappa interna sale con un rimbalzo, partendo un fotogramma dopo la pressione, così l'evento sembra fisico: il pannello scende a 95% al click e torna a 100%, poi larghezza e altezza crescono con spring e la mappa rimbalza verso l'alto. Approssima le espressioni di rimbalzo su Size e Position di After Effects.",
canvas:cv,duration:dur,parameters:{
 durationInFrames:durP(36),
 click:num(0.14,0,0.6,0.01,'Istante del click (frazione della durata)'),
 partenza:num(0.17,0,0.7,0.01,"Inizio dell'espansione (frazione; click + 1 fotogramma = 0,17 a 36)"),
 scalaPressione:num(0.95,0.5,1,0.01,'Scala alla pressione (Bart: 95%)'),
 larghezzaIniziale:num(520,100,1000,10,'Larghezza iniziale (px)','px'),altezzaIniziale:num(300,100,1000,10,'Altezza iniziale (px)','px'),
 larghezzaFinale:num(900,100,1080,10,'Larghezza finale (px)','px'),altezzaFinale:num(780,100,1800,10,'Altezza finale (px)','px'),
 raggio:num(48,0,300,1,'Raggio degli angoli (px)','px'),
 distanzaMappa:num(240,0,800,10,'Salita della mappa (px)','px'),
 easing:eas('spring(0.5)',['spring(0.5)','spring(0.4)','spring(0.6)','back.out(1.5)'],"Rimbalzo (approssima l'espressione)"),
 coloreFrame:{type:'color',default:'#f4efe6',label:'Colore del pannello'},
 testo:{type:'string',default:'MAPPA',label:'Testo sulla mappa'},fontFamily:font,fontSize:fs_(110),background:bg},
elements:[frame,
 {id:'pannello',type:'shape',parent:'frame',style:{overflow:'hidden',width:{param:'larghezzaIniziale',unit:'px'},height:{param:'altezzaIniziale',unit:'px'},borderRadius:{param:'raggio',unit:'px'},background:P('coloreFrame'),display:'flex',alignItems:'flex-end',justifyContent:'center'}},
 {id:'mappa',type:'shape',parent:'pannello',style:{width:'100%',height:'78%',background:'linear-gradient(160deg, #2f7d6d 0%, #1f4f8b 55%, #6c3b8f 100%)',display:'flex',alignItems:'center',justifyContent:'center'}},
 {id:'etichetta',type:'text',parent:'mappa',text:P('testo'),style:{fontFamily:P('fontFamily'),fontSize:{param:'fontSize',unit:'px'},color:'#ffffff'}}],
tracks:[
 {element:'pannello',property:'scale',keyframes:[kd(0,1),kd(P('click'),1),kd(P('partenza'),P('scalaPressione'),'power2.out'),kd(1,1,P('easing'))]},
 {element:'pannello',property:'width',keyframes:[kd(0,P('larghezzaIniziale')),kd(P('partenza'),P('larghezzaIniziale')),kd(1,P('larghezzaFinale'),P('easing'))]},
 {element:'pannello',property:'height',keyframes:[kd(0,P('altezzaIniziale')),kd(P('partenza'),P('altezzaIniziale')),kd(1,P('altezzaFinale'),P('easing'))]},
 {element:'mappa',property:'translate',unit:'px',keyframes:[kd(0,[0,P('distanzaMappa')]),kd(P('partenza'),[0,P('distanzaMappa')]),kd(1,[0,0],P('easing'))]}],
states:{initial:'Pannello piccolo a 100%, mappa spostata in basso (fuori dal riquadro).',final:'Pannello largo e alto, mappa in posizione, scala 100%.'},
constraints:["Pressione a 95% dal video; il ritorno a 100% usa lo stesso easing a rimbalzo, quindi la scala oscilla un poco dopo il rilascio.","Sfasamento di 1 fotogramma tra click e movimento (dal video): `partenza` = `click` + 1/(durata - 1). Se si cambia la durata, riadeguare i due valori.","L'espressione di rimbalzo (nei commenti del video) è approssimata con spring(0.4-0.6) o back.out(1.4-1.7): approssimazione dichiarata.","Dimensioni, colori e testo sono dimostrativi (stimati). Il cursore del click non è incluso: abbinare pointer-cursor-move."],
requires:['easing-curves'],
validation:{checks:[{frame:0,element:'pannello',property:'width',equals:520,when:{larghezzaIniziale:520}},{frame:0,element:'pannello',property:'scale',equals:1},{frame:'end',element:'pannello',property:'width',equals:900,when:{larghezzaFinale:900}},{frame:'end',element:'pannello',property:'height',equals:780,when:{altezzaFinale:780}},{frame:'end',element:'mappa',property:'translate',equals:[0,0]},{frame:'end',element:'pannello',property:'scale',equals:1}]}},
{'rimbalzo-forte':{easing:'spring(0.4)',distanzaMappa:400},'back-largo':{easing:'back.out(1.7)',larghezzaFinale:1000,altezzaFinale:1100,testo:'GO'}});
// 120
const cards=[['A',0.05,0.5,'#d97757'],['B',0.2,0.65,'#1f6f8b'],['C',0.35,0.8,'#6c3b8f']];
const pm={durationInFrames:durP(40)};
cards.forEach(([k,a,b])=>{pm['inizio'+k]=num(a,0,0.9,0.01,'Inizio della maschera '+k+' (frazione)');pm['fine'+k]=num(b,0.05,1,0.01,'Fine della maschera '+k+' (frazione)');});
pm.easing=eas('power2.inOut',['power2.inOut','power3.inOut','expo.out'],'Easing (picco al centro, come il mid graph)');
pm.larghezza=num(300,100,340,10,'Larghezza di ogni poster (px)','px');pm.altezza=num(700,200,1400,10,'Altezza di ogni poster (px)','px');pm.spazio=num(30,0,100,1,'Spazio tra i poster (px)','px');
pm.fontFamily=font;pm.fontSize=fs_(220);pm.background=bg;
write('mask-path-animation',{id:'motion-120',slug:'mask-path-animation',name:'Maschera animata sul path',category:'forma',version:'1.0.0',
description:"Tre poster rettangolari affiancati vengono rivelati da una maschera rettangolare i cui bordi si spostano, ciascuna in tempi diversi: l'altezza visibile cresce dal basso verso l'alto con curva a picco al centro (mid graph), così i poster compaiono uno dopo l'altro. Equivale a keyframare il Mask Path di un rettangolo spostandone i punti.",
canvas:cv,duration:dur,parameters:pm,
elements:[frame,{id:'riga',type:'group',parent:'frame',style:{flexDirection:'row',gap:{param:'spazio',unit:'px'},alignItems:'center'}},
 ...cards.flatMap(([k,,,c])=>[{id:'poster'+k,type:'shape',parent:'riga',style:{width:{param:'larghezza',unit:'px'},height:{param:'altezza',unit:'px'},background:'linear-gradient(180deg, '+c+' 0%, #14141c 100%)',display:'flex',alignItems:'center',justifyContent:'center'}},
  {id:'lettera'+k,type:'text',parent:'poster'+k,text:k,style:{fontFamily:P('fontFamily'),fontSize:{param:'fontSize',unit:'px'},color:'#f4efe6'}}])],
tracks:cards.map(([k])=>({element:'poster'+k,property:'clip',keyframes:[kd(0,[100,0,0,0]),kd(P('inizio'+k),[100,0,0,0]),kd(P('fine'+k),[0,0,0,0],P('easing')),kd(1,[0,0,0,0])]})),
states:{initial:'Maschere chiuse: nessun poster visibile.',final:'Maschere aperte: i tre poster sono interi.'},
constraints:["Le maschere sono rettangolari (clip inset: alto, destra, basso, sinistra in %): è un Mask Path con quattro punti che si muovono insieme. Una maschera a forma libera, o con punti che si spostano indipendentemente, non è esprimibile.","Toggle Hold Keyframe (salti netti) e Time Reverse Keyframes (nascondere il soggetto) non sono modellati: per nascondere, scambiare i valori dei keyframe.","Scala del poster al 33% dal video (qui i poster sono già in dimensione di composizione); tempi sfasati delle tre maschere, colori e lettere sono stimati."],
requires:['easing-curves','masking'],
validation:{checks:[{frame:0,element:'posterA',property:'clip',equals:[100,0,0,0]},{frame:0,element:'posterC',property:'clip',equals:[100,0,0,0]},{frame:'end',element:'posterA',property:'clip',equals:[0,0,0,0]},{frame:'end',element:'posterC',property:'clip',equals:[0,0,0,0]}]}},
{'sfasati-stretti':{inizioA:0.05,fineA:0.4,inizioB:0.1,fineB:0.45,inizioC:0.15,fineC:0.5,easing:'expo.out'},'alti':{altezza:1000,larghezza:320,spazio:10}});
// 121
const p1='M 0 0 L 1080 0 L 1080 900 L 1020 962 L 960 912 L 905 978 L 840 908 L 770 972 L 715 914 L 650 984 L 585 910 L 520 968 L 455 906 L 390 976 L 330 916 L 262 970 L 200 908 L 140 974 L 78 912 L 30 966 L 0 920 Z';
const p2='M 0 0 L 1080 0 L 1080 925 L 1030 970 L 975 905 L 915 968 L 850 914 L 790 980 L 725 908 L 660 972 L 600 912 L 535 982 L 470 910 L 410 970 L 345 904 L 285 976 L 215 912 L 160 968 L 95 906 L 40 972 L 0 930 Z';
write('roughen-edge-mask',{id:'motion-121',slug:'roughen-edge-mask',name:'Bordo strappato con Roughen Edges',category:'effetto',version:'1.0.0',
description:"Due fogli di carta con bordo a punte, sfilacciato da un filtro di displacement (Roughen Edges: Border e Complexity), come carta strappata. Il secondo foglio è ruotato di 180° e ha un profilo diverso; i due fogli, inizialmente sovrapposti sul titolo, si allontanano con curva a picco e lo rivelano.",
canvas:cv,duration:dur,parameters:{
 text:{type:'string',default:'STRAPPO',label:'Testo rivelato'},durationInFrames:durP(36),
 distanza:num(1100,200,2000,10,'Spostamento dei fogli (px)','px'),
 attesa:num(0.15,0,0.6,0.01,"Attesa prima dell'apertura (frazione)"),
 intensita:num(24,0,80,1,'Border: ampiezza dello sfilacciamento (px; Bart 45-70 in After Effects)','px'),
 complessita:num(10,1,30,0.5,'Complexity (Bart: 10)'),
 easing:eas('power3.inOut',['power3.inOut','power4.out','expo.inOut'],'Easing (picco al centro)'),
 coloreCarta:{type:'color',default:'#b9ae96',label:'Colore della carta (già scurita: Exposure -4,5)'},
 color:{type:'color',default:'#f4efe6',label:'Colore del testo'},fontFamily:font,fontSize:fs_(190),background:{type:'color',default:'#101014',label:'Sfondo'}},
elements:[frame,{id:'fx',type:'filter',parent:'frame',attrs:{tipo:'displace'}},
 {id:'titolo',type:'text',parent:'frame',text:P('text'),style:{fontFamily:P('fontFamily'),fontSize:{param:'fontSize',unit:'px'},color:P('color')}},
 {id:'carta1',type:'svg',parent:'frame',attrs:{viewBox:'0 0 1080 1000'},style:{position:'absolute',left:'0px',top:'0px',width:'1080px',height:'1000px',filter:'url(#fx)'}},
 {id:'sagoma1',type:'path',parent:'carta1',attrs:{d:p1,fill:P('coloreCarta'),stroke:'none'}},
 {id:'carta2',type:'svg',parent:'frame',attrs:{viewBox:'0 0 1080 1000'},style:{position:'absolute',left:'0px',top:'920px',width:'1080px',height:'1000px',filter:'url(#fx)'}},
 {id:'sagoma2',type:'path',parent:'carta2',attrs:{d:p2,fill:P('coloreCarta'),stroke:'none'}}],
tracks:[
 {element:'fx',property:'displaceScale',keyframes:[kd(0,P('intensita')),kd(1,P('intensita'))]},
 {element:'fx',property:'baseFrequency',keyframes:[kd(0,{param:'complessita',scale:0.004}),kd(1,{param:'complessita',scale:0.004})]},
 {element:'carta2',property:'rotate',keyframes:[kd(0,180),kd(1,180)]},
 {element:'carta1',property:'translate',unit:'px',keyframes:[kd(0,[0,0]),kd(P('attesa'),[0,0]),kd(1,[0,{param:'distanza',scale:-1}],P('easing'))]},
 {element:'carta2',property:'translate',unit:'px',keyframes:[kd(0,[0,0]),kd(P('attesa'),[0,0]),kd(1,[0,P('distanza')],P('easing'))]}],
states:{initial:'I due fogli coprono il quadro e nascondono il titolo.',final:'I fogli sono usciti sopra e sotto; il titolo è visibile.'},
constraints:["La maschera a punte disegnata con la penna non è una vera maschera: è un tracciato SVG poligonale (punte fisse nei dati) riempito di colore. Il Mask Path animato non è modellato: il reveal sposta i fogli interi.","Roughen Edges (Border 45-70, Complexity 10) è reso con il filtro di displacement di rough-edges-mano: Border → ampiezza in px (stima 24), Complexity → frequenza del rumore (complessità × 0,004). Non è l'algoritmo esatto di After Effects.","Exposure -4,5 non è modellato come effetto: la carta è già scurita nel colore di default.","Il collegamento della posizione dei due fogli con pick whip è reso con due spostamenti speculari. Colori, profili e testo sono stimati."],
requires:['easing-curves'],
validation:{checks:[{frame:0,element:'carta1',property:'translate',equals:[0,0]},{frame:'end',element:'carta1',property:'translate',equals:[0,-1100],when:{distanza:1100}},{frame:'end',element:'carta2',property:'translate',equals:[0,1100],when:{distanza:1100}},{frame:0,element:'fx',property:'baseFrequency',equals:0.04,when:{complessita:10}},{frame:0,element:'carta2',property:'rotate',equals:180}]}},
{'bordo-forte':{intensita:60,complessita:14},'carta-chiara':{coloreCarta:'#e6dfcd',background:'#2a1f1a',easing:'power4.out'}});
// 122
write('roundness-morph',{id:'motion-122',slug:'roundness-morph',name:'Morph con Roundness',category:'forma',version:'1.0.0',
description:"Una forma parte come cerchio (Roundness al massimo) e si trasforma in pillola e poi in rettangolo con angoli ridotti: larghezza, altezza e raggio degli angoli sono keyframati con tempi sfasati e curva a picco al centro. Il testo del logo compare quando la forma ha raggiunto le dimensioni.",
canvas:cv,duration:dur,parameters:{
 text:{type:'string',default:'LOGO',label:'Testo'},durationInFrames:durP(36),
 diametro:num(200,40,600,10,'Diametro del cerchio iniziale (px)','px'),
 larghezza:num(820,100,1080,10,'Larghezza finale (px)','px'),altezza:num(260,60,1200,10,'Altezza finale (px)','px'),
 raggioFinale:num(130,0,600,1,'Raggio finale degli angoli (px; 0 = angoli netti)','px'),
 ritardoAltezza:num(0.15,0,0.6,0.01,"Ritardo dell'altezza (frazione)"),
 easing:eas('power3.inOut',['power3.inOut','expo.inOut','power2.inOut'],'Easing (curva a picco al centro)'),
 color:{type:'color',default:'#d97757',label:'Colore della forma'},coloreTesto:{type:'color',default:'#f4efe6',label:'Colore del testo'},fontFamily:font,fontSize:fs_(120),background:bg},
elements:[frame,{id:'forma',type:'shape',parent:'frame',style:{width:{param:'diametro',unit:'px'},height:{param:'diametro',unit:'px'},borderRadius:{param:'diametro',scale:0.5,unit:'px'},background:P('color'),display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden'}},
 {id:'testo',type:'text',parent:'forma',text:P('text'),style:{fontFamily:P('fontFamily'),fontSize:{param:'fontSize',unit:'px'},color:P('coloreTesto'),whiteSpace:'nowrap'}}],
tracks:[
 {element:'forma',property:'width',keyframes:[kd(0,P('diametro')),kd(1,P('larghezza'),P('easing'))]},
 {element:'forma',property:'height',keyframes:[kd(0,P('diametro')),kd(P('ritardoAltezza'),P('diametro')),kd(1,P('altezza'),P('easing'))]},
 {element:'forma',property:'radius',keyframes:[kd(0,{param:'diametro',scale:0.5}),kd(1,P('raggioFinale'),P('easing'))]},
 {element:'testo',property:'opacity',keyframes:[kd(0,0),kd(0.55,0),kd(0.9,1,'power2.out'),kd(1,1)]}],
states:{initial:'Cerchio di diametro `diametro` (Roundness massima), senza testo.',final:'Forma larghezza × altezza con raggio finale e testo visibile.'},
constraints:["Cerchio = raggio pari a metà del diametro; con `raggioFinale` 0 l'arrivo ha angoli netti, con raggio pari a metà dell'altezza è una pillola.","Il raggio è espresso in px, non in % come Roundness: gli angoli non si deformano durante la crescita.","Lo spostamento di un fotogramma di Position (spinta) non è modellato: la forma cresce dal centro. Valori (diametro, dimensioni, raggio, ritardo) stimati: il video non cita numeri."],
requires:['easing-curves'],
validation:{checks:[{frame:0,element:'forma',property:'width',equals:200,when:{diametro:200}},{frame:0,element:'forma',property:'radius',equals:100,when:{diametro:200}},{frame:'end',element:'forma',property:'width',equals:820,when:{larghezza:820}},{frame:'end',element:'forma',property:'height',equals:260,when:{altezza:260}},{frame:'end',element:'forma',property:'radius',equals:130,when:{raggioFinale:130}}]}},
{pillola:{raggioFinale:130,altezza:260},'angoli-netti':{raggioFinale:0,altezza:360,larghezza:760,color:'#1f6f8b'}});

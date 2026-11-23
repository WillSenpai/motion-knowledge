from common import *

# ---------------- 3. acqua-tramonto-riflesso ----------------
els = [
 {"id": "frame", "type": "frame", "style": {"background": P("coloreCieloAlto")}},
 {"id": "fxAcqua", "type": "filter", "parent": "frame", "attrs": {"tipo": "displace"}},
 {"id": "fxRiflesso", "type": "filter", "parent": "frame", "attrs": {"tipo": "displace"}},
 {"id": "cielo", "type": "shape", "parent": "frame", "style": {
   "position": "absolute", "left": "0px", "top": "0px", "width": "1080px", "height": "1060px",
   "backgroundImage": {"template": "linear-gradient(180deg, {coloreCieloAlto} 0%, {coloreCieloBasso} 100%)"}}},
 {"id": "sole", "type": "shape", "parent": "frame", "style": {
   "position": "absolute", "left": "380px", "top": "870px", "width": "320px", "height": "320px", "borderRadius": "50%",
   "background": P("coloreSole"), "boxShadow": {"template": "0px 0px {raggioGlow|px} {coloreGlow}"}}},
 {"id": "acqua", "type": "shape", "parent": "frame", "style": {
   "position": "absolute", "left": "-100px", "top": "1020px", "width": "1280px", "height": "980px",
   "backgroundImage": {"template": "linear-gradient(180deg, {coloreAcquaAlto} 0%, {coloreAcquaBasso} 100%)"},
   "filter": {"template": "blur({sfocaturaAcqua|px}) url(#fxAcqua)"}}},
 {"id": "riflesso", "type": "shape", "parent": "frame", "style": {
   "position": "absolute", "left": "140px", "top": "1030px", "width": "800px", "height": "760px", "borderRadius": "50%",
   "backgroundImage": {"template": "linear-gradient(180deg, {coloreSole} 0%, {coloreGlow} 45%, transparent 100%)"},
   "mixBlendMode": "screen",
   "filter": {"template": "blur({sfocaturaRiflesso|px}) url(#fxRiflesso)"}}},
]
tracks = [
 {"element": "fxAcqua", "property": "displaceScale", "keyframes": [{"t": 0, "value": P("ampiezzaAcqua")}, {"t": 1, "value": P("ampiezzaAcqua")}]},
 {"element": "fxAcqua", "property": "baseFrequency", "keyframes": [{"t": 0, "value": P("frequenzaAcqua")}, {"t": 1, "value": P("frequenzaAcqua", scale=1.4), "easing": "power1.inOut"}]},
 {"element": "fxAcqua", "property": "seed", "keyframes": [{"t": 0, "value": P("seme")}, {"t": 1, "value": P("seme")}]},
 {"element": "fxRiflesso", "property": "displaceScale", "keyframes": [{"t": 0, "value": P("ampiezzaRiflesso")}, {"t": 1, "value": P("ampiezzaRiflesso")}]},
 {"element": "fxRiflesso", "property": "baseFrequency", "keyframes": [{"t": 0, "value": P("frequenzaRiflesso")}, {"t": 1, "value": P("frequenzaRiflesso", scale=1.4), "easing": "power1.inOut"}]},
 {"element": "fxRiflesso", "property": "seed", "keyframes": [{"t": 0, "value": P("seme", scale=3)}, {"t": 1, "value": P("seme", scale=3)}]},
 {"element": "riflesso", "property": "opacity", "keyframes": [{"t": 0, "value": P("opacitaRiflessoIniziale")}, {"t": 1, "value": P("opacitaRiflessoFinale"), "easing": "power2.inOut"}]},
]
spec = {"id": "motion-161", "slug": "acqua-tramonto-riflesso", "name": "Acqua al tramonto con riflesso", "category": "grafico", "version": "1.0.0",
 "description": "Acqua al tramonto: un rettangolo con gradiente da arancione scuro a un nero tinto di blu, deformato da un filtro Turbulent Displace che evolve lentamente, con il riflesso del sole (colonna luminosa larga, deformata, sfocata di 40 px, con opacità da 30% a 50%) sovrapposto in fusione screen e un sole con alone. Il tritone di After Effects che sposta le ombre sul blu è reso con il colore finale del gradiente.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "durationInFrames": par_dur(90, 6, 900),
  "coloreCieloAlto": par_col("#150f2b", "Cielo: colore in alto"),
  "coloreCieloBasso": par_col("#e8742a", "Cielo: colore all'orizzonte"),
  "coloreSole": par_col("#ffd08a", "Colore del sole"),
  "coloreGlow": par_col("#ff9a3c", "Colore del bagliore (sole e riflesso)"),
  "raggioGlow": par_num(160, "Raggio del bagliore del sole (px)", 0, 600, 1, "px"),
  "coloreAcquaAlto": par_col("#b84a0f", "Acqua: arancione scuro in alto"),
  "coloreAcquaBasso": par_col("#050b1c", "Acqua: nero con ombre blu (tritone) in basso"),
  "ampiezzaAcqua": par_num(36, "Amount della deformazione dell'acqua (px)", 0, 200, 1, "px"),
  "frequenzaAcqua": par_num(0.02, "Frequenza della turbolenza dell'acqua (Size ridotto: più alta = onde più piccole)", 0.003, 0.08, 0.001),
  "sfocaturaAcqua": par_num(7, "Gaussian Blur dell'acqua (px, Bart 5-10)", 0, 40, 1, "px"),
  "ampiezzaRiflesso": par_num(90, "Amount della deformazione del riflesso (px)", 0, 300, 1, "px"),
  "frequenzaRiflesso": par_num(0.012, "Frequenza della turbolenza del riflesso", 0.003, 0.08, 0.001),
  "sfocaturaRiflesso": par_num(40, "Gaussian Blur del riflesso (px, Bart 40)", 0, 100, 1, "px"),
  "opacitaRiflessoIniziale": par_num(0.3, "Opacità iniziale del riflesso (Bart 30%)", 0, 1, 0.05),
  "opacitaRiflessoFinale": par_num(0.5, "Opacità finale del riflesso (Bart 50%)", 0, 1, 0.05),
  "seme": par_num(3, "Seme del rumore (cambia la forma delle onde)", 1, 50, 1, integer=True)},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Acqua deformata, riflesso del sole al 30% di opacità.",
            "final": "Riflesso al 50% di opacità, onde leggermente più fitte (frequenza +40%)."},
 "constraints": [
  "Valori di Bart: Gaussian Blur del riflesso 40 e dell'acqua 5-10, opacità del riflesso da 30% a 50%, Fractal Type Dynamic Twist, Width 600, Evolution con time*100. Ampiezze, frequenze, colori, geometria (orizzonte a 1020 px) e durata sono stime.",
  "Il riflesso non è un Fractal Noise Dynamic Twist stirato: è una colonna luminosa larga (800 px) con gradiente verticale, deformata da un filtro displace (feTurbulence + feDisplacementMap) e sfocata, in fusione screen. Il filtro ha una sola frequenza (isotropa): lo stiramento in larghezza (Uniform Scaling off, Scale Height ridotta) è reso con la forma larga e bassa, non con un rumore stirato. Livello 3D e rotazione X per la profondità non modellati.",
  "Evolution con l'espressione time*100 non è un'evoluzione vera: il seme è fisso (cambiarlo a ogni fotogramma farebbe sfarfallare) e il movimento è una lenta variazione della frequenza (+40%). Offset animato in X non modellato.",
  "Il track matte che limita il riflesso al livello acqua e a «fractal» non è replicato (maschere a forma libera non esistono): il riflesso sta sull'acqua perché parte dall'orizzonte e sfuma verso il basso.",
  "Deep Glow (plugin a pagamento) è un box-shadow del sole e il gradiente del riflesso; Tritone è il colore finale del gradiente dell'acqua (nero spostato sul blu).",
  "Il filtro displace deforma anche i bordi dell'acqua: il rettangolo è più largo del quadro (1280 px) per nasconderli, e il bordo alto sfuma sull'orizzonte."],
 "requires": ["easing-curves"],
 "validation": {"checks": [
  {"frame": 0, "element": "riflesso", "property": "opacity", "equals": 0.3, "when": {"opacitaRiflessoIniziale": 0.3}},
  {"frame": "end", "element": "riflesso", "property": "opacity", "equals": 0.5, "when": {"opacitaRiflessoFinale": 0.5}},
  {"frame": 0, "element": "fxAcqua", "property": "baseFrequency", "equals": 0.02, "when": {"frequenzaAcqua": 0.02}},
  {"frame": "end", "element": "fxAcqua", "property": "baseFrequency", "equals": 0.028, "when": {"frequenzaAcqua": 0.02}},
  {"frame": 0, "element": "fxAcqua", "property": "displaceScale", "equals": 36, "when": {"ampiezzaAcqua": 36}}]}}
write("acqua-tramonto-riflesso", spec, {
 "mare-agitato": {"ampiezzaAcqua": 70, "frequenzaAcqua": 0.03, "ampiezzaRiflesso": 140, "sfocaturaAcqua": 10, "durationInFrames": 60},
 "tramonto-viola": {"coloreCieloAlto": "#2a1450", "coloreCieloBasso": "#ff5a7a", "coloreAcquaAlto": "#a3245f", "coloreGlow": "#ff6fa0", "opacitaRiflessoFinale": 0.7}})

# ---------------- 4. luce-segue-linea ----------------
SENSO = lambda a, b: {"param": "verso", "map": {"sinistra-destra": a, "destra-sinistra": b}}
els = [
 {"id": "frame", "type": "frame", "style": {"background": P("background")}},
 {"id": "base", "type": "group", "parent": "frame"},
 {"id": "testoBase", "type": "text", "parent": "base", "text": P("text"), "style": {**FONT, "color": P("coloreSpento")}},
 {"id": "luce", "type": "group", "parent": "frame"},
 {"id": "testoLuce", "type": "text", "parent": "luce", "text": P("text"), "style": {
   "fontFamily": P("fontFamily"), "fontSize": P("fontSize", unit="px"), "color": P("coloreLuce"),
   "textShadow": {"template": "0px 0px {raggioGlow|px} {coloreGlow}"}}},
 {"id": "lineaGruppo", "type": "group", "parent": "frame"},
 {"id": "linea", "type": "shape", "parent": "lineaGruppo", "style": {
   "width": P("spessoreLinea", unit="px"), "height": P("altezzaLinea", unit="px"), "borderRadius": "6px",
   "background": P("coloreLuce"), "boxShadow": {"template": "0px 0px 36px {coloreGlow}"}}},
]
tracks = [
 {"element": "luce", "property": "mask", "keyframes": [
   {"t": 0, "value": [SENSO(-15, 115), 50, P("raggioLuce"), 250, P("sfumatura")]},
   {"t": 1, "value": [SENSO(115, -15), 50, P("raggioLuce"), 250, P("sfumatura")], "easing": P("easing")}]},
 {"element": "lineaGruppo", "property": "translate", "unit": "%", "keyframes": [
   {"t": 0, "value": [SENSO(-65, 65), 0]},
   {"t": 1, "value": [SENSO(65, -65), 0], "easing": P("easing")}]},
 {"element": "linea", "property": "opacity", "keyframes": [
   {"t": 0, "value": 0}, {"t": 0.12, "value": 1, "easing": "power2.out"}, {"t": 0.88, "value": 1}, {"t": 1, "value": 0, "easing": "power3.in"}]},
]
spec = {"id": "motion-162", "slug": "luce-segue-linea", "name": "Luce che segue una linea sul testo", "category": "effetto", "version": "1.0.0",
 "description": "Una linea luminosa attraversa il testo e illumina solo le lettere vicine: una copia chiara del testo, con bagliore, è visibile soltanto dentro una maschera ellittica sfumata che si sposta insieme alla linea. Equivale a CC Radial Fast Blur / CC Light Sweep parentati alla linea e a una maschera rettangolare animata che rivela il bagliore in una striscia che scorre.",
 "canvas": CANVAS, "duration": DUR,
 "parameters": {
  "text": par_str("LUCE", "Testo"),
  "durationInFrames": par_dur(60, 6, 600),
  "verso": {"type": "enum", "default": "sinistra-destra", "options": ["sinistra-destra", "destra-sinistra"], "label": "Verso del passaggio (direzione 0° = da sinistra a destra)"},
  "easing": par_easing("power2.inOut", ["power2.inOut", "power3.inOut", "sine.inOut"], "Easing del passaggio (mid-graph)"),
  "raggioLuce": par_num(20, "Larghezza della zona illuminata (raggio orizzontale, % del quadro)", 5, 80, 1),
  "sfumatura": par_num(80, "Sfumatura della zona illuminata (%)", 5, 100, 1),
  "raggioGlow": par_num(40, "Raggio del bagliore sulle lettere (px)", 0, 200, 1, "px"),
  "coloreLuce": par_col("#fff3d6", "Colore della linea e delle lettere illuminate"),
  "coloreGlow": par_col("#ffb27a", "Colore del bagliore"),
  "coloreSpento": par_col("#4a3d3a", "Colore delle lettere non illuminate"),
  "spessoreLinea": par_num(8, "Spessore della linea (px)", 1, 40, 1, "px"),
  "altezzaLinea": par_num(620, "Altezza della linea (px)", 100, 1800, 1, "px"),
  **{k: v for k, v in font_params(260).items() if k != "color"},
  "background": par_col("#0b0909", "Sfondo")},
 "elements": els, "tracks": tracks,
 "states": {"initial": "Linea e luce fuori dal quadro a sinistra: testo spento.",
            "final": "Linea e luce fuori dal quadro a destra: testo di nuovo spento."},
 "constraints": [
  "Valori di Bart: CC Radial Fast Blur Amount 85 con zoom brightest, CC Light Sweep Direction 0°, Deep Glow Exposure 0,8. Nessuno è riproducibile 1:1: la zona illuminata è una maschera ellittica sfumata, il bagliore un text-shadow, l'esposizione è il raggio del bagliore (stima).",
  "Il radial blur dall'ombra più chiara non è modellato: la copia chiara del testo e la linea hanno il loro alone, ma non la scia radiale.",
  "La maschera ellittica ha raggio verticale 250% del quadro, quindi equivale a una striscia verticale sfumata (la maschera rettangolare con feather del tutorial); parte e termina fuori dal quadro (centro da −15% a 115%) e segue la linea, che è un gruppo spostato da −65% a +65% della larghezza.",
  "Parametri stimati: durata, larghezza della zona (20%), sfumatura (80%), colori, spessore della linea, dimensione del testo."],
 "requires": ["easing-curves", "masking"],
 "validation": {"checks": [
  {"frame": 0, "element": "luce", "property": "mask", "equals": [-15, 50, 20, 250, 80], "when": {"verso": "sinistra-destra", "raggioLuce": 20, "sfumatura": 80}},
  {"frame": "end", "element": "luce", "property": "mask", "equals": [115, 50, 20, 250, 80], "when": {"verso": "sinistra-destra", "raggioLuce": 20, "sfumatura": 80}},
  {"frame": 0, "element": "lineaGruppo", "property": "translate", "equals": [-65, 0], "when": {"verso": "sinistra-destra"}},
  {"frame": "end", "element": "lineaGruppo", "property": "translate", "equals": [65, 0], "when": {"verso": "sinistra-destra"}},
  {"frame": 0, "element": "linea", "property": "opacity", "equals": 0},
  {"frame": "end", "element": "linea", "property": "opacity", "equals": 0}]}}
write("luce-segue-linea", spec, {
 "destra-sinistra": {"verso": "destra-sinistra", "text": "SHINE", "fontSize": 200, "durationInFrames": 48},
 "zona-larga": {"raggioLuce": 40, "sfumatura": 100, "coloreGlow": "#7ad0ff", "coloreLuce": "#e6f6ff", "durationInFrames": 72}})

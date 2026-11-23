from h_lib import *
params = {
 "text": par("string", "LIGHT", "Testo"),
 "durationInFrames": par("integer", 45, "Durata (fotogrammi)", min=4, max=600),
 "easing": par("easing", "power2.inOut", "Easing del passaggio", suggested=["power2.inOut", "sine.inOut", "power3.inOut"]),
 "colore": par("color", "#7a746b", "Colore del testo spento"),
 "luce": par("color", "#ffffff", "Colore della luce"),
 "coloreLinea": par("color", "#ffd9a0", "Colore della linea"),
 "corsa": num(900, "Corsa della linea (px: da -corsa a +corsa dal centro)", 100, 1600, 10, "px"),
 "larghezzaTesto": num(900, "Larghezza del riquadro del testo (px)", 300, 1080, 10, "px"),
 "bandaInizio": num(38, "Inizio della banda luminosa (%)", 0, 49, 1),
 "bandaFine": num(62, "Fine della banda luminosa (%)", 51, 100, 1),
 "altezzaLinea": num(420, "Altezza della linea (px)", 100, 1200, 10, "px"),
 "larghezzaAlone": num(300, "Larghezza dell'alone (px)", 20, 800, 10, "px"),
 "sfocaturaAlone": num(24, "Sfocatura dell'alone (px)", 0, 80, 1, "px"),
 "fontFamily": par("string", "Arial Black", "Font"),
 "fontSize": num(200, "Dimensione (px)", 12, 600, 1, "px"),
 "background": par("color", "#0b0909", "Sfondo"),
}
els = [frame(),
 {"id": "testo", "type": "text", "parent": "frame", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": P("fontSize", unit="px"),
   "width": P("larghezzaTesto", unit="px"), "textAlign": "center", "color": "transparent", "WebkitBackgroundClip": "text", "backgroundClip": "text",
   "backgroundSize": "300% 100%", "backgroundRepeat": "no-repeat",
   "backgroundImage": {"template": "linear-gradient(90deg, {colore} 0%, {colore} {bandaInizio}%, {luce} 50%, {colore} {bandaFine}%, {colore} 100%)"}, "lineHeight": 1.2}},
 {"id": "alone", "type": "shape", "parent": "frame", "style": A(left="50%", top="50%", width=P("larghezzaAlone", unit="px"), height=P("altezzaLinea", unit="px"),
   marginLeft=P("larghezzaAlone", scale=-0.5, unit="px"), marginTop=P("altezzaLinea", scale=-0.5, unit="px"),
   background={"template": "linear-gradient(90deg, rgba(255,217,160,0) 0%, {coloreLinea} 50%, rgba(255,217,160,0) 100%)"},
   filter={"template": "blur({sfocaturaAlone|px})"}, opacity=0.55)},
 {"id": "linea", "type": "shape", "parent": "frame", "style": A(left="50%", top="50%", width="6px", height=P("altezzaLinea", unit="px"),
   marginLeft="-3px", marginTop=P("altezzaLinea", scale=-0.5, unit="px"), borderRadius="3px", background=P("luce"),
   boxShadow={"template": "0px 0px 24px 6px {coloreLinea}"})},
]
def tr(el):
    return {"element": el, "property": "translate", "unit": "px", "keyframes": [
        {"t": 0, "value": [P("corsa", scale=-1), 0]}, {"t": 1, "value": [P("corsa"), 0], "easing": P("easing")}]}
tracks = [{"element": "testo", "property": "bgPos", "keyframes": [{"t": 0, "value": [100, 50]}, {"t": 1, "value": [0, 50], "easing": P("easing")}]},
          tr("linea"), tr("alone")]
spec = base("motion-162", "luce-segue-linea", "Luce che segue una linea sul testo", "effetto",
 "Una linea luminosa verticale attraversa il testo da sinistra a destra e, nello stesso istante, una banda di luce (Light Sweep) passa sulle lettere: si illuminano solo quelle vicine alla linea, il resto resta spento. Un alone sfocato attorno alla linea fa da radial blur / glow parentato.",
 params, els, tracks,
 {"initial": "Linea a sinistra del testo, lettere spente.", "final": "Linea a destra del testo, lettere di nuovo spente."},
 ["Il testo ha larghezza fissa («larghezzaTesto») e la linea ha la stessa corsa e lo stesso easing della banda: con larghezza 900 e corsa 900 la banda e la linea coincidono; cambiando una delle due vanno riallineate.",
  "CC Radial Fast Blur (Amount 85, Zoom Brightest) e Deep Glow (Exposure 0,8) non sono modellati: l'alone è un rettangolo con gradiente orizzontale sfocato dietro la linea. La maschera rettangolare animata è approssimata dalla banda di background-clip.",
  "Stimati: colori, altezza e larghezza di linea e alone, durata. Citati: Direction 0°, Amount 85, Exposure 0,8."],
 ["easing-curves", "light-sweep-text"],
 [{"frame": 0, "element": "linea", "property": "translate", "equals": [-900, 0], "when": {"corsa": 900}},
  {"frame": "end", "element": "linea", "property": "translate", "equals": [900, 0], "when": {"corsa": 900}},
  {"frame": 0, "element": "testo", "property": "bgPos", "equals": [100, 50]},
  {"frame": "end", "element": "testo", "property": "bgPos", "equals": [0, 50]}])
write(spec, {"alone-largo": {"larghezzaAlone": 600, "sfocaturaAlone": 50, "coloreLinea": "#8fd0ff", "text": "NEON"},
             "lenta": {"durationInFrames": 90, "easing": "sine.inOut", "bandaInizio": 25, "bandaFine": 75}})

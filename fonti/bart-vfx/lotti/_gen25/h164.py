from h_lib import *
params = {
 "text": par("string", "PUSH", "Testo"),
 "durationInFrames": par("integer", 40, "Durata (fotogrammi)", min=6, max=600),
 "rotazione": num(8, "Rotazione dei due controller (°, uno +, l'altro -)", 0, 30, 0.5, "deg"),
 "spostamento": num(40, "Spostamento laterale contrario (px)", 0, 300, 1, "px"),
 "quotaSpinta": num(0.45, "Quota della durata in cui avviene l'inversione (0-1)", 0.1, 0.9, 0.05),
 "easingSpinta": par("easing", "power2.inOut", "Easing dell'inversione", suggested=["power2.inOut", "power3.inOut", "sine.inOut"]),
 "easingApertura": par("easing", "expo.out", "Easing dell'apertura finale", suggested=["expo.out", "power4.out", "power3.out"]),
 "coloreCornice": par("color", "#e8b04a", "Colore della cornice"),
 "color": par("color", "#0b0909", "Colore del testo"),
 "fontFamily": par("string", "Arial Black", "Font"),
 "fontSize": num(200, "Dimensione (px)", 12, 600, 1, "px"),
 "background": par("color", "#1c1a1a", "Sfondo"),
}
els = [frame(),
 {"id": "controller1", "type": "group", "parent": "frame", "style": {"transformOrigin": "50% 90%"}},
 {"id": "controller2", "type": "group", "parent": "controller1"},
 {"id": "cornice", "type": "shape", "parent": "controller2", "style": {"width": "760px", "height": "980px", "borderRadius": "70px",
   "background": P("coloreCornice"), "boxShadow": "0px 24px 60px rgba(0,0,0,0.45)", "display": "flex", "alignItems": "center", "justifyContent": "center"}},
 {"id": "testo", "type": "text", "parent": "cornice", "text": P("text"), "style": {"fontFamily": P("fontFamily"), "fontSize": P("fontSize", unit="px"), "color": P("color")}},
]
q = P("quotaSpinta")
def rot(el, sign):
    return {"element": el, "property": "rotate", "unit": "deg", "keyframes": [
        {"t": 0, "value": P("rotazione", scale=sign)}, {"t": q, "value": P("rotazione", scale=-sign), "easing": P("easingSpinta")},
        {"t": 1, "value": 0, "easing": P("easingApertura")}]}
def pos(el, sign):
    return {"element": el, "property": "translate", "unit": "px", "keyframes": [
        {"t": 0, "value": [P("spostamento", scale=sign), 0]}, {"t": q, "value": [P("spostamento", scale=-sign), 0], "easing": P("easingSpinta")},
        {"t": 1, "value": [0, 0], "easing": P("easingApertura")}]}
tracks = [rot("controller1", 1), rot("controller2", -1), pos("controller1", 1), pos("controller2", -1)]
spec = base("motion-164", "counter-rotating-frame-push", "Controller con rotazioni contrarie su cornice", "effetto",
 "Due null in catena ruotano in direzioni opposte (da +8° a -8° il primo, da -8° a +8° il secondo) con spostamenti laterali contrari: poiché ruotano attorno a perni diversi, la cornice non si inclina ma scivola di lato come se spingesse contro il bordo, poi si assesta con un'apertura finale a coda lunga.",
 params, els, tracks,
 {"initial": "Primo controller ruotato di +8° e spostato a destra, secondo di -8° e spostato a sinistra.", "final": "Entrambi i controller a 0°, posizione [0, 0]: cornice a riposo."},
 ["Il primo controller ruota attorno al punto 50% 90% del quadro, il secondo attorno al centro: la somma delle rotazioni è sempre 0 (la cornice non si inclina) ma il perno diverso produce lo scivolamento laterale. I perni sono una stima.",
  "Valore citato: rotazione 8°. Stimati: spostamento laterale (40 px), tempo dell'inversione (45% della durata), colori, dimensione della cornice. I keyframe sovrapposti copiati/incollati dal tutorial sono resi con un keyframe di inversione + apertura finale.",
  "Rispetto a «null-controller-spinta» qui ci sono due controller in catena con rotazioni opposte, non uno solo con rimbalzo."],
 ["easing-curves", "null-controller-globale"],
 [{"frame": 0, "element": "controller1", "property": "rotate", "equals": 8, "when": {"rotazione": 8}},
  {"frame": 0, "element": "controller2", "property": "rotate", "equals": -8, "when": {"rotazione": 8}},
  {"frame": 0, "element": "controller1", "property": "translate", "equals": [40, 0], "when": {"spostamento": 40}},
  {"frame": "end", "element": "controller1", "property": "rotate", "equals": 0},
  {"frame": "end", "element": "controller2", "property": "rotate", "equals": 0},
  {"frame": "end", "element": "controller2", "property": "translate", "equals": [0, 0]}])
write(spec, {"forte": {"rotazione": 14, "spostamento": 90, "text": "BOUNCE"}, "veloce": {"durationInFrames": 24, "quotaSpinta": 0.5}})

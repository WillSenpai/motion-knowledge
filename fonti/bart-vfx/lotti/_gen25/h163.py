from h_lib import *
params = {
 "durationInFrames": par("integer", 60, "Durata (fotogrammi)", min=6, max=600),
 "easing": par("easing", "expo.out", "Easing dell'uscita del biglietto", suggested=["expo.out", "power4.out", "power3.out"]),
 "easingApertura": par("easing", "power2.inOut", "Easing dell'apertura dell'aletta", suggested=["power2.inOut", "power3.inOut"]),
 "coloreRetro": par("color", "#c98a3c", "Retro della busta"),
 "coloreAletteA": par("color", "#f2b45a", "Aletta inferiore"),
 "coloreAletteB": par("color", "#e29a3a", "Alette laterali e superiore"),
 "coloreBigliettoA": par("color", "#ffffff", "Biglietto: primo colore del gradiente"),
 "coloreBigliettoB": par("color", "#cfe3ff", "Biglietto: secondo colore del gradiente"),
 "colorePieghe": par("color", "#5a3410", "Linee delle pieghe"),
 "spessorePieghe": num(2, "Spessore delle linee (px)", 1, 8, 0.5),
 "opacitaPieghe": num(0.2, "Opacità delle linee (0-1)", 0, 1, 0.05),
 "salita": num(420, "Quanto sale il biglietto (px)", 0, 700, 1, "px"),
 "background": par("color", "#e8ecf2", "Sfondo"),
}
def svg(id_, parent, style, vb="0 0 640 440"):
    return {"id": id_, "type": "svg", "parent": parent, "attrs": {"viewBox": vb}, "style": style}
def path(id_, parent, d, **attrs):
    return {"id": id_, "type": "path", "parent": parent, "attrs": {"d": d, **attrs}}
def fold(id_, d):
    return path(id_, "pieghe", d, stroke=P("colorePieghe"), strokeWidth=P("spessorePieghe"), fill="none", strokeLinecap="round")
def riga(id_, top, w, h, a):
    return {"id": id_, "type": "shape", "parent": "biglietto", "style": A(left="40px", top=f"{top}px", width=f"{w}px", height=f"{h}px",
            borderRadius=f"{h//2}px", background=f"rgba(30,60,120,{a})")}
els = [frame(),
 {"id": "busta", "type": "shape", "parent": "frame", "style": {"width": "640px", "height": "440px"}},
 {"id": "retro", "type": "shape", "parent": "busta", "style": A(left="0px", top="0px", width="640px", height="440px", borderRadius="36px",
   background=P("coloreRetro"), zIndex=0)},
 svg("lidSvg", "busta", A(left="0px", top="0px", width="640px", height="230px", transformOrigin="50% 0%", zIndex=1), "0 0 640 230"),
 path("lid", "lidSvg", "M 0 0 L 640 0 L 320 230 Z", fill=P("coloreAletteB")),
 {"id": "biglietto", "type": "shape", "parent": "busta", "style": A(left="100px", top="240px", width="440px", height="190px", borderRadius="24px",
   background={"template": "linear-gradient(160deg, {coloreBigliettoA} 0%, {coloreBigliettoB} 100%)"}, boxShadow="0px 6px 18px rgba(0,0,0,0.15)", zIndex=2)},
 riga("rigaA", 50, 260, 22, 0.35), riga("rigaB", 100, 360, 16, 0.2), riga("rigaC", 136, 320, 16, 0.2),
 svg("fronte", "busta", A(left="0px", top="0px", width="640px", height="440px", zIndex=3)),
 path("alettaSx", "fronte", "M 36 0 Q 0 0 0 36 L 0 404 Q 0 440 36 440 L 320 232 Z", fill=P("coloreAletteB")),
 path("alettaDx", "fronte", "M 604 0 Q 640 0 640 36 L 640 404 Q 640 440 604 440 L 320 232 Z", fill=P("coloreAletteB")),
 path("alettaBasso", "fronte", "M 36 440 Q 0 440 0 404 L 320 232 L 640 404 Q 640 440 604 440 Z", fill=P("coloreAletteA")),
 svg("pieghe", "busta", A(left="0px", top="0px", width="640px", height="440px", zIndex=4, opacity=P("opacitaPieghe"))),
 fold("piegaSx", "M 0 404 L 320 232"), fold("piegaDx", "M 640 404 L 320 232"),
 fold("piegaLidSx", "M 0 36 L 320 232"), fold("piegaLidDx", "M 640 36 L 320 232"),
]
tracks = [
 {"element": "busta", "property": "scale", "keyframes": [{"t": 0, "value": 0.85}, {"t": 0.35, "value": 1, "easing": P("easingApertura")}]},
 {"element": "lidSvg", "property": "rotateX", "keyframes": [{"t": 0, "value": 0}, {"t": 0.4, "value": 180, "easing": P("easingApertura")}]},
 {"element": "biglietto", "property": "translate", "unit": "px", "keyframes": [{"t": 0, "value": [0, 0]}, {"t": 0.4, "value": [0, 0]},
   {"t": 1, "value": [0, P("salita", scale=-1)], "easing": P("easing")}]},
]
spec = base("motion-163", "envelope-icon", "Busta con alette", "ui",
 "Icona di busta da lettere: retro arrotondato, alette laterali e inferiore ottenute da rettangoli convertiti in Bezier con un punto trascinato verso l'alto, aletta superiore che si apre e biglietto con gradiente lineare a due colori che esce dalla busta. Linee sottili di 2 px semitrasparenti (opacità 20%) suggeriscono le pieghe.",
 params, els, tracks,
 {"initial": "Busta chiusa e leggermente ridotta, biglietto nascosto dietro le alette.", "final": "Busta a scala piena, aletta superiore aperta, biglietto salito di «salita» px."},
 ["Le alette sono path SVG riempiti, non shape layer Bezier: stessa geometria (rettangolo con il punto centrale trascinato verso l'alto), fill a tinta unita. L'aletta superiore si apre con rotateX da 0 a 180° attorno al bordo alto; il cambio di colore interno non è modellato.",
  "Valori del tutorial: stroke 2 px, opacità 20% (in un passaggio 20-50%). Stimati: tutti i colori, il gradiente del biglietto, la dimensione della busta (640x440), la salita del biglietto, i tempi di apertura e uscita.",
  "Il biglietto sta dietro le alette (zIndex) finché non esce dal V superiore; la sua posizione di partenza è sotto il vertice del V, quindi risulta coperto."],
 ["easing-curves"],
 [{"frame": 0, "element": "lidSvg", "property": "rotateX", "equals": 0},
  {"frame": "end", "element": "lidSvg", "property": "rotateX", "equals": 180},
  {"frame": 0, "element": "biglietto", "property": "translate", "equals": [0, 0]},
  {"frame": "end", "element": "biglietto", "property": "translate", "equals": [0, -420], "when": {"salita": 420}}])
write(spec, {"salita-alta": {"salita": 560, "coloreRetro": "#3a6fd8", "coloreAletteA": "#6fa0f5", "coloreAletteB": "#4f86e8"},
             "veloce": {"durationInFrames": 30, "opacitaPieghe": 0.5}})

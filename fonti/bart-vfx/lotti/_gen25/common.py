import json, os
BASE = "C:/Users/William Casotto/AI Video Editor/motion-knowledge/library/techniques"
CANVAS = {"width": 1080, "height": 1920, "fps": 30, "aspectRatio": "9:16"}
DUR = {"param": "durationInFrames"}


def P(n, **k):
    return {"param": n, **k}


def par_num(default, label, mn, mx, step=1, unit=None, integer=False):
    d = {"type": "integer" if integer else "number", "default": default, "min": mn, "max": mx, "label": label}
    if not integer:
        d["step"] = step
    if unit:
        d["unit"] = unit
    return d


def par_col(default, label):
    return {"type": "color", "default": default, "label": label}


def par_str(default, label):
    return {"type": "string", "default": default, "label": label}


def par_easing(default, sugg, label):
    return {"type": "easing", "default": default, "suggested": sugg, "label": label}


def par_dur(default, mn=4, mx=600):
    return par_num(default, "Durata (fotogrammi)", mn, mx, integer=True)


def write(slug, spec, tests):
    d = os.path.join(BASE, slug)
    os.makedirs(os.path.join(d, "tests"), exist_ok=True)
    spec = {"$schema": "../../../schema/motionspec.schema.json", "schemaVersion": "1.0", **spec}
    with open(os.path.join(d, "motion-spec.json"), "w", encoding="utf8") as f:
        json.dump(spec, f, ensure_ascii=False, indent=1)
        f.write("\n")
    for n, t in tests.items():
        with open(os.path.join(d, "tests", n + ".params.json"), "w", encoding="utf8") as f:
            json.dump(t, f, ensure_ascii=False)
            f.write("\n")


FONT = {"fontFamily": P("fontFamily"), "fontSize": P("fontSize", unit="px"), "color": P("color")}


def font_params(size, color="#f4efe6"):
    return {"color": par_col(color, "Colore del testo"),
            "fontFamily": par_str("Arial Black", "Font"),
            "fontSize": par_num(size, "Dimensione (px)", 12, 600, 1, "px")}

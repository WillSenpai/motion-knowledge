import json, os
ROOT = "C:/Users/William Casotto/AI Video Editor/motion-knowledge/library/techniques"
def P(n, **k): return {"param": n, **k}
def par(t, d, label, **k): return {"type": t, "default": d, "label": label, **k}
def num(d, label, mn, mx, st, unit=None):
    o = par("number", d, label, min=mn, max=mx, step=st)
    if unit: o["unit"] = unit
    return o
def base(id_, slug, name, cat, desc, params, elements, tracks, states, constraints, requires, checks):
    return {"$schema": "../../../schema/motionspec.schema.json", "schemaVersion": "1.0", "id": id_, "slug": slug, "name": name,
      "category": cat, "version": "1.0.0", "description": desc,
      "canvas": {"width": 1080, "height": 1920, "fps": 30, "aspectRatio": "9:16"}, "duration": {"param": "durationInFrames"},
      "parameters": params, "elements": elements, "tracks": tracks, "states": states, "constraints": constraints,
      "requires": requires, "validation": {"checks": checks}}
def write(spec, tests):
    d = f"{ROOT}/{spec['slug']}"; os.makedirs(d + "/tests", exist_ok=True)
    json.dump(spec, open(d + "/motion-spec.json", "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    for n, v in tests.items(): json.dump(v, open(f"{d}/tests/{n}.params.json", "w", encoding="utf-8"), ensure_ascii=False)
def frame(): return {"id": "frame", "type": "frame", "style": {"background": P("background")}}
def A(**s): return {"position": "absolute", **s}

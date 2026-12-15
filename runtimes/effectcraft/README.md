# Runtime EffectCraft 0.26 (`motion-knowledge/runtimes/effectcraft/`)

Adapter e pattern standard per eseguire le tecniche del vault `motion-knowledge` dentro **EffectCraft 0.26** tramite il Python Automation Engine (`engine/orchestrator.py`).

## Moduli condivisi

1. **Rig Camera 3D (`strumenti/effectcraft/lib/ec-rig3d.jsx`)**
   - `creaRig3D(comp, { focaleMm: 35|50, dof, aperture, blurLevel })`
   - `aggiungiMovimento(rig, { inizio, fine, deltaPos, deltaRot, influenza: 75..82 })`
   - `posizionaInZ(layer, x, y, z, zoom, compensaScala)`
   - `applicaEasyEase(prop, influenza)` / `rackFocus(...)`
   - **Motion Studio** (`strumenti/effectcraft/lib/motion-studio/`): `creaCameraMS` (22 movimenti camera) e `animaTestoMS` (69 animazioni di testo), alternativa a `creaRig3D` (mai entrambi nella stessa comp). Vedi la nota `knowledge/effectcraft-motion-studio.md`.

2. **Convenzioni obbligatorie**
   - Includere la libreria tramite direttiva deterministica `// @include "../../../../strumenti/effectcraft/lib/ec-rig3d.jsx"` nei file `ec/scripts/scene_XX.js`.
   - Nomi dei layer **sempre in italiano, brevi e descrittivi** (`Cam Vicina ...`, `Palma Nera 01`, `Titolo ...`).
   - Testi su nero con `W_Kinetic Word Cut.ecpreset` **sempre in TUTTO MAIUSCOLO** (`td.allCaps = true`).
   - Uscita anti-residui (`Opacity 100 -> 0` + `outPoint`) al picco di velocità della Camera 3D prima di ogni cambio stazione.
   - Build e QA via `python engine/orchestrator.py --project <pid> --mode build` -> ispezione `qa/contact_sheet.png`.

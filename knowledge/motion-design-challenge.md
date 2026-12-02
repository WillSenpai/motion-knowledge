---
id: knowledge-motion-design-challenge
slug: motion-design-challenge
name: "Motion Design Challenge: 42 background 2D e 3D"
category: knowledge
type: knowledge
keywords: ["motion design challenge", "background animati", "sfondi animati", "22 background", "stili combinati", "portfolio", "3d backgrounds", "2d backgrounds", "blender", "hyperframes", "showcase"]
related: ["bg-memphis", "bg-optical-illusion", "bg-paper-cutout", "bg-pop-art-halftone", "bg-swiss-grid", "bg-organic-shapes", "bg-neo-brutalism", "bg-gradient-waves", "bg-neo-bauhaus", "bg-glitch-poster", "bg-generative-line-art", "bg-retro-futurism", "bg-liquid-chrome", "bg-fluid-gradient", "bg-glass-refraction", "bg-fractal-tunnel", "bg-digital-glitch", "bg-kinetic-silk", "bg-particle-explosion", "bg-topographic-wave", "bg-inflatable-geometry", "bg-volumetric-light", "bg-brutal-swiss", "bg-y2k-futurism", "bg-vapor-brutal", "bg-paper-editorial", "bg-op-psychedelic", "bg-blueprint-cyber", "bg-memphis-clay", "bg-collage-surreal", "bg-generative-topo", "bg-comic-3dtype", "bg-brutalist-surreal", "bg-ink-marbling", "bg-riso-type", "bg-iso-memphis", "bg-luxury-abstract", "bg-glitch-brutal", "bg-deco-neon", "bg-origami-kinetic", "bg-ukiyoe-flat", "bg-stained-voronoi"]
source: "Richiesta di William del 28/11/2026 (master prompt «Ultimate Motion Design Challenge»)"
updated: 2026-11-30
---
# Motion Design Challenge: 42 background 2D e 3D

## Ricerca · raccolta di sfondi animati professionali in 2D e 3D, ognuno con direzione artistica propria

## Regola
- Ogni background ha quattro fasi (introduzione, sviluppo, hero, conclusione), 7 s a 60 fps (A03 e A10 a 30), 1920 × 1080, e un hero diverso dagli altri.
- A01-A10 (3D) e B01-B12 (2D) dal master prompt del 28/11/2026; C01-C20 (30/11/2026) combinano due stili ciascuno (16 coppie date più 4 originali), con un elemento principale e 5-8 secondari animabili separatamente.
- I 3D che chiedono luce fisica (cromo, vetro, raso, gonfiabili, volumi) sono in Blender Cycles; quelli procedurali (shader, particelle, isolinee, glitch) sono in Three.js dentro HyperFrames; tutti i 2D sono in HyperFrames (SVG, canvas 2D o GLSL).
- Ogni stato è funzione del tempo t: deterministico anche con fotogrammi fuori ordine (seconda passata in ordine inverso).
- Strumenti: `produzione/motion-design-challenge/lib/` (render.sh, verifica.mjs, prova-hf.sh, prova-blender.sh, pagina-hf.mjs, pagina2d.mjs, bl_comune.py, monta2d.mjs, glsl.mjs).

## Concept
| # | Nota | Titolo | Motore |
|---|---|---|---|
| B01 | [[bg-memphis]] | Memphis Geometry | HyperFrames, SVG (scena.mjs) |
| B02 | [[bg-optical-illusion]] | Optical Illusion | HyperFrames, shader GLSL su quad (scena.mjs) |
| B03 | [[bg-paper-cutout]] | Paper Cutout | HyperFrames, SVG con filtri (scena.mjs) |
| B04 | [[bg-pop-art-halftone]] | Pop Art Halftone | HyperFrames, shader GLSL su quad (scena.mjs) |
| B05 | [[bg-swiss-grid]] | Swiss Experimental Grid | HyperFrames, SVG + Inter / JetBrains Mono (scena.mjs) |
| B06 | [[bg-organic-shapes]] | Organic Fluid Shapes | HyperFrames, SVG con maschera gooey (scena.mjs) |
| B07 | [[bg-neo-brutalism]] | Neo Brutalism | HyperFrames, SVG + Archivo Black (scena.mjs) |
| B08 | [[bg-gradient-waves]] | Gradient Waves | HyperFrames, SVG (scena.mjs) |
| B09 | [[bg-neo-bauhaus]] | Neo Bauhaus | HyperFrames, SVG (scena.mjs) |
| B10 | [[bg-glitch-poster]] | Glitch Poster | HyperFrames, canvas 2D (scena.mjs) |
| B11 | [[bg-generative-line-art]] | Generative Line Art | HyperFrames, canvas 2D (scena.mjs) |
| B12 | [[bg-retro-futurism]] | Retro Futurism | HyperFrames, shader GLSL su quad (scena.mjs) |
| A01 | [[bg-liquid-chrome]] | Liquid Chrome / Iridescent World | Blender 4.4 Cycles (script scena.py) |
| A02 | [[bg-fluid-gradient]] | Fluid Gradient Mesh | HyperFrames + Three.js r187, shader propri (scena.mjs) |
| A03 | [[bg-glass-refraction]] | Glass Refraction Universe | Blender 4.4 Cycles, profilo vetro (scena.py) |
| A04 | [[bg-fractal-tunnel]] | Fractal Tunnel | HyperFrames + Three.js r187, raymarching GLSL (scena.mjs) |
| A05 | [[bg-digital-glitch]] | Digital Glitch Dimension | HyperFrames + Three.js r187 (InstancedMesh + shader di post su render target) |
| A06 | [[bg-kinetic-silk]] | Kinetic Silk Ribbons | Blender 4.4 Cycles (scena.py) |
| A07 | [[bg-particle-explosion]] | Particle Explosion | HyperFrames + Three.js r187 (Points con vertex shader analitico, UnrealBloom) |
| A08 | [[bg-topographic-wave]] | Topographic Wavefield | HyperFrames + Three.js r187 (isolinee nel fragment shader) |
| A09 | [[bg-inflatable-geometry]] | Inflatable 3D Geometry | Blender 4.4 Cycles (scena.py) |
| A10 | [[bg-volumetric-light]] | Volumetric Light Dimension | Blender 4.4 Cycles, profilo volume + compositor (scena.py) |
| C01 | [[bg-brutal-swiss]] | Grid Brutal | HyperFrames, SVG + Archivo Black / Inter / JetBrains Mono (scena.mjs) |
| C02 | [[bg-y2k-futurism]] | Chrome Millennium | HyperFrames + Three.js r187 (scena.mjs) |
| C03 | [[bg-vapor-brutal]] | Error 404 Paradise | HyperFrames, SVG con filtri (scena.mjs) |
| C04 | [[bg-paper-editorial]] | Cut & Print | HyperFrames, SVG con filtri (scena.mjs) |
| C05 | [[bg-op-psychedelic]] | Liquid Retina | HyperFrames, shader GLSL su quad (scena.mjs) |
| C06 | [[bg-blueprint-cyber]] | Neo-Kyoto Works | HyperFrames, SVG con filtri (scena.mjs) |
| C07 | [[bg-memphis-clay]] | Plastilina Milano | Blender 4.4 Cycles (scena.py) |
| C08 | [[bg-collage-surreal]] | La Porta del Giorno | HyperFrames, SVG con pattern e filtri (scena.mjs) |
| C09 | [[bg-generative-topo]] | Val Generativa | HyperFrames, canvas 2D (scena.mjs) |
| C10 | [[bg-comic-3dtype]] | BOOM! | HyperFrames + Three.js r187 (testo3d del kit, toon) (scena.mjs) |
| C11 | [[bg-brutalist-surreal]] | Monoliti in Levitazione | Blender 4.4 Cycles (scena.py) |
| C12 | [[bg-ink-marbling]] | Ebru | HyperFrames, shader GLSL su quad (scena.mjs) |
| C13 | [[bg-riso-type]] | Ritmo / Forma | HyperFrames, canvas 2D (scena.mjs) |
| C14 | [[bg-iso-memphis]] | Piazza Iso | HyperFrames, SVG con proiezione isometrica calcolata (scena.mjs) |
| C15 | [[bg-luxury-abstract]] | Materia | HyperFrames + Three.js r187 + impaginazione HTML (scena.mjs) |
| C16 | [[bg-glitch-brutal]] | RAW//DATA | HyperFrames, canvas 2D (scena.mjs) |
| C17 | [[bg-deco-neon]] | Metropoli | HyperFrames, SVG con filtri di bagliore (scena.mjs) |
| C18 | [[bg-origami-kinetic]] | Girandola | HyperFrames + Three.js r187 (scena.mjs) |
| C19 | [[bg-ukiyoe-flat]] | Onda XIX | HyperFrames, SVG (scena.mjs) |
| C20 | [[bg-stained-voronoi]] | Rosone | HyperFrames, shader GLSL a quad (scena.mjs) |

## Collegamenti
### RELATED_TO
- [[bg-memphis]]
- [[bg-optical-illusion]]
- [[bg-paper-cutout]]
- [[bg-pop-art-halftone]]
- [[bg-swiss-grid]]
- [[bg-organic-shapes]]
- [[bg-neo-brutalism]]
- [[bg-gradient-waves]]
- [[bg-neo-bauhaus]]
- [[bg-glitch-poster]]
- [[bg-generative-line-art]]
- [[bg-retro-futurism]]
- [[bg-liquid-chrome]]
- [[bg-fluid-gradient]]
- [[bg-glass-refraction]]
- [[bg-fractal-tunnel]]
- [[bg-digital-glitch]]
- [[bg-kinetic-silk]]
- [[bg-particle-explosion]]
- [[bg-topographic-wave]]
- [[bg-inflatable-geometry]]
- [[bg-volumetric-light]]
- [[bg-brutal-swiss]]
- [[bg-y2k-futurism]]
- [[bg-vapor-brutal]]
- [[bg-paper-editorial]]
- [[bg-op-psychedelic]]
- [[bg-blueprint-cyber]]
- [[bg-memphis-clay]]
- [[bg-collage-surreal]]
- [[bg-generative-topo]]
- [[bg-comic-3dtype]]
- [[bg-brutalist-surreal]]
- [[bg-ink-marbling]]
- [[bg-riso-type]]
- [[bg-iso-memphis]]
- [[bg-luxury-abstract]]
- [[bg-glitch-brutal]]
- [[bg-deco-neon]]
- [[bg-origami-kinetic]]
- [[bg-ukiyoe-flat]]
- [[bg-stained-voronoi]]

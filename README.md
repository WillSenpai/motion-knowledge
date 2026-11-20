---
type: home
---
# Motion Design Knowledge

Archivio di tecniche di motion design ispirate ad After Effects, tradotte in codice **Remotion** e **HyperFrames** a partire da una descrizione unica (MotionSpec). Guida d'uso: [[HOW_TO_USE]].

## Tecniche
<!-- tecniche:inizio -->
31 tecniche in 10 categorie. Stato: R = Remotion, H = HyperFrames (impl. = implementata, valid. = fogli guardati e motori a confronto, proto = approssimata o con divario aperto, — = non implementata, rif. = voce di riferimento).

### effetto (12)
- motion-008 [[light-sweep-text]] · R impl. · H impl.
- motion-009 [[text-glow]] · R impl. · H impl.
- motion-013 [[drop-shadow-morbida]] · R valid. · H valid.
- motion-014 [[posterize-time-scatti]] · R valid. · H valid.
- motion-015 [[shake-wiggle-posizione]] · R valid. · H valid.
- motion-016 [[light-sweep-bordo]] · R valid. · H valid.
- motion-017 [[color-grade-ombre-blu]] · R proto · H proto
- motion-018 [[chromatic-aberration]] · R impl. · H impl.
- motion-019 [[edge-blur-mask]] · R impl. · H impl.
- motion-034 [[glow-flash-esposizione]] · R valid. · H valid.
- motion-037 [[low-frame-rate-stepped-motion]] · R valid. · H valid.
- motion-038 [[blur-keyframe-messa-a-fuoco]] · R valid. · H valid.

### kinetic-typography (7)
- motion-001 [[masked-text-reveal]] · R valid. · H valid.
- motion-002 [[character-stagger]] · R valid. · H valid.
- motion-005 [[wiggly-letters]] · R impl. · H impl.
- motion-102 [[testo-burst-pop]] · R — · H impl. · rif.
- motion-103 [[testo-casella-adattiva]] · R — · H impl. · rif.
- motion-104 [[testo-particelle-wipe]] · R — · H impl. · rif.
- motion-105 [[testo-scorrimento-sfocatura]] · R — · H impl. · rif.

### camera (2)
- motion-012 [[camera-shake-wiggle-poi]] · R valid. · H valid.
- motion-036 [[wiggle-posizione-tremolio]] · R valid. · H valid.

### ui (2)
- motion-033 [[icons-from-shapes]] · R valid. · H valid.
- motion-035 [[contenuto-track-matte-frame]] · R valid. · H valid.

### forma (2)
- motion-011 [[rounded-rect-expand]] · R impl. · H impl.
- motion-020 [[shape-path-morph]] · R impl. · H impl.

### shape-animation (2)
- motion-003 [[trim-path-draw]] · R impl. · H impl.
- motion-004 [[shape-pop]] · R impl. · H impl.

### ui-animation (1)
- motion-006 [[card-flip-3d]] · R impl. · H impl.

### transizione (1)
- motion-010 [[slide-directional-blur]] · R impl. · H impl.

### logo-animation (1)
- motion-101 [[smaterializzazione-logo-3d]] · R — · H impl. · rif.

### transition (1)
- motion-007 [[wipe-color-reveal]] · R impl. · H impl.

### Ricette (2)
- [[parola-sottolineata]] · R impl. · H impl.
- [[titolo-maschera-stagger-uscita]] · R valid. · H valid.
<!-- tecniche:fine -->

## Ricette
- [[titolo-maschera-stagger-uscita]]
- [[parola-sottolineata]]

## Conoscenza
- [[easing-curves]]
- [[masking]]

## Struttura
| Cartella | Contenuto |
|---|---|
| `techniques/` | una nota per tecnica (template in `templates/tecnica.md`); lo stato sta nelle proprietà, non nella cartella |
| `knowledge/` | principi indipendenti dal motore |
| `recipes/` | ricette (nota + `.recipe.json`) e loro anteprime |
| `library/techniques/<slug>/` | `motion-spec.json`, `tests/*.params.json`, `hyperframes/` (generato), `previews/` |
| `runtimes/` | `shared/` (motore unico: easing, interprete della spec), `remotion/`, `hyperframes/` |
| `schema/` | JSON Schema della MotionSpec |
| `scripts/` | validazione, indice, ricerca, anteprime, generatore HyperFrames, aggiornamento |
| `tests/` | test automatici e domande di recupero |
| `reports/` | audit, confronti, report |
| `build/`, `graphify-out/` | generati (esclusi da Obsidian e Graphify) |

## Fonti
- [[bart-vfx]]: 185 video, 1563 tecniche estratte, catalogo di 314 voci

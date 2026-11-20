---
type: home
---
# Motion Design Knowledge

Archivio di tecniche di motion design ispirate ad After Effects, tradotte in codice **Remotion** e **HyperFrames** a partire da una descrizione unica (MotionSpec). Guida d'uso: [[HOW_TO_USE]].

## Tecniche
| Id | Tecnica | Remotion | HyperFrames |
|---|---|---|---|
| motion-001 | [[masked-text-reveal]] | validated | validated |
| motion-002 | [[character-stagger]] | validated | validated |
| motion-003 | [[trim-path-draw]] | implemented | implemented |
| motion-004 | [[shape-pop]] | implemented | implemented |
| motion-005 | [[wiggly-letters]] | implemented | implemented |
| motion-006 | [[card-flip-3d]] | implemented | implemented |
| motion-007 | [[wipe-color-reveal]] | implemented | implemented |
| motion-008 | [[light-sweep-text]] | implemented | implemented |
| motion-009 | [[text-glow]] | implemented | implemented |
| motion-010 | [[slide-directional-blur]] | implemented | implemented |
| motion-011 | [[rounded-rect-expand]] | implemented | implemented |
| motion-101 | [[smaterializzazione-logo-3d]] (preset) | — | implemented |
| motion-102 | [[testo-burst-pop]] (preset) | — | implemented |
| motion-103 | [[testo-casella-adattiva]] (preset) | — | implemented |
| motion-104 | [[testo-particelle-wipe]] (preset) | — | implemented |
| motion-105 | [[testo-scorrimento-sfocatura]] (preset) | — | implemented |

Lo stato aggiornato di ogni voce è in `index.json`, rigenerato da `scripts/aggiorna.mjs`; questa tabella va aggiornata a mano quando aggiungi una tecnica.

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

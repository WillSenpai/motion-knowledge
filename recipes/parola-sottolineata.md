---
id: recipe-002
slug: parola-sottolineata
name: Parola rivelata e sottolineata
category: recipe
type: recipe
version: 1.0.0
status_remotion: implemented
status_hyperframes: implemented
techniques:
  - masked-text-reveal
  - trim-path-draw
keywords: [parola, sottolineatura, enfasi, evidenziare, maschera, tratto, word, underline, emphasis, highlight]
updated: 2026-11-19
---
# Parola rivelata e sottolineata

## Ricerca · parola sottolineata enfasi evidenziare maschera tratto ricetta · word underline emphasis highlight recipe

Motion Recipe che unisce testo e forma. Definizione eseguibile: [parola-sottolineata.recipe.json](parola-sottolineata.recipe.json).

## Tecniche coinvolte
### COMPOSED_OF
- [[masked-text-reveal]] (MOTION, y −30 px)
- [[trim-path-draw]] (sottolineatura, y +150 px)

## Ordine, durata e sovrapposizioni
80 fotogrammi a 30 fps (2,67 s, 0-79), 1080×1920.
| Livello | Segmento | Fotogrammi | Parametri chiave |
|---|---|---|---|
| parola | masked-text-reveal in | 0-23 | `expo.out` |
| tratto | trim-path-draw disegna | 12-31 | 20 f, `power3.out`, 760 px |
| — | tenuta | 32-57 | 0,87 s |
| tratto | trim-path-draw cancella | 58-69 | 12 f, `power3.in` |
| parola | masked-text-reveal out | 64-77 | `power3.in`, verso l'alto |

Ragioni:
- Il tratto parte quando la parola è al 50%: la sottolineatura chiude il gesto della parola.
- La sottolineatura se ne va prima della parola: l'enfasi si scioglie, poi esce il contenuto.
- Uscite più corte delle entrate.

## Limitazioni
Tenuta di 0,87 s, adatta a una parola d'enfasi dentro un discorso e non a un titolo da leggere. Senza audio: in produzione il tratto va agganciato al cue della parola pronunciata.

## Test e validazione
| Controllo | Esito | Data |
|---|---|---|
| Validatore ricetta | superato | 2026-11-19 |
| `hyperframes check` | 0 errori | 2026-11-19 |
| 9 fotogrammi per motore (0, 8, 14, 20, 31, 45, 62, 68, 79), SSIM ≥ 0,9974 | superato | 2026-11-19 |
| Render video | non eseguito (serve approvazione) | — |

Anteprima: [foglio.jpg](previews/parola-sottolineata/foglio.jpg) (sopra Remotion, sotto HyperFrames).

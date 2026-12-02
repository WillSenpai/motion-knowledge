---
id: knowledge-aree-sicure-e-adattamento-formati
slug: aree-sicure-e-adattamento-formati
name: "Aree sicure per formato e adattamento 16:9 → 9:16"
category: knowledge
type: knowledge
keywords: ["area sicura","aree sicure","margini di sicurezza","title safe","safe area","9:16","16:9","1:1","4:5","reel","tiktok","interfaccia piattaforma","verticale","orizzontale","ritaglio","riadattare","punto focale","regola dei terzi"]
related: ["clean-composition-layout", "text-placement-balance", "parallasse-profondita-z-dei-livelli", "sequenza-e-gerarchia-nel-tempo"]
source: "iart-ai/motion-design-skills, skill shot-composition (MIT), letta il 02/12/2026"
updated: 2026-12-02
---
# Aree sicure per formato e adattamento 16:9 → 9:16

## Ricerca · quanto margine lasciare nei reel verticali perché l'interfaccia non copra i testi, come passare da orizzontale a verticale

## Regola
Testi, loghi, volti e inviti all'azione stanno dentro l'area sicura del formato:

| Formato | Uso | Margine sicuro |
|---|---|---|
| 16:9 | YouTube, web, LIM a scuola | circa 5% per lato (10% nella tradizione broadcast) |
| 9:16 | Reel, TikTok, Storie | sopra 12-14%, **sotto 18-20%**, lati circa 6% (l'interfaccia copre sopra e sotto) |
| 1:1 | post nel feed | 6-8% per lato |
| 4:5 | feed verticale | lati 6%, sopra e sotto 8% |

In 1080 × 1920: testo critico tra y ≈ 250 e y ≈ 1550, x tra 65 e 1015.

- **Un solo punto focale** su un punto di forza dei terzi (33% / 67%), salvo simmetria voluta. Gerarchia: dimensione > contrasto > colore > posizione.
- **Da 16:9 a 9:16 si riorganizza, non si ritaglia:** si progetta il 16:9 con il soggetto nella fascia centrale, poi in verticale si impilano gli elementi che erano affiancati (titolo sopra, immagine al centro, didascalie sotto, dentro i margini).
- **Una sola mossa di camera per battuta** (spinta, panoramica, inseguimento o parallasse), con ease-in-out: mosse combinate sembrano caotiche.
- **Direzione di ingresso:** ciò che è nuovo entra da destra o dal basso; ciò che torna indietro esce invertendo l'ingresso, dal bordo più vicino.
- **Profondità:** sfondo 0,1-0,3x (ambiente, basso contrasto), piano medio 0,5-0,7x, primo piano 1,0-1,5x (il movimento che l'occhio segue).

## Nel sistema
- Controllo: `npx hyperframes check` segnala sovrapposizioni e testi piccoli; per i margini, fotogrammi di prova con un riquadro guida dell'area sicura sovrapposto (solo in anteprima, mai nel render).
- Elmer 9:16 (dopo la bozza 16:9): tavola in alto sotto il 12% superiore, striscia CAA sopra il 20% inferiore.

## Collegamenti
### RELATED_TO
- [[clean-composition-layout]]
- [[text-placement-balance]]
- [[parallasse-profondita-z-dei-livelli]]
- [[sequenza-e-gerarchia-nel-tempo]]

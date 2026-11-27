---
id: motion-097
slug: spotlight-ombre-proiettate
name: Spotlight Ombre Proiettate
category: 3d
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 3 video (voce di catalogo «spotlight-ombre-proiettate»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: prototyped
status_hyperframes: prototyped
requires:
  - easing-curves
  - masking
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["spotlight","con","ombre","proiettate"]
tags: [motion-design, after-effects-inspired, 3d]
generated_by: genera-note
updated: 2026-11-27
---
# Spotlight Ombre Proiettate

## Ricerca · spotlight con ombre proiettate

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-097`, categoria 3d. Approssimazione 2D di una luce spot con cono stretto che illumina il testo mentre una griglia di lamelle (persiane) proietta ombre nette sul testo e sulla parete: il cono si stringe dal pieno quadro, fuori dal cono la scena è scura, dentro il cono le lamelle sono visibili con scurezza e diffusione regolabili e, orizzontali o verticali, scorrono lentamente come il corner della griglia trascinato. Una seconda luce colora la parete.

## 2. Obiettivo visivo
Una luce spot con cono stretto illumina la scena da una direzione; una seconda luce duplicata illumina lo sfondo. Una griglia 3D di linee (persiane) proietta ombre sul testo: con diffusione 0 le ombre sono nette, la darkness le scurisce, e il corner della griglia cambia lamelle da orizzontali a verticali.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Scena tutta illuminata con le lamelle d'ombra su tutto il quadro.
- Fine: Cono stretto al centro: fuori è scuro, dentro il testo porta le ombre nette delle lamelle.

## 5. Riferimenti e provenienza
- Steal that Viral 3D Editing Technique (bart-vfx) — https://www.youtube.com/watch?v=490urb9DaxU&t=729s (12:09–14:04)
- Crispy Editing Style You Need. (bart-vfx) — https://www.youtube.com/watch?v=GlARDZv3ZAI&t=413s (6:53–7:43)
- How To Make Trendy 3D Shadows (bart-vfx) — https://www.youtube.com/watch?v=KYsaHAj3LAo&t=84s (1:24–3:53)

In After Effects (dalla fonte):
- Nuova luce (spot) con preset copiato dal video, poi spostata in alto e rivolta verso la carta
- Doppio clic per cambiare il cone angle e ottenere il cono stretto
- Seconda luce con intensità aumentata e una terza che colpisce la banconota in transizione
- Disattivare Accepts Lights (trascritto "accepts slides") sui due livelli banconota selezionati: il parlato non chiarisce il criterio esatto, quindi va verificato
- Nuova luce (Light) con impostazioni copiate, cambiare l'intensita
- Duplicare la luce e spostarla verso lo sfondo, a destra e piu in alto
- Regolare l'orientamento nella seconda vista
- Solido blu chiamato blinds, in 3D, rotazione Y a 90
- Effetto Generate, Grid, solo linee orizzontali con corner trascinato
- Nuova Spotlight con Cast Shadows attivato

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `scena` (group, dentro `frame`)
- `parete` (shape, dentro `scena`)
- `testo` (text, dentro `scena`)
- `ombre` (shape, dentro `scena`)
- `persiane` (shape, dentro `ombre`)
- `buio` (shape, dentro `scena`)

## 7. Principio di animazione
Una luce spot con cono stretto illumina la scena da una direzione; una seconda luce duplicata illumina lo sfondo. Una griglia 3D di linee (persiane) proietta ombre sul testo: con diffusione 0 le ombre sono nette, la darkness le scurisce, e il corner della griglia cambia lamelle da orizzontali a verticali.

## 8. Scomposizione temporale
Default: 36 fotogrammi a 30 fps (0-35).

## 9. Keyframe e trasformazioni
- `buio.maskInv`: t=`0` → [`50`, `45`, `160`, `160`, `sfumaturaCono`]; t=`1` → [`50`, `45`, `cono`, `cono`, `sfumaturaCono`] (`easing`)
- `ombre.mask`: t=`0` → [`50`, `45`, `160`, `160`, `sfumaturaCono`]; t=`1` → [`50`, `45`, `cono`, `cono`, `sfumaturaCono`] (`easing`)
- `persiane.translate`: t=`0` → [`0`, `0`]; t=`1` → `lamelle` (per opzione) (`easing`)

## 10. Curve di easing
- `easing`: power2.inOut (alternative: power3.inOut, expo.out) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `text` | string | "LUCE" | Testo |
| `durationInFrames` | integer | 36 | Durata (fotogrammi) |
| `easing` | easing | "power2.inOut" | Easing |
| `cono` | number | 42 | Larghezza finale del cono (% del quadro; il raggio verticale è il 70%) |
| `sfumaturaCono` | number | 35 | Sfumatura del bordo del cono (%) |
| `buio` | number | 0.88 | Oscurità fuori dal cono (0-1) |
| `lamelle` | enum | "orizzontali" | Orientamento delle lamelle (Grid: corner a linee orizzontali o verticali) |
| `spessoreLamella` | number | 44 | Spessore dell'ombra di ogni lamella (px) |
| `passoLamelle` | number | 88 | Passo delle lamelle (px) |
| `scurezza` | number | 0.2 | Scurezza delle ombre (Shadow Darkness 20% = 0,2) |
| `diffusione` | number | 0 | Diffusione dell'ombra (px; 0 = ombre nette) |
| `spostamento` | number | 120 | Scorrimento delle lamelle durante l'animazione (px) |
| `coloreParete` | color | "#1d2433" | Colore della parete |
| `coloreLuceSfondo` | color | "#5d6b82" | Colore della seconda luce sulla parete |
| `color` | color | "#f4efe6" | Colore del testo |
| `fontFamily` | string | "Arial Black" | Font |
| `fontSize` | number | 230 | Dimensione (px) |
| `background` | color | "#05060a" | Sfondo |

## 13. Limitazioni tecniche
- APPROSSIMAZIONE 2D: gli adapter non hanno luci, ombre proiettate né 3D reale (niente WebGL/three.js). Il cono è una maschera ellittica sfumata che stringe la luce (maskInv sul buio); le ombre sono una trama repeating-linear-gradient mascherata dallo stesso cono. Non c'è calcolo di ombra dal solido «blinds» con rotazione Y 90 né cast shadows reale.
- Valori di Bart non convertibili: cone angle 140° e intensity 100% non hanno equivalente diretto (qui: larghezza del cono in % e oscurità fuori dal cono); Shadow Diffusion 0 → ombre nette (diffusione 0 px); Shadow Darkness 20% → scurezza 0,2 (altri tutorial usano 100%: più forte). Spessore e passo delle lamelle stimati.
- Il corner della griglia che passa da lamelle orizzontali a verticali è l'enum lamelle; il corner trascinato è approssimato da uno scorrimento delle lamelle (spostamento px). La seconda luce sulla parete è un gradiente radiale fisso, non una luce.
- «Accepts Lights» (disattivato sui livelli banconota) e la terza luce in transizione non sono modellati; il parlato non ne chiarisce il criterio.
- persiane è più grande del quadro (300 px per lato) per non lasciare bordi liberi quando scorre; il mask di ombre è nelle coordinate del quadro.
- parete ha zIndex -1; ombre e buio sono sopra il testo per scurirlo.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `spotlight-ombre-proiettate`, `spotlight-ombre-proiettate--morbide-orizzontali`, `spotlight-ombre-proiettate--verticali-nette-scure`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/spotlight-ombre-proiettate/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/spotlight-ombre-proiettate/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
- [[masking]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto default](../library/techniques/spotlight-ombre-proiettate/previews/default/confronto.json)
- [confronto morbide-orizzontali](../library/techniques/spotlight-ombre-proiettate/previews/morbide-orizzontali/confronto.json)
- [confronto verticali-nette-scure](../library/techniques/spotlight-ombre-proiettate/previews/verticali-nette-scure/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9907 · 7 fotogrammi diversi |
| Estetica | fogli guardati | sì (Foglio del caso principale guardato (22/11): effetto visibile e coerente nei due motori) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [default](../library/techniques/spotlight-ombre-proiettate/previews/default/foglio.jpg) · [morbide-orizzontali](../library/techniques/spotlight-ombre-proiettate/previews/morbide-orizzontali/foglio.jpg) · [verticali-nette-scure](../library/techniques/spotlight-ombre-proiettate/previews/verticali-nette-scure/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

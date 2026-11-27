---
id: motion-176
slug: bordo-hover-gradiente-glow
name: Bordo che si accende al passaggio del puntatore
category: ui
difficulty: intermediate
version: 1.0.0
source_type: tutorial-reconstruction
source_reference: "bart-vfx: 1 video (voce di catalogo «bordo-hover-gradiente-glow»)"
source_license: tecnica ricostruita da tutorial; nessun materiale dei video incluso
status_remotion: implemented
status_hyperframes: implemented
requires:
  - easing-curves
related: []
composable_with: []
alternative_to: []
derived_from: []
replaced_by: []
keywords: ["bordo","che","accende","passaggio","del","puntatore","hover","gradiente","glow"]
tags: [motion-design, after-effects-inspired, ui]
generated_by: genera-note
updated: 2026-11-27
---
# Bordo che si accende al passaggio del puntatore

## Ricerca · bordo che accende passaggio del puntatore hover gradiente glow

> Nota generata da `scripts/genera-note.mjs` (spec + fonte.json). Per scriverla a mano, togli `generated_by` dal frontmatter.

## 1. Identità della tecnica
`motion-176`, categoria ui. Hover su una cornice UI: un duplicato dello stroke, largo 3 px, con gradiente lineare (chiaro a sinistra, arancio al centro, colore di partenza a destra) e un glow (Deep Glow) compare sopra il bordo a riposo e lo accende lungo i lati. Il duplicato entra in dissolvenza mentre il glow cresce da 0.

## 2. Obiettivo visivo
Un duplicato dello stroke con larghezza 3 e gradiente lineare (chiaro a sinistra, arancio al centro) con glow si accende lungo i lati della cornice quando il cursore passa.

## 3. Contesto di utilizzo
Vedi la fonte: usare sul cue della voce, con una ragione narrativa (AGENTS.md, motion-doctrine).

## 4. Risultato atteso
- Inizio: Fase in: solo lo stroke a riposo, il duplicato luminoso è invisibile e senza glow.
- Fine: Fase in: stroke con gradiente chiaro-arancio acceso sopra il bordo, con glow del raggio e intensità scelti.

## 5. Riferimenti e provenienza
- How to make Viral SAAS Editing Style (bart-vfx) — https://www.youtube.com/watch?v=-vOouetMTno&t=231s (3:51–4:56)

In After Effects (dalla fonte):
- Duplicare lo stroke e impostare stroke width 3
- Gradiente lineare sullo stroke: sinistra chiara, centro arancio, destra come il colore iniziale
- Trascinare i punti del gradiente per cambiare la direzione
- Aggiungere glow, con il plugin Deep Glow (alternativa: Glow standard)
- Disattivare la visibilità del livello quando non serve, per risparmiare risorse

## 6. Elementi grafici coinvolti
- `frame` (frame)
- `cornice` (shape, dentro `frame`)
- `bordoLuce` (shape, dentro `frame`)

## 7. Principio di animazione
Un duplicato dello stroke con larghezza 3 e gradiente lineare (chiaro a sinistra, arancio al centro) con glow si accende lungo i lati della cornice quando il cursore passa.

## 8. Scomposizione temporale
Default: 24 fotogrammi a 30 fps (0-23).

## 9. Keyframe e trasformazioni
- `bordoLuce.opacity`: t=`0` → `0`; t=`1` → `1` (`easing`)
- `bordoLuce.shadow`: t=`0` → [`0`, `0`, `raggioGlow`, `0`]; t=`1` → [`0`, `0`, `raggioGlow`, `intensitaGlow`] (`easing`)

## 10. Curve di easing
- `easing`: expo.out (alternative: power4.out, power2.inOut)
- `easingUscita`: power3.in (alternative: power4.in, expo.in) Vedi [[easing-curves]].

## 11. Dipendenze
Runtime della libreria.

## 12. Parametri modificabili
| Parametro | Tipo | Default | Descrizione |
|---|---|---|---|
| `durationInFrames` | integer | 24 | Durata (fotogrammi) |
| `fase` | enum | "in" | Fase: il puntatore entra (in) o esce (out) |
| `easing` | easing | "expo.out" | Easing dell'accensione |
| `easingUscita` | easing | "power3.in" | Easing dello spegnimento (fase out) |
| `angolo` | number | 90 | Direzione del gradiente (°; 90 = da sinistra a destra) |
| `spessoreHover` | number | 3 | Spessore dello stroke del duplicato (px) |
| `spessoreRiposo` | number | 2 | Spessore dello stroke a riposo (px) |
| `raggioGlow` | number | 28 | Raggio del glow (px) |
| `intensitaGlow` | number | 0.8 | Intensità del glow (0-1) |
| `coloreGlow` | color | "#ff8a2b" | Colore del glow |
| `coloreChiaro` | color | "#fff1de" | Gradiente: lato chiaro |
| `coloreArancio` | color | "#ff8a2b" | Gradiente: centro |
| `coloreBordo` | color | "#6b5646" | Colore dello stroke a riposo (e lato destro del gradiente) |
| `riempimento` | color | "#1c1511" | Colore dell'interno della cornice |
| `larghezza` | number | 820 | Larghezza della cornice (px) |
| `altezza` | number | 420 | Altezza della cornice (px) |
| `raggio` | number | 40 | Raggio degli angoli (px) |
| `background` | color | "#0b0909" | Sfondo |

## 13. Limitazioni tecniche
- Il gradiente sta solo sul bordo: sotto c'è un riempimento in padding-box dello stesso colore dell'interno (background-clip padding-box + border-box), come in light-sweep-bordo. Il duplicato copre la cornice a riposo.
- Il glow è un drop-shadow con offset 0 (approssimazione di Deep Glow, plugin a pagamento; l'alternativa nel video è il Glow standard).
- Il glow segue il rettangolo intero (anche gli angoli arrotondati): non è limitato ai soli lati come nel video.
- L'accensione «lungo i lati» al passaggio del cursore non è sincronizzata con la posizione del puntatore: si accende tutto insieme. Per vedere l'hover usare in/out con pointer-cursor-move.
- Valori di Bart: stroke width 3, gradiente chiaro a sinistra, arancio al centro, colore iniziale a destra. Raggio e intensità del glow, colori, dimensioni della cornice e spessore a riposo (2 px) sono stimati.
- La visibilità spenta a riposo (per risparmiare risorse) coincide con opacità 0 allo stato iniziale.

## 14. Implementazione Remotion
[MotionSpecComposition.tsx](../runtimes/remotion/MotionSpecComposition.tsx), composizioni `bordo-hover-gradiente-glow`, `bordo-hover-gradiente-glow--blu-diagonale`, `bordo-hover-gradiente-glow--uscita`.

## 15. Implementazione HyperFrames
[gsap-adapter.mjs](../runtimes/hyperframes/gsap-adapter.mjs), progetto in `library/techniques/bordo-hover-gradiente-glow/hyperframes/`. Specifica: [motion-spec.json](../library/techniques/bordo-hover-gradiente-glow/motion-spec.json).

## 16. Relazioni
### REQUIRES
- [[easing-curves]]
### IMPLEMENTED_IN
- Remotion, HyperFrames
### VALIDATED_BY
- [libreria.test.mjs](../tests/libreria.test.mjs)
- [confronto blu-diagonale](../library/techniques/bordo-hover-gradiente-glow/previews/blu-diagonale/confronto.json)
- [confronto default](../library/techniques/bordo-hover-gradiente-glow/previews/default/confronto.json)
- [confronto uscita](../library/techniques/bordo-hover-gradiente-glow/previews/uscita/confronto.json)

## 17. Esempi di composizione
Nessuna ricetta ancora.

## 18. Test e validazione
| Livello | Controllo | Esito |
|---|---|---|
| Specifica | schema, semantica, checks dichiarati, 2 casi di prova | vedi `aggiorna.mjs` |
| Fotogrammi | 3 casi × 5 fotogrammi per motore | SSIM minimo 0.9983 · tutti uguali (SSIM ≥ 0,995 o PSNR ≥ 45 dB) |
| Estetica | fogli guardati | no (solo controlli automatici) |
| Video | render | non eseguito (serve approvazione) |

Anteprime: [blu-diagonale](../library/techniques/bordo-hover-gradiente-glow/previews/blu-diagonale/foglio.jpg) · [default](../library/techniques/bordo-hover-gradiente-glow/previews/default/foglio.jpg) · [uscita](../library/techniques/bordo-hover-gradiente-glow/previews/uscita/foglio.jpg)

## 19. Problemi noti
- Nessuno rilevato.

## 20. Versione e cronologia
| Versione | Data | Modifica |
|---|---|---|
| 1.0.0 | 2026-11-27 | Prima versione |

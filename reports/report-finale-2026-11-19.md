# Motion Design Knowledge System: report finale (19 novembre 2026)

## A. Audit dell'ambiente
Inventario completo: [audit-fase-0-2026-11-19.md](audit-fase-0-2026-11-19.md). Decisioni prese:

| Risorsa | Stato iniziale | Decisione |
|---|---|---|
| Node 24.22, Python 3.15, uv 0.13.7, Git 2.53, FFmpeg 9.0.2 | PRESENT_AND_WORKING | riusati |
| Remotion 4.0.542 (locale) | PRESENT_AND_WORKING | riusato, nessuna nuova copia del runtime |
| HyperFrames 0.9.34 + GSAP 3.15.1 (locali) | PRESENT_AND_WORKING | riusati; GSAP copiato nei progetti generati come fanno i preset esistenti |
| Skill `remotion-best-practices`, `hyperframes*`, `motion-design`, `kinetic-typography`, `motion-doctrine`, `cut-the-curve`, `eyes` | PRESENT_AND_WORKING | richiamate dalla skill nuova, non duplicate |
| 13 skill ufficiali Remotion (`remotion-markup`, `remotion-render`, …) | OPTIONAL | **non installate**: `remotion-best-practices` copre già timing, animazioni di testo e transizioni |
| Graphify | PRESENT_NEEDS_CONFIGURATION (venv rotto, `.exe` bloccato) | reinstallato con Python 3.12 gestito da uv (opzione A); invocato via Python |
| Vault Obsidian (`Test Graphify`) | conflitto di tema | spostato in `motion-knowledge/`, note Codex rimosse (backup) |
| TypeScript | MISSING | **non installato**: Remotion compila con esbuild; controllo dei tipi non eseguito |
| Preset `produzione/preset-motion/` (5) | PRESENT_AND_WORKING | registrati come voci di riferimento, codice non copiato |

## B. Architettura
```
Nota Obsidian (techniques/<slug>.md) ── frontmatter (stati, relazioni tipizzate) ──► index.json ─┐
        │ titoli «Ricerca ·», ### TIPO + [[link]], link al codice                                  ├─► cerca.mjs (SEARCH)
        └──────────────────────────────► graphify update (AST, gratuito) ► graph.json ────────────┘
MotionSpec (library/techniques/<slug>/motion-spec.json) ── valida.mjs + tests
        └► runtimes/shared/motionspec.mjs + easing.mjs  (unica matematica)
              ├─► runtimes/remotion  (campiona a ogni fotogramma)        ─► remotion still ─┐
              └─► runtimes/hyperframes/gsap-adapter.mjs (tween GSAP)     ─► build-hyperframes ► hyperframes check/snapshot ─┤
                                                                                          anteprime.mjs ► foglio.jpg + SSIM ◄┘
Ricette (recipes/*.recipe.json): livelli × segmenti di tecniche esistenti, nessun codice nuovo.
Orchestrazione: skill motion-knowledge-system (LEARN / SEARCH / COMPOSE / IMPROVE) + CLAUDE.md + AGENTS.md.
```
Interfaccia per un futuro orchestratore: soli file e comandi, nessun server.
- **Cercare** le tecniche: `cerca.mjs --json`.
- **Metadati**: `index.json`.
- **Spec**: il percorso è in `index.json`.
- **Generare una scena**: `.recipe.json`.
- **Anteprima**: `anteprime.mjs`.
- **Validare**: `aggiorna.mjs`.
- **Registrare una tecnica nuova**: procedura LEARN.

## C-K. Consegne
| Consegna | Dove |
|---|---|
| C. Vault | `motion-knowledge/` (README, HOW_TO_USE, `techniques/`, `knowledge/`, `recipes/`, `templates/tecnica.md`) |
| D. Skill | `.claude/skills/motion-knowledge-system/` (SKILL.md + 7 riferimenti), copia in `.agents/skills/` |
| E. Schema e validatore | `schema/motionspec.schema.json`, `scripts/valida.mjs` |
| F. Adapter | `runtimes/remotion/`, `runtimes/hyperframes/gsap-adapter.mjs`, `scripts/build-hyperframes.mjs` |
| G. Graphify | `motion-knowledge/graphify-out/graph.json` (circa 480 nodi), `.graphifyignore`, `strumenti/graphify.cmd` |
| H. Libreria | `masked-text-reveal` (motion-001), `character-stagger` (motion-002), 5 preset di riferimento (motion-101..105) |
| I. Ricetta | `recipes/titolo-maschera-stagger-uscita` (recipe-001) |
| J. QA | sezione sotto |
| K. Guida | `HOW_TO_USE.md` |

## J. Test (FASE 16)

**Test 1: tecnica completa.** Superato.
- `masked-text-reveal` ha nota, spec, implementazione Remotion e HyperFrames, anteprime, test, metadati, relazioni e grafo.
- La domanda «Trova un'animazione di testo che utilizza una maschera e un easing in uscita» restituisce `masked-text-reveal` al primo posto, con spec, composizioni, progetto HyperFrames, test e anteprime. La trovano sia Graphify da solo sia l'indice da solo.

**Test 2: variante senza riscrivere il codice.** Superato.
- `tests/variante.params.json` cambia durata (30→18), direzione (up→left), distanza (110→140%), testo e easing (`cubic-bezier(0.16, 1, 0.3, 1)`).
- Nessuna riga di codice nuova: la variante è una composizione Remotion registrata da sola e un progetto HyperFrames generato.

**Test 3: composizione.** Superato.
- `character-stagger` è stato creato in versione minima e validato.
- La ricetta unisce reveal a maschera, stagger delle lettere e uscita (`phase: out` delle stesse tecniche).

**Test 4: confronto tra motori.** Fotogrammi identici negli istanti; differenze di pixel minime.

| Composizione | Fotogrammi | Quali | SSIM minimo |
|---|---|---|---|
| `character-stagger` | 5 | 0, 3, 7, 12, 23 | 0,9991 |
| `character-stagger--uscita` | 5 | 0, 2, 4, 7, 13 | 0,9988 |
| `masked-text-reveal` | 5 | 0, 4, 9, 15, 29 | 0,9976 |
| `masked-text-reveal--discendenti` | 5 | 0, 4, 9, 15, 29 | 1,0000 |
| `masked-text-reveal--uscita` | 5 | 0, 2, 4, 7, 13 | 0,9978 |
| `masked-text-reveal--variante` | 5 | 0, 3, 5, 9, 17 | 0,9995 |
| `recipe--titolo-maschera-stagger-uscita` | 8 | 0, 8, 16, 23, 40, 66, 72, 79 | 0,9968 |

**Durata.** Tecnica da 1 s = 30 fotogrammi (0-29) in entrambi i motori: Remotion `durationInFrames = 30`, HyperFrames `data-duration = 1`. Una prima versione usava 31 fotogrammi (1,033 s); corretta adottando la convenzione di After Effects (`t = 1` sull'ultimo fotogramma).

**Taglio indesiderato: difetto trovato e corretto.**
- Il caso `discendenti` («gjpqy Àg») mostrava i discendenti tagliati a riposo, in entrambi i motori.
- Causa: il padding in `em` della maschera era calcolato sul font-size ereditato (16 px), non su quello del testo.
- Correzione (v1.0.1): `fontSize` anche sulla maschera, padding 0,1 em, interlinea 1,25. Riverificato sull'ultimo fotogramma di entrambi i motori.
- Gli esempi in maiuscolo non lo avrebbero mai mostrato.

- Durata, timing e posizioni coincidono, perché la matematica è condivisa: easing passati a GSAP come funzioni, keyframe in fotogrammi interi.
- Gli scarti (SSIM < 1) stanno nell'antialiasing dei bordi del testo. Non ho trovato scarti di posizione a vista sui fogli.
- Font: Arial Black, di sistema, uguale nei due motori. Non ho verificato font web.

### Altri controlli
| Controllo | Esito |
|---|---|
| `node --test tests/libreria.test.mjs` | 12/12 |
| `valida.mjs` (schema, semantica, checks, requires) | 2 spec + 1 ricetta ok |
| `hyperframes check` (tecnica e ricetta) | ok, 0 errori di lint, runtime, layout, motion e contrasto. Info: testo fuori maschera durante l'entrata, voluto. Avvisi craft: «primo fotogramma vuoto», «riga finale breve» |
| `verifica-recupero.mjs` | 6/6 domande scritte con il lessico delle note |
| Parafrasi senza parole chiave (misura, non bloccante) | **1/3**: «parola che sale da sotto un bordo invisibile» e «scritta che compare una lettera alla volta» non trovano la tecnica giusta. La ricerca è per parole e non ha semantica (Graphify senza LLM). La skill chiede a Claude di riformulare in termini tecnici; con «testo maschera reveal entrata» e «lettere stagger sequenza» le due tecniche escono prime |
| `strumenti\graphify.cmd` da PowerShell con apostrofo | ok, dopo aver corretto il fine riga (CRLF) |
| `build-index.mjs` (coerenza tra frontmatter e link, id unici) | 0 avvisi |

### Render video (dopo l'approvazione di William, revisione v1)
- Remotion: 80 fotogrammi, 30 fps, 2,667 s, conforme.
- HyperFrames: il primo render aveva 81 fotogrammi, perché il generatore arrotondava `data-duration` a 2,6667 s. Corretto il generatore e rifatto il render con un secondo consenso: 80 fotogrammi, conforme.
- SSIM tra i due MP4, fotogramma per fotogramma: media 0,9939, minimo 0,9928.
- Pacchetto e consensi: `produzione/motion-knowledge-ricetta-revisione-v1/`.
- Durante il controllo è emerso un errore dello storyboard: le fini di visibilità erano un fotogramma troppo tardi. Corretto e annotato.
- Stati: `masked-text-reveal`, `character-stagger` e recipe-001 sono `validated` in entrambi i motori.

### Prova in una sessione nuova (superata)
`claude -p "Trova un'animazione di testo che utilizza una maschera e un easing in uscita…"`, lanciato dalla radice del workspace senza il contesto di questa conversazione, ha usato la ricerca. Ha risposto con `motion-001`, gli stati per motore, la variante di uscita con i suoi parametri, i file, la ricetta come alternativa e i limiti. È la misura di successo della FASE 16: la tecnica si recupera in una sessione successiva.

### Non eseguito
- Visione del movimento a velocità reale: ho guardato solo la sequenza completa dei fotogrammi su un foglio. Il giudizio finale su fluidità e ritmo spetta a William.
- Controllo dei tipi TypeScript: `typescript` non è installato.
- Estrazione semantica di Graphify con LLM: non attivata per costi e privacy.
- Font diversi da Arial Black.

## L. Report

**Riutilizzato:** Node, Remotion, HyperFrames, GSAP, FFmpeg, skill motion e HyperFrames, `eyes`, preset esistenti, vault Obsidian (spostato), configurazione Obsidian (aggiornata).

**Configurato:**
- Graphify (reinstallato, wrapper `.cmd`, `.graphifyignore`, flag `--no-doc-demotion`);
- Obsidian (`obsidian.json` punta al nuovo percorso; filtri, template e colori del grafo).

**Nuovo:**
- motore condiviso;
- adapter Remotion e HyperFrames;
- schema, validatore, indice, ricerca, anteprime e generatore HyperFrames;
- test, skill, note, ricetta, `CLAUDE.md` del workspace e sezione in `AGENTS.md`.

**Installato:** solo Graphify (reinstallazione), insieme a un Python 3.12 gestito da uv.

**Evitato:**
- 13 skill Remotion;
- TypeScript;
- zod/ajv (validatore senza dipendenze);
- plugin di Obsidian;
- watcher e hook di Graphify;
- server.

**Costi:** nessuno. Graphify è usato solo in modalità AST, nessuna API a pagamento.

### Limitazioni
- Gli adapter supportano gli elementi `frame`, `mask`, `text`, `text-split` e le proprietà `translate`, `opacity`, `scale`, `rotate`, `blur`. Forme, SVG, canvas e three.js richiedono un'estensione di entrambi gli adapter.
- **Graphify:**
  - legge solo titoli, link e simboli, non il frontmatter e non il corpo del testo;
  - le relazioni tipizzate esistono solo in `index.json`;
  - i link verso file fuori dal vault (preset in `produzione/`) non entrano nel grafo.
- I preset esistenti non hanno MotionSpec né versione Remotion.

**Problema riscontrato e risolto:** in modalità `query`, Graphify declassa `.md` e `.json` a favore del codice. La tecnica giusta non compariva tra i nodi iniziali; con `--no-doc-demotion` sì.

### Miglioramenti futuri
- Portare in MotionSpec i preset più usati (`testo-scorrimento-sfocatura` è il candidato più semplice: traslazione e sfocatura).
- Elementi `shape` e SVG negli adapter.
- Una maschera per lettera in `character-stagger`.
- Versionamento git del vault.
- Dopo l'approvazione: render video della ricetta e passaggio a `validated`.

## Aggiornamento (19/11/2026, sera): TypeScript, git, forme e SVG

**Controllo TypeScript**
- Installati `typescript@7.0.2` e `@types/react@19` come devDependencies **locali** del workspace, su richiesta di William. Il runtime dei video non cambia.
- `tsconfig.json` del vault, `strict`, sui `.tsx` di Remotion e sui moduli condivisi: 0 errori.
- `checkJs` su moduli, adapter, script e test: un solo errore, nei tipi delle tuple di `aggiorna.mjs` e non a runtime; corretto. Esito finale: 0 errori.
- Il controllo `strict` è un passo di `aggiorna.mjs`.

**Git**
- Repository locale in `motion-knowledge/`, ramo `main`, nessun remoto.
- `.gitignore` esclude i file generati (`build/`, `graphify-out/`, progetti HyperFrames, PNG delle anteprime, workspace di Obsidian).
- `.gitattributes` fissa il fine riga a LF.

**Forme e SVG nei due adapter**
- Elementi nuovi: `shape` (div), `svg`, `path` con `attrs`.
- Proprietà nuova `trim` (Trim Paths).
- Riferimenti `{param, map}` per scegliere valori da un enum.
- Nuove regole del validatore:
  - `map` complete;
  - su un `path` solo `trim` e `opacity`;
  - un solo sotto-tracciato per i path con trim.

**Tecniche e ricette nuove**
- `trim-path-draw` (motion-003): quattro forme, disegna e cancella.
- `shape-pop` (motion-004): tre forme, molla.
- Ricetta `parola-sottolineata` (recipe-002).

**Esiti**
- 9 casi × 5 fotogrammi per motore, più la ricetta: SSIM tra i motori ≥ 0,9974.
- `hyperframes check`: 0 errori.
- Test e recupero: 9/9 domande.

**Difetti trovati con le anteprime e corretti**
1. Il tratteggio SVG riparte a ogni sotto-tracciato: la freccia si disegnava in pezzi simultanei. Ora è un tracciato unico e il validatore lo impone.
2. In HyperFrames il tween CSS di `strokeDashoffset` non applicava l'offset: la cancellazione partiva dalla fine. Lo SSIM era comunque 0,9979. Ora si interpolano gli attributi SVG.

**Misura onesta delle parafrasi:** 0/3 (prima 1/3). La nuova ricetta condivide «parola» ed «enfasi» con la domanda sui raggi. Non ho ritoccato le parole chiave per far tornare il numero.

**Non coperto:** canvas, three.js e WebGL negli adapter. I preset 3D restano moduli HyperFrames in `produzione/preset-motion/`. Nessun video delle tecniche nuove: serve un'approvazione dedicata.

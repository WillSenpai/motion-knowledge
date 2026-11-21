# Come usare Motion Design Knowledge

Tutti i comandi si lanciano dalla radice del workspace `C:\Users\William Casotto\AI Video Editor`.

## 1. Aprire il vault in Obsidian
Obsidian → *Apri cartella come vault* → `AI Video Editor\motion-knowledge` (è già registrato: era il vault di `Test Graphify`, spostato qui il 19/11/2026). Parti da `README.md`. Vista grafo: tecniche, conoscenza e ricette hanno colori diversi. I nuovi file vanno in `techniques/`; il template si inserisce con *Templates: Insert template* → `tecnica`.

## 2. Avviare Claude Code nel posto giusto
Apri il terminale in `AI Video Editor` e lancia `claude`. Il `CLAUDE.md` del workspace e la skill `motion-knowledge-system` (in `.claude/skills/`) vengono caricati da soli.

## 3. Usare la skill
Non serve nominarla: si attiva per richieste di animazione. Per forzarla scrivi `/motion-knowledge-system` o «usa la libreria di motion». Ha quattro modi: LEARN, SEARCH, COMPOSE, IMPROVE (sezioni sotto).

## 4. Insegnare una tecnica nuova (LEARN)
> «Impara questa tecnica da questo tutorial: <URL o file>, minuti 2:10-4:30. Mi interessa il modo in cui il titolo si piega in prospettiva.»
> «Ecco una descrizione: un testo che si scompone in linee orizzontali che scorrono a velocità diverse. Archiviala come tecnica nuova.»

Claude analizza il video con `eyes`, controlla che la tecnica non esista già, scrive spec, nota, test e anteprime, aggiorna l'indice e verifica che la ricerca la trovi.

## 5. Cercare un'animazione (SEARCH)
```bash
node motion-knowledge/scripts/cerca.mjs "testo che entra da una maschera con easing in uscita"
node motion-knowledge/scripts/cerca.mjs "transizione tra due titoli" --motore remotion
```
Oppure chiedi: «Che animazioni di testo ho già per HyperFrames?»

## 6. Chiedere una composizione (COMPOSE)
> «Crea un titolo cinematografico che emerge da una maschera, con stagger tra le lettere, easing professionale e uscita verso la scena successiva. Formato 9:16.»

Claude cerca le tecniche, scrive una ricetta in `recipes/`, la valida e produce le anteprime.

## 7. Scegliere Remotion o HyperFrames
Dillo nella richiesta («in Remotion», «in HyperFrames»). Le tecniche con MotionSpec funzionano in entrambi.
- Remotion: `npx remotion studio motion-knowledge/runtimes/remotion/index.tsx`.
- HyperFrames: `npx hyperframes preview motion-knowledge/library/techniques/<slug>/hyperframes`. I parametri si cambiano dal pannello Variabili.

I preset in `produzione/preset-motion/` esistono solo in HyperFrames.

## 8. Vedere le anteprime
- Ogni tecnica ha `library/techniques/<slug>/previews/<caso>/foglio.jpg`: sopra Remotion, sotto HyperFrames, stessi fotogrammi. Accanto c'è `confronto.json` con la somiglianza SSIM.
- Per rigenerarle: `node motion-knowledge/scripts/anteprime.mjs <compId>`.
- Sono immagini fisse. Un video MP4 si esporta solo dopo che hai approvato lo storyboard (regola di `AGENTS.md`).

## 9. Controllare lo stato delle tecniche
Proprietà `status_remotion` e `status_hyperframes` in ogni nota (visibili nelle Proprietà di Obsidian). Il quadro completo è in `index.json`. Significato degli stati: `.claude/skills/motion-knowledge-system/references/qa.md`.

## 10. Aggiornare Graphify
```bash
node motion-knowledge/scripts/aggiorna.mjs        # include graphify update (solo AST, gratuito)
strumenti\graphify.cmd query "domanda" --graph motion-knowledge/graphify-out/graph.json --no-doc-demotion
```
`graphify.exe` è bloccato da Windows: usa sempre `strumenti\graphify.cmd` o gli script. L'estrazione semantica con un LLM (`graphify extract`) **non** è attiva, perché richiede una chiave API e ha un costo; il sistema funziona senza.

## 11. Verificare che tutto funzioni
```bash
node motion-knowledge/scripts/aggiorna.mjs --hf
```
Il riepilogo deve mostrare tutti ✓, comprese tutte le domande bloccanti della prova di recupero. Il totale cresce quando si aggiungono casi. Le parafrasi sono riportate a parte, come misura, e non bloccano.

## 12. Problemi e regressioni
- Un'animazione peggiorata: chiedi «migliora `<slug>`: al fotogramma N il testo …» (IMPROVE). Prima di cambiarla, Claude conserva le anteprime precedenti in `previews/_v<versione>/`.
- Test falliti: `node --test motion-knowledge/tests/libreria.test.mjs` indica spec e caso.
- La ricerca non trova una tecnica: migliora il titolo `## Ricerca · …` della nota (parole italiane e inglesi), poi esegui `aggiorna.mjs`.

- **Note dei preset:** le note con `generated_by: importa-preset` nel frontmatter vengono riscritte a ogni `aggiorna.mjs`. Prima di arricchirne una a mano (relazioni, commenti), cancella quella riga: da quel momento la nota è tua e non viene più toccata.
- **Ricerche con parole tue:** la ricerca confronta parole, non significati (parafrasi senza parole chiave trovate in 0-1 casi su 3). Se non trova, riformula con termini tecnici (maschera, reveal, stagger, sfocatura…): Claude lo fa da solo seguendo la skill.

## 13. Backup
- Il workspace non è un repository git. Per versionare il solo vault: `cd motion-knowledge && git init` (le cartelle `build/`, `graphify-out/`, `previews/` vanno in `.gitignore`).
- In alternativa, copia la cartella `motion-knowledge/` (piccola: niente `node_modules`).
- Copia del vault originale: `Documents\Test Graphify\Vault Obsidian.backup-2026-11-19`; copia della configurazione di Obsidian: `%APPDATA%\obsidian\obsidian.json.bak-2026-11-19`.
- `Documents\Test Graphify` (il progetto di prova di Codex) ha ancora `AGENTS.md` e `graphify-out/` che parlano della cartella `Vault Obsidian`, ora spostata. Non li ho toccati: se quel progetto non ti serve più, si può archiviare.

## 14. Aggiornare gli strumenti senza rompere nulla
- **Remotion o HyperFrames** (`package.json` del workspace):
  1. Aggiorna.
  2. Esegui `node motion-knowledge/scripts/aggiorna.mjs --hf`.
  3. Rigenera le anteprime di almeno una tecnica e confronta lo SSIM.
- **Skill HyperFrames:** `node strumenti/aggiorna-skill-hyperframes.cjs`.
- **Graphify:** `uv tool upgrade graphifyy`, poi `aggiorna.mjs`. Se `query` cambia formato, `cerca.mjs` ripiega sull'indice e lo dichiara.
- **La skill** si modifica in `.claude/skills/motion-knowledge-system/`; `aggiorna.mjs` la copia in `.agents/skills/` per Codex.

## Prompt pronti

Per le emoji Telegram e i player Lottie locali: [[telegram-emoji-lottie-pipeline]], [[lottie-deterministic-seek]], [[telegram-download-resilience]]. Le implementazioni restano nel progetto `telegram-emoji-dl`; le note riportano controlli e limiti reali, non una certificazione dell'intero catalogo.

La ricerca dà priorità alla copertura dei termini della domanda; a parità di copertura usa il punteggio combinato indice/Graphify. Evita che un titolo generico molto collegato superi una voce che risponde anche ai vincoli specifici.

- «Cerca nella libreria un'entrata di testo con maschera e dimmi stato e limiti per Remotion.»
- «Usa `masked-text-reveal` con testo "NUOVO", entrata da sinistra in 18 fotogrammi, easing `power4.out`: crea la variante e le anteprime.»
- «Componi un'apertura di 3 secondi con due righe, la seconda lettera per lettera, uscita verso l'alto. Archiviala come ricetta.»
- «Impara dal video <URL>, minuti 1:55-3:45, l'effetto dei raggi attorno alla parola, e confrontalo con il preset `testo-burst-pop` prima di crearne uno nuovo.»
- «Migliora `character-stagger`: aggiungi una versione con maschera per ogni lettera, senza rompere i test esistenti.»

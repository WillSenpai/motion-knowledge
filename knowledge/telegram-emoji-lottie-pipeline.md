---
id: knowledge-telegram-emoji-lottie-pipeline
slug: telegram-emoji-lottie-pipeline
name: "Emoji animate Telegram: catalogo TGS e Lottie JSON"
category: asset-pipeline
type: knowledge
version: 1.0.0
source_type: local-implementation
status_remotion: prototyped
status_hyperframes: prototyped
requires: ["lottie-deterministic-seek", "telegram-download-resilience"]
related: ["reusable-asset-templates", "render-quality-settings"]
keywords: ["Telegram", "emoji animate", "scaricare", "catalogo", "TGS", "Lottie", "JSON", "Remotion", "HyperFrames", "manifest", "vettoriale"]
tags: [telegram, lottie, asset-pipeline, local-assets]
updated: 2026-11-22
---
# Emoji animate Telegram: catalogo TGS e Lottie JSON

## Ricerca · scaricare tutte le emoji animate Telegram catalogo TGS Lottie JSON vettoriale animated emojis downloader manifest Remotion HyperFrames

Procedura riutilizzabile implementata in [telegram-emoji-dl](../../telegram-emoji-dl/README.md). È un'integrazione esterna alla libreria MotionSpec: i sorgenti restano nel progetto originale. Non introdurre una MotionSpec fittizia per rappresentare un player Lottie, che gli adapter condivisi non supportano ancora come elemento nativo.

## Funzioni disponibili

- Downloader Python Telethon per `InputStickerSetAnimatedEmoji()` e `InputStickerSetAnimatedEmojiAnimations()`, con sessione locale e accesso personale esplicito.
- Nomi emoji sanificati per Windows, indice originale per documento, ripresa, controllo gzip/CRC e gestione di errori temporanei.
- Conversione gzip TGS → JSON, validazione di `fr`, `ip`, `op`, `w`, `h`; esclusione di asset raster o esterni.
- Manifest con file, emoji, set, fps, durata in frame/secondi e dimensioni. La durata è `op - ip`, senza arrotondamento silenzioso.
- Test lottie-web in Chrome headless su inizio, metà e fine; verifica pixel trasparenti, timeout ed errori per file.
- Esempi TypeScript per Remotion e HyperFrames, librerie e animazioni locali, seek controllato e test su immagini.
- Storyboard versionato, hash di contenuti e parametri export, approvazione separata prima di ogni MP4.

## Come riusarla

Da `telegram-emoji-dl/`, con l'ambiente già installato e la sessione autorizzata:

```powershell
./.venv/Scripts/python.exe download.py
./.venv/Scripts/python.exe convert.py
npm run compat
npm run remotion:still -- --file "animated_emoji/😀.json"
npm run hyperframes:prepare -- --file "animated_emoji/😀.json"
npm run hyperframes:seek-test
npm run storyboard
```

Per lint, check, preview e confronto con il runtime HyperFrames leggere il [README operativo](../../telegram-emoji-dl/README.md). `npm run compat -- --reuse` riusa soltanto risultati con identici JSON, harness, lottie-web e versione Chrome.

Nessuna credenziale nel vault. `.env`, sessioni, originali e catalogo generato restano nel progetto e non vanno copiati o indicizzati nel grafo. Se il login serve di nuovo, il comando senza `--login` si ferma; William inserisce personalmente numero, codice ed eventuale 2FA nel terminale.

## Risultati osservati, 21 novembre 2026

| Set | Attesi dall'API | TGS validi | JSON | OK nei 3 campioni | Avvisi |
| --- | --- | --- | --- | --- | --- |
| `animated_emoji` | 599 | 598 | 598 | 597 | 1 |
| `animations` | 121 | 121 | 121 | 14 | 107 |
| Totale | 720 | 719 | 719 | 611 | 108 |

Nessun gzip corrotto, nessun asset a zero byte e nessun fallimento di caricamento/rendering nei 719 file testati. **Il catalogo non è completo:** `animated_emoji/🤚.tgs` resta indisponibile per timeout Telegram, anche con richieste da 4 KiB. Riprovarlo successivamente con il downloader, senza riscaricare i file validi.

Un `warning` indica alcuni campioni vuoti, non automaticamente un difetto. Il caso classico `✔️` è visibile al frame 0 e 119, vuoto al 59; gli effetti interattivi possono avere apparizioni e sparizioni previste. Non dichiarare questi 108 asset validati visivamente senza esaminarli. Anche un `ok` dimostra soltanto i campioni, non equivalenza con rlottie.

Fonti di verità: [compat-report.json](../../telegram-emoji-dl/compat-report.json), [verification-report.json](../../telegram-emoji-dl/verification-report.json), [stato implementazione](../../telegram-emoji-dl/IMPLEMENTATION_STATUS.md). I conteggi fotografano questa esecuzione; rileggere i report prima di riusarli.

## Esempio reale e prove visive

`😀`: 512×512, 60 fps, 179 frame, 2,983333 s. Testi visibili: nessuno. Voce, musica ed effetti sonori: assenti per questa prova tecnica. Nessun MP4 ancora approvato o esportato.

![Remotion, frame 0](../library/reference-assets/telegram-emoji-lottie/previews/remotion-frame-0.png)

![HyperFrames, frame 89 a 00:01.483](../library/reference-assets/telegram-emoji-lottie/previews/hyperframes-frame-89.png)

![HyperFrames, frame 178 a 00:02.967](../library/reference-assets/telegram-emoji-lottie/previews/hyperframes-frame-178.png)

Le immagini sono copie delle verifiche, non gli asset da usare nel montaggio. Nel video si usa il JSON vettoriale. Anteprima locale, finché il server è attivo: [HyperFrames](http://127.0.0.1:3003/#project/hyperframes). [Storyboard corrente](../../telegram-emoji-dl/output/storyboard.html).

## Stato e limiti

Gli stati `prototyped` sono conservativi: gli esempi standalone sono funzionanti e verificati, ma non c'è un elemento Lottie negli adapter MotionSpec né una produzione video approvata. Non marcarli `production_ready`.

Eseguiti: 10 test Python, 3 test TypeScript, typecheck, rendering statico Remotion, seek HyperFrames fuori ordine, check del runtime reale e cinque confronti pixel per pixel sul campione `😀`. Revisione indipendente delle immagini eseguita.

Non eseguiti: confronto con rlottie, visione integrale di ogni asset, revisione dei 108 avvisi, playback continuo/mobile e verifica MP4. Non confondere i test delle fixture sintetiche con quelli Telegram.

## Provenienza e diritti

Sorgenti ufficiali: [Telegram animated emojis](https://core.telegram.org/api/animated-emojis). Implementazione locale: [download.py](../../telegram-emoji-dl/download.py), [convert.py](../../telegram-emoji-dl/convert.py). Le animazioni appartengono a Telegram e agli autori; uso personale. Verificare i diritti per uso commerciale o pubblicazione. Non importare credenziali o sessioni nel vault.

## Collegamenti

### Aggiornamento 22 novembre 2026: recupero del documento mancante

Il dato 719/720 nella tabella del 21 novembre è uno storico. Il file `🤚` è stato recuperato da [saeedtahmtan/telemoji](https://github.com/saeedtahmtan/telemoji/blob/4f45fca016c71de9d2a9e15c07ae1fe3d8327a28/tgs/animated/U%2B1F91A_1.tgs), a commit fissato. Verificati gzip/CRC, JSON vettoriale e frame 0, 44 e 89 con lottie-web in Chrome: 512×512, 60 fps, 90 frame. I campioni 😀 e 🚀 della stessa repo danno JSON identici ai nostri download Telegram. Non è stato possibile confrontare i byte del documento 🤚 diretto; la provenienza del recupero è esplicitamente GitHub.

Il catalogo locale ora contiene **720/720 TGS validi e 720 JSON**, con **612 OK, 108 avvisi, 0 errori di caricamento/rendering e nessun asset vuoto**. I 108 avvisi e il consenso prima dell'MP4 restano aperti. Fonte, commit, SHA-256 e controlli: [github-recovery.json](../../telegram-emoji-dl/output/github-recovery.json). L'indice precedente è conservato; nessuno dei 719 file già disponibili è stato sostituito.

### REQUIRES
- [[lottie-deterministic-seek]]
- [[telegram-download-resilience]]

### RELATED_TO
- [[reusable-asset-templates]]
- [[render-quality-settings]]

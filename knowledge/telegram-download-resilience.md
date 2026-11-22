---
id: knowledge-telegram-download-resilience
slug: telegram-download-resilience
name: "Download Telegram riprendibile: timeout e scrittura atomica Windows"
category: asset-pipeline
type: knowledge
version: 1.0.0
source_type: local-implementation
related: ["telegram-emoji-lottie-pipeline"]
keywords: ["Telegram", "download", "riprendere", "WinError 5", "PermissionError", "FloodWait", "timeout", "gzip", "CRC", "retry", "resumable", "atomic write", "4 KiB"]
tags: [telegram, python, windows, resilience]
updated: 2026-11-22
---
# Download Telegram riprendibile: timeout e scrittura atomica Windows

## Ricerca · riprendere download Telegram WinError 5 PermissionError FloodWait timeout gzip CRC resumable retry atomic write Windows

## Problema osservato

Una prima esecuzione si è interrotta durante la sostituzione di `index.json.tmp` con `index.json`: `PermissionError: [WinError 5] Accesso negato`. L'indice non era in sola lettura; il processo ha lasciato 387 TGS validi. Il responsabile preciso del blocco Windows non è stato identificato: non attribuirlo a un antivirus senza prova.

Indipendentemente dal blocco locale, Telegram restituiva timeout su un documento. I due errori richiedono trattamenti separati: un retry del filesystem non risolve un timeout del server.

## Comportamento implementato

1. Scrivere i JSON in un temporaneo univoco nella stessa cartella, chiuderlo e sostituire atomicamente il file finale.
2. Su `PermissionError`, riprovare fino a otto volte con attese brevi crescenti. Se il problema persiste, conservare sia il file precedente sia il temporaneo con i nuovi dati.
3. Saltare un TGS esistente solo dopo aver letto integralmente il gzip, CRC incluso. Non fidarsi della sola esistenza del file o della dimensione non nulla.
4. Scaricare su `.part`, validare e rinominare dopo il completamento. Conservare i file corrotti precedenti con un suffisso diagnostico.
5. Su `FloodWaitError`, attendere il numero di secondi richiesto da Telegram. Non usare download concorrenti per aggirare il limite.
6. Su timeout, disconnessione, errori server o tentativi RPC interni esauriti, effettuare al massimo quattro tentativi esterni con attese crescenti.
7. Se il trasferimento standard fallisce per un errore temporaneo, provare due trasferimenti a blocchi da 4 KiB tramite la stessa API Telethon. Non cambiare fonte e non estrarre cookie.
8. Registrare il singolo documento fallito e proseguire con gli altri. Il riepilogo deve distinguere attesi, presenti e falliti; un catalogo incompleto resta incompleto.

Sorgenti: [common.py](../../telegram-emoji-dl/common.py), [download.py](../../telegram-emoji-dl/download.py), [test_pipeline.py](../../telegram-emoji-dl/tests/test_pipeline.py).

## Esito e limiti

La ripresa ha completato 719 TGS validi senza nuovi arresti su `WinError 5`. Il documento `🤚` continua a fallire per timeout Telegram anche con blocchi piccoli. Il fallback è quindi verificato nei test simulati, ma non ha recuperato questo documento reale: non presentarlo come soluzione garantita ai problemi server.

Aggiornamento del 22 novembre: il documento è stato recuperato separatamente da un mirror GitHub, dopo controllo gzip/JSON e tre frame Chrome. Questo non è un successo del retry Telethon e non prova che il timeout del server sia risolto. Il catalogo locale ora ha tutti i 720 documenti; la provenienza distinta è registrata in [github-recovery.json](../../telegram-emoji-dl/output/github-recovery.json). Vedi [[telegram-emoji-lottie-pipeline]] per dettagli e fonte a commit fissato.

Test offline: blocco transitorio, blocco persistente con conservazione di vecchi/nuovi dati, collisioni di nomi, CRC e gzip troncato, conversione che continua dopo errori, skip senza nuovo download, FloodWait simulato, retry temporanei limitati e trasferimento a piccoli blocchi. Le prove non autorizzano la condivisione delle sessioni.

## Ripresa operativa

```powershell
cd "C:\Users\William Casotto\AI Video Editor\telegram-emoji-dl"
./.venv/Scripts/python.exe download.py
```

Usare la sessione locale già autorizzata. Non aggiungere `--login` a un comando automatico; se occorre riautenticarsi, William inserisce personalmente i dati nel terminale. Non copiare nel vault credenziali, `.env`, sessioni o codici. I file temporanei a zero byte non sono asset completati: vanno segnalati o rimossi dopo la fine del trasferimento, senza cancellare originali validi.

## Collegamenti

### RELATED_TO
- [[telegram-emoji-lottie-pipeline]]

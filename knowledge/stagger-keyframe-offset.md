---
id: knowledge-stagger-keyframe-offset
slug: stagger-keyframe-offset
name: "Sfasamento dei keyframe tra elementi simili"
category: knowledge
type: knowledge
keywords: ["sfasamento","dei","keyframe","tra","elementi","simili","stagger","offset"]
fonte: bart-vfx
frequenza: 14
generated_by: genera-conoscenza
updated: 2026-11-20
---
# Sfasamento dei keyframe tra elementi simili

## Ricerca · sfasamento dei keyframe tra elementi simili stagger offset principio regola

> Principio ricavato da 14 video di bart-vfx (15 passaggi in cui compare). Nota generata da `scripts/fonti/genera-conoscenza.mjs` a partire da `fonti/bart-vfx/catalogo.json`.

## Regola
Elementi simili non partono insieme: ogni livello, barra o gruppo è ritardato di 1-2 frame (4 frame tra gruppi), con l'intervallo che può restringersi progressivamente per accelerare il ritmo. Si copiano gli stessi keyframe e si sfasano (in AE 26 Ctrl+Alt+trascina). Varia anche la durata per forma (alcune veloci, altre lente) e l'ordine di comparsa. Evita il blocco rigido e crea un effetto a onda.

## Come si fa in After Effects (dalla fonte)
- Dopo aver impostato i keyframe, spostare ogni livello di un frame rispetto al precedente, ad esempio Drake di 1 frame e Kendrick di 2 frame
- Lasciare che il primo keyframe del movimento sia oltre il bordo del livello, per avere la scia con il motion blur
- Ripetere lo sfalsamento per ogni livello della sequenza
- Duplica il foglio 2 e ruotalo a sinistra e a destra con il tasto W
- Seleziona tutti i fogli, premi P e seleziona i quattro keyframe in basso
- Trascina i keyframe di un frame a destra; ripeti solo sul paper 3
- Sul testo applica un bounce preset che il parlato chiama MB04 Bouncy, con movimento allineato a quello dei fogli
- Selezionare i primi tre livelli, Ctrl+C e Ctrl+V per duplicarli
- Pre-compose (Ctrl+Shift+C) e rinominare la composizione bar one, bar two, e così via
- Cambiare il numero di testo in ogni copia
- Spostare la barra due verso il basso e allinearla con le frecce della tastiera
- Sfalsare l'animazione delle barre di tre frame

Valori citati: sfalsamento_frame_primo = 1 · sfalsamento_frame_secondo = 2 · sfasamento_frame = 2 · opacita_iniziale = 0 · sfasamento_spunta_frame = 1 · sfasamento_puntini_frame = 2 · sfasamento_frame_primo_gruppo = 2 · sfasamento_frame_secondo_gruppo = 4 · sfasamento_iniziale_frame = 2 · sfasamento_finale_frame = 1

## Fonti
- [Your Edits Look CHEAP? Watch This | After Effects](https://www.youtube.com/watch?v=6NzEuOXCS10&t=449s) (7:29–8:10)
- [Create Once. Reuse Forever. Folder Template for AE Projects](https://www.youtube.com/watch?v=8n2GSK9ZZLk&t=291s) (4:51–5:54)
- [Make Animated PC Menu](https://www.youtube.com/watch?v=BDXRuLqf1dk&t=112s) (1:52–2:46)
- [Your animations don't feel smooth? Watch This.](https://www.youtube.com/watch?v=DZ8wARtYT1A&t=931s) (15:31–15:52)
- [Slow It Down (3D Editing)](https://www.youtube.com/watch?v=H5rGPLmVjhs&t=292s) (4:52–5:12)
- [Every Editor Uses that Bounce Effect - You Should Too](https://www.youtube.com/watch?v=JgQrFKR6LGk&t=152s) (2:32–2:53)
- [I made PlayStation AD and showed you how](https://www.youtube.com/watch?v=KIwWPYDEMsc&t=276s) (4:36–5:25)
- [I made PlayStation AD and showed you how](https://www.youtube.com/watch?v=KIwWPYDEMsc&t=816s) (13:36–13:58)
- [Use Opacity to Grab Attention](https://www.youtube.com/watch?v=L_YIgP-JrAE&t=59s) (0:59–1:49)
- [Create Epic Smooth Animations That Grab Attention](https://www.youtube.com/watch?v=LgWP29N54e0&t=92s) (1:32–1:54)
- [These Minimalistic Animations Take Over Instagram! | After Effects Tutorial](https://www.youtube.com/watch?v=WD1fG3W21Ps&t=299s) (4:59–6:33)
- [Watch Me Edit with New After Effects BETA (much faster)](https://www.youtube.com/watch?v=_x-8yElZwkY&t=380s) (6:20–7:02)
- … altre 3 in `fonti/bart-vfx/catalogo.json`

## Collegamenti
- [[bart-vfx]]
- [[easing-curves]]


## Teoria e fonti (23/11/2026)
- Anche l'intervallo tra gli elementi può avere la sua curva di easing: con un'estensione di distribuzione (Plug and Play, citata da Jake Bartlett) lo sfasamento tra 10 livelli è spalmato su 20 frame tra il primo e l'ultimo con una curva a S; con una linea retta gli sfasamenti sono uguali (video sugli strumenti, 11:15–12:39). Vale anche per lo sfasamento tra keyframe senza spostare i livelli.
- Sequencing come ordine di partenza (Figma Help) e timing come gerarchia nel tempo (Tuts+): vedi [[sequenza-e-gerarchia-nel-tempo]].
- Fonte: [Top Easing Tools for After Effects in 2023 (Jake Bartlett)](https://www.youtube.com/watch?v=IIBqi3K32c4&t=675s) (11:15–12:39).

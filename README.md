# SpaCorti

Prima versione di un sito dimostrativo per **Rustichella**, realizzata a novembre 2026.

Il progetto parte da un problema concreto: in produzione restano degli **archetti fuori misura**, pasta buona ma con una forma irregolare che le confezioni standard non accettano. SpaCorti mostra come separarli e pesarli, conferirli in formati da 250 g, 500 g e 1 kg, spiegare sulla confezione che la forma è irregolare ma la pasta è buona, e rendere la ricetta disponibile tramite QR senza app e senza connessione.

L'obiettivo non è dichiarare risolto lo spreco, ma rendere il problema **misurabile**: quanti chili ci sono, quante confezioni se ne possono fare e quanto resta fuori.

La demo funziona offline: quattro file in una cartella, nessuna libreria esterna e nessun servizio a pagamento.

## Funzionalità

- Pagina bilingue italiano / inglese, con traduzione completa dei testi
- Calcolatore di confezioni, avanzo e ricavo ipotetico a partire dai chili inseriti
- Confezione 3D girabile con pulsante o trascinamento, con etichetta bilingue su fronte e retro
- QR che apre la ricetta, ripetuto sul retro della confezione e nella sezione dedicata
- Ricetta illustrata in quattro passi, con spunte, barra di avanzamento e vista passo per passo
- Timer da 10 e 9 minuti con pausa e azzeramento
- Lettura vocale della ricetta e dei singoli passi, con scelta della voce e della lingua
- Accessibilità: link "salta al contenuto", menu attivo, indicatori di stato e rispetto di `prefers-reduced-motion`
- Barra di avanzamento della pagina e pulsante "torna su"

## File

| File | Contenuto |
|---|---|
| `index.html` | Struttura, testi, disegni SVG e QR della pagina |
| `index.css` | Colori, layout responsive, animazioni e rotazione 3D |
| `index.js` | Calcolatore, traduzioni, timer, lettura vocale e interazioni |
| `logo.webp` | Logo del progetto |

## Avvio

Apri `index.html` nel browser. Non serve installare nulla né collegarsi a internet.

## Team

Marinelli Diego, Piccoli Dennis, Braccio Alessandro — ITS Smart Academy.

## Nota

I numeri usati nella demo (20 kg al giorno come scenario di lavoro, 2 kg come campione reale) sono ipotesi di progetto e non dati aziendali confermati.

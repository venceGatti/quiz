# Quiz Interattivo Universitario

Piattaforma statica multi-materia (Reti di Telecomunicazioni: **476 domande**; PAJC: **200 domande**; corsi personali importabili in JSON) con supporto offline PWA (`sw.js`) e sincronizzazione opzionale via **GitHub Gist** (schema v3).

## Architettura

- **Zero dipendenze a runtime** (compatibile direttamente con GitHub Pages).
- `js/sanitize.js`: sanitizzazione HTML basata su allowlist tramite `DOMParser` (protezione XSS).
- `js/schema.js`: validazione rigorosa di corsi, domande, stato locale e payload cloud (Schema 7.3).
- `js/sync.js`: sincronizzazione GitHub Gist senza token nel codice sorgente, debounce 30s/max 120s/min 15s, `ETag`/`If-None-Match` (304), gestione `403`/`429` e tombstone v3 (`resetAt`, `closedSessions`).
- `js/app.js`: motore quiz, timer basato su timestamp, ricerca indicizzata con debounce, backup automatico su stato corrotto.

## Sicurezza & Configurazione Token Cloud

1. **Nessun token è presente nel codice sorgente.**
2. Crea su GitHub un Personal Access Token (*classic*) con **solo scope `gist`**.
3. Apri **☁️ Sincronizza & Telefono**, incolla il token nel campo dedicato e premi **Salva Token** (salvato solo nel `localStorage` del browser).
4. Il QR code trasferisce il token allo smartphone esclusivamente nel frammento `#` dell'URL (mai inviato ai server HTTP) e viene rimosso immediatamente dalla barra degli indirizzi.

## Avvio Locale

- **Windows:** esegui `avvia_quiz.bat` (usa `--lan` per esporre il sito statico sulla rete Wi-Fi, `--update` per eseguire il check upstream con conferma).
- **Manuale:** `python server.py` (ascolta solo su `127.0.0.1:8000` di default, whitelist rigorosa dei file statici).

## Test Automatici

```bash
npm test
pytest -v tests/test_python_tools.py
python scripts/lint_data.py
```

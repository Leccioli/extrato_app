# Extrato

A personal finance app that runs entirely on your device. There is no account, no server and no tracking.

**[Open the app](https://leccioli.github.io/extrato_app/)** (interface in Portuguese)

## What it does

- Tracks purchases, card bills by billing cycle, installments, fixed bills, income and goals
- Compares a card statement (PDF or CSV) with what you registered and shows what is missing on either side
- Forecasts upcoming cycles and shows when each installment plan ends
- Exports to Excel, and backs up and restores from a file
- Installs on your phone and works offline

## Privacy by design

Financial data is sensitive, so the app is built not to leak it:

- **Data stays in the browser**, on your device.
- **The page cannot make network requests.** A strict Content Security Policy sets `connect-src 'none'` and only allows scripts that match known hashes.
- **Statements are read locally.** If a PDF has a password, it is only used to open the file on your device.

One trade-off to know: if you clear the browser data, your records are gone. Back up often, and keep the backup file somewhere safe, because it contains your finances.

## Built with

HTML, CSS and JavaScript as a Progressive Web App, with PDF.js for reading statements. Claude wrote the code. I set the requirements, tested it and reported the bugs.

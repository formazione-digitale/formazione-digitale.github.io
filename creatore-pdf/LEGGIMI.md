# Creatore PDF a blocchi (V1.2)

Motore indipendente dai contenuti: si scelgono i blocchi, si riordinano, si dà un titolo,
si vede l'anteprima A4 e si salva il PDF con la stampa del browser.

## Uso
```html
<link rel="stylesheet" href="creatore-pdf/creatore-pdf.css">
<script src="creatore-pdf/creatore-pdf.js"></script>
<script>
CreatorePdf.apri({
  chiave: 'mio-progetto',          // nome con cui si ricordano scelta e ordine
  titolo: 'Scheda personale',
  intestazione: 'Crea il tuo PDF', // titolo della finestra (facoltativo)
  blocchi: [                       // un riquadro per blocco, una spunta per sezione
    { id: 'a', titolo: 'Primo argomento', opzionale: false,
      sezioni: [ { nome: 'Teoria', parti: [ { tipo: 'testo', testo: 'Ciao' } ] } ] }
  ]
});
</script>
```

## Tipi di parte
| tipo | campi |
|---|---|
| testo, nota, codice | `testo` |
| elenco | `voci: []` |
| tabella | `intestazione: []`, `righe: [[]]` |
| righe (spazio per scrivere) | `quante` |

Nuovo tipo: `CreatorePdf.registra('immagine', p => nodoDOM)`.

## Versioni
La versione è scritta nell’intestazione dei file. Dopo una modifica si aggiorna `?v=` nelle pagine, per scavalcare la cache del browser.

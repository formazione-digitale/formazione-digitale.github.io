/* Allinea la previsione con le stampe vere: una riga in più o in meno non fa risultare sbagliate le altre. V1.0 */
window.allinea = function (scritte, vere, giudizio) {
  const peso = (i, j) => ({ ok: 2, quasi: 1, ko: 0 })[giudizio(scritte[i], vere[j])];
  // punti[i][j] = miglior punteggio da scritte[i] e vere[j] in poi
  const punti = Array.from({ length: scritte.length + 1 }, () => new Array(vere.length + 1).fill(0));
  for (let i = scritte.length - 1; i >= 0; i--) {
    for (let j = vere.length - 1; j >= 0; j--) {
      const coppia = peso(i, j) ? peso(i, j) + punti[i + 1][j + 1] : 0;
      punti[i][j] = Math.max(coppia, punti[i + 1][j], punti[i][j + 1]);
    }
  }
  const righe = [];
  const sue = [], sueVere = [];
  // le righe senza corrispondenza si affiancano a due a due e risultano sbagliate
  const scarica = () => {
    for (let k = 0; k < Math.max(sue.length, sueVere.length); k++) righe.push([sue[k], sueVere[k], 'ko']);
    sue.length = sueVere.length = 0;
  };
  let i = 0, j = 0;
  while (i < scritte.length && j < vere.length) {
    if (peso(i, j) && punti[i][j] === peso(i, j) + punti[i + 1][j + 1]) {
      scarica();
      righe.push([scritte[i], vere[j], giudizio(scritte[i], vere[j])]);
      i++; j++;
    } else if (punti[i][j] === punti[i + 1][j]) sue.push(scritte[i++]);
    else sueVere.push(vere[j++]);
  }
  sue.push(...scritte.slice(i));
  sueVere.push(...vere.slice(j));
  scarica();
  return righe;
};

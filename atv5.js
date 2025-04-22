let somaNotas = 0;
let notasDigitadas = 0;

while (notasDigitadas < 5) {
  const nota = parseFloat(prompt(`Digite a ${notasDigitadas + 1}ª nota:`));

  if (isNaN(nota)) {
    console.log("Nota inválida, digite novamente.");
  } else {
    somaNotas += nota;
    notasDigitadas++;
  }
}

const media = somaNotas / 5;
console.log("A média das notas é:", media);
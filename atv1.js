const numero = parseInt(prompt("Digite um número:"));

if (isNaN(numero)) {
  console.log("Valor inválido. Digite um número.");
} else {
  for (let i = 1; i <= numero; i++) {
    console.log(i);
  }
}
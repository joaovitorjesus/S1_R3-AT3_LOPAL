const numero = parseInt(prompt("Digite um número para ver a tabuada:"));

if (isNaN(numero)) {
  console.log("Digite um número válido.");
} else {
  for (let i = 1; i <= 10; i++) {
    console.log(`${numero} x ${i} = ${numero * i}`);
  }
}
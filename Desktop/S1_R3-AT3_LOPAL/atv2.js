let soma = 0;
let contador = 0;

function pedirNumero() {
  if (contador < 10) {
    rl.question(`Digite o ${contador + 1}º número: `, (input) => {
      const numero = parseInt(input);

      if (isNaN(numero)) {
        console.log("Valor inválido.");
      } else {
        soma += numero;
        contador++;
      }
      pedirNumero(); // Repetir até completar 10 números
    });
  } else {
    console.log("Soma dos 10 números:", soma);
    exercicio3();
  }
}

pedirNumero();


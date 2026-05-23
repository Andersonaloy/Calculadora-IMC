const botao = document.getElementById("btnCalcular");

botao.addEventListener("click", () => {

  // Captura os valores dos inputs
  const peso = parseFloat(document.getElementById("peso").value);
  const altura = parseFloat(document.getElementById("altura").value);

  // Validação simples
  if (!peso || !altura) {
    alert("Preencha peso e altura corretamente!");
    return;
  }

  // Cálculo do IMC
  const imc = peso / (altura * altura);

  // Exibe o valor do IMC
  document.getElementById("valorIMC").textContent =
    `Seu IMC: ${imc.toFixed(2)}`;

  // Classificação
  let classificacao = "";

  if (imc < 18.5) {
    classificacao = "Abaixo do peso";
  } else if (imc < 25) {
    classificacao = "Peso normal";
  } else if (imc < 30) {
    classificacao = "Sobrepeso";
  } else if (imc < 35) {
    classificacao = "Obesidade grau 1";
  } else if (imc < 40) {
    classificacao = "Obesidade grau 2";
  } else {
    classificacao = "Obesidade grau 3";
  }

  // Exibe a classificação
  document.getElementById("classificacao").textContent =
    `Classificação: ${classificacao}`;
});
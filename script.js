const btnEl = document.getElementById("btn");
const bmiInputEl = document.getElementById("resultado-imc");
const weightConditionEl = document.getElementById("condicao-peso");
const resetBtnEl = document.getElementById("reset-btn");


function calcularIMC() {
// Pega o valor digitado no campo de altura (em cm) e converte para metros
  const altura = document.getElementById("altura").value / 100;
// Pega o valor digitado no campo de peso (em kg)
  const peso = document.getElementById("peso").value;
// Calcula o IMC usando a fórmula: IMC = peso / (altura * altura)
  const imc = peso / (altura * altura);
  bmiInputEl.value = imc.toFixed(2); // arredonda para 2 casas decimais

  if (imc < 18.5) {
    weightConditionEl.innerText = "Abaixo do peso";
  } else if (imc >= 18.5 && imc <= 24.9) {
    weightConditionEl.innerText = "Peso normal";
  } else if (imc >= 25 && imc <= 29.9) {
    weightConditionEl.innerText = "Sobrepeso";
  } else if (imc >= 30) {
    weightConditionEl.innerText = "Obesidade";
  }
}


function resetarFormulario() {
  document.getElementById("altura").value = "";
  document.getElementById("peso").value = "";
  bmiInputEl.value = "";
  weightConditionEl.innerText = "";

}

    

btnEl.addEventListener("click", calcularIMC);

resetBtnEl.addEventListener("click", resetarFormulario);
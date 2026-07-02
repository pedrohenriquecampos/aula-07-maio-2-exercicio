let peso = Number(prompt("Digite o peso:"));
let altura = Number(prompt("Digite a altura:"));

let imc = peso / (altura * altura);

if (imc < 18.5) {
    alert("está abaixo do peso.");
} else if (imc < 25) {
    alert("o peso está normal.");
} else if (imc < 30) {
    alert("está com sobrepeso.");
} else {
    alert("está obeso.");
}
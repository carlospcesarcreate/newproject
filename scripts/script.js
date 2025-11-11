// Abre um prompt pedindo o nome da pessoa
const nome = prompt("Qual é o seu nome?");

// Pega o elemento <h1 id="titulo">
const titulo = document.getElementById("titulo");

// Se o usuário digitou algo no prompt...
if (nome) {
    // ...altera o texto do título para dar boas-vindas
    titulo.textContent = "Bem-vindo(a), " + nome + "!";
}

// Pega o formulário de cálculo de média
const form = document.getElementById("form-media");

// Pega o elemento onde vamos mostrar o resultado
const resultado = document.getElementById("resultado");

// Adiciona um "ouvinte" para quando o formulário for enviado
form.addEventListener("submit", (event) => {
  event.preventDefault(); // impede que a página recarregue

  // Pega os valores digitados nos dois campos de nota e converte para número
  const n1 = Number(document.getElementById("nota1").value);
  const n2 = Number(document.getElementById("nota2").value);

  // Calcula a média
  const media = (n1 + n2) / 2;

  // Mostra a média no <h2 id="resultado"> com uma casa decimal
  resultado.textContent = "Resultado: " + media.toFixed(1);
});
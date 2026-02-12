const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = 220;
canvas.height = 200;

const keyboard = document.getElementById("keyboard");
const wordDisplay = document.getElementById("wordDisplay");
const hintBox = document.getElementById("hintBox");

const endPanel = document.getElementById("endPanel");
const endMessage = document.getElementById("endMessage");
const finalWord = document.getElementById("finalWord");
const restartBtn = document.getElementById("restart");

const words = [
  { word: "ACUTANGULO", hint: "Todos os ângulos são menores que 90°." },
  { word: "EQUILATERO", hint: "Três lados iguais e três ângulos de 60°." },
  { word: "ESCALENO", hint: "Todos os lados e ângulos diferentes." },
  { word: "ISOSCELES", hint: "Possui dois lados iguais e dois ângulos iguais." },
  { word: "OBTUSANGULO", hint: "Possui um ângulo maior que 90°." },
  { word: "RETANGULO", hint: "Tem um ângulo exatamente de 90°." },
  { word: "SIMETRIA", hint: "Quando as partes de um elemento dividido no meio são iguais."},
  { word: "ALGORITMO", hint: "Sequência lógica de instruções." }
];

let chosenWord = "";
let displayedWord = [];
let mistakes = 0;

const maxMistakes = 6;

/* FORCA FIXA */
function drawGallows() {
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(20, 180);
  ctx.lineTo(180, 180);

  ctx.moveTo(60, 180);
  ctx.lineTo(60, 20);

  ctx.moveTo(60, 20);
  ctx.lineTo(140, 20);

  ctx.moveTo(140, 20);
  ctx.lineTo(140, 40);

  ctx.stroke();
}

/* PARTES */
const bodyParts = [
  () => {
    ctx.beginPath();
    ctx.arc(140, 55, 12, 0, Math.PI * 2);
    ctx.stroke();
  },
  () => {
    ctx.beginPath();
    ctx.moveTo(140, 67);
    ctx.lineTo(140, 110);
    ctx.stroke();
  },
  () => {
    ctx.beginPath();
    ctx.moveTo(140, 75);
    ctx.lineTo(120, 95);
    ctx.stroke();
  },
  () => {
    ctx.beginPath();
    ctx.moveTo(140, 75);
    ctx.lineTo(160, 95);
    ctx.stroke();
  },
  () => {
    ctx.beginPath();
    ctx.moveTo(140, 110);
    ctx.lineTo(120, 140);
    ctx.stroke();
  },
  () => {
    ctx.beginPath();
    ctx.moveTo(140, 110);
    ctx.lineTo(160, 140);
    ctx.stroke();
  }
];

/* INICIAR */
function startGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawGallows();

  endPanel.classList.add("hidden");

  mistakes = 0;

  const random = words[Math.floor(Math.random() * words.length)];
  chosenWord = random.word;

  hintBox.textContent = "DICA: " + random.hint;

  displayedWord = Array(chosenWord.length).fill("_");

  renderWord();
  createKeyboard();
}

/* MOSTRAR */
function renderWord() {
  wordDisplay.textContent = displayedWord.join(" ");
}

/* TECLADO */
function createKeyboard() {
  keyboard.innerHTML = "";

  for (let i = 65; i <= 90; i++) {
    const btn = document.createElement("button");
    btn.textContent = String.fromCharCode(i);

    btn.onclick = () => guessLetter(btn.textContent, btn);

    keyboard.appendChild(btn);
  }
}

/* CHUTE */
function guessLetter(letter, btn) {
  btn.disabled = true;

  if (chosenWord.includes(letter)) {
    [...chosenWord].forEach((l, i) => {
      if (l === letter) displayedWord[i] = letter;
    });
  } else {
    bodyParts[mistakes]();
    mistakes++;
  }

  renderWord();
  checkGame();
}

/* FIM */
function checkGame() {
  if (!displayedWord.includes("_")) {
    showEnd(true);
  }

  if (mistakes >= maxMistakes) {
    showEnd(false);
  }
}

function showEnd(win) {
  endPanel.classList.remove("hidden");

  if (win) {
    endMessage.textContent = "VOCÊ VENCEU!";
  } else {
    endMessage.textContent = "GAME OVER";
    finalWord.textContent = "Palavra: " + chosenWord;
  }
}

/* REINICIAR */
restartBtn.addEventListener("click", startGame);

startGame();
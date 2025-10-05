const letters = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "ñ",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];

const timeEl = document.getElementById("time");
const scoreEl = document.getElementById("score");
const targetEl = document.getElementById("target");
const messageEl = document.getElementById("message");
const historyEl = document.getElementById("history");
const startBtn = document.getElementById("start");
const restartBtn = document.getElementById("restart");
const keyboardButtons = Array.from(document.querySelectorAll(".keyboard button"));

const state = {
  score: 0,
  time: 30,
  playing: false,
  currentLetter: null,
  timerId: null,
};

function randomLetter() {
  return letters[Math.floor(Math.random() * letters.length)];
}

function setTarget(letter) {
  state.currentLetter = letter;
  targetEl.textContent = letter.toUpperCase();
  keyboardButtons.forEach((btn) => {
    const value = btn.dataset.key;
    btn.classList.toggle("active", value === letter);
    btn.classList.remove("success", "error");
  });
}

function updateStatus() {
  timeEl.textContent = String(state.time);
  scoreEl.textContent = String(state.score);
}

function addHistoryEntry(letter, pressed, correct) {
  const item = document.createElement("li");
  item.classList.add(correct ? "correct" : "incorrect");
  const status = correct ? "✅ Correcto" : "❌ Incorrecto";
  item.innerHTML = `<span>${status}</span><span>${pressed.toUpperCase()} → ${letter.toUpperCase()}</span>`;
  historyEl.prepend(item);
  if (historyEl.childNodes.length > 20) {
    historyEl.removeChild(historyEl.lastChild);
  }
}

function handleCorrectKey(button) {
  state.score += 1;
  updateStatus();
  messageEl.textContent = "¡Bien hecho! Sigue así.";
  if (button) {
    button.classList.add("success");
  }
  setTimeout(() => button?.classList.remove("success"), 350);
}

function handleIncorrectKey(button) {
  messageEl.textContent = "Ups, esa no era la letra. Intenta de nuevo.";
  if (button) {
    button.classList.add("error");
    setTimeout(() => button.classList.remove("error"), 400);
  }
}

function handleKeyPress(input) {
  if (!state.playing || !state.currentLetter) return;
  const pressed = input.toLowerCase();
  const button = keyboardButtons.find((btn) => btn.dataset.key === pressed);

  if (!letters.includes(pressed)) return;

  const isCorrect = pressed === state.currentLetter;
  addHistoryEntry(state.currentLetter, pressed, isCorrect);

  if (isCorrect) {
    handleCorrectKey(button);
    setTarget(randomLetter());
  } else {
    handleIncorrectKey(button);
  }
}

function tick() {
  if (state.time <= 0) {
    stopGame();
    return;
  }
  state.time -= 1;
  updateStatus();
  if (state.time === 0) {
    stopGame();
  }
}

function startTimer() {
  state.timerId = setInterval(tick, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function startGame() {
  state.score = 0;
  state.time = 30;
  state.playing = true;
  messageEl.textContent = "¡Partida en marcha! Mantén el ritmo.";
  historyEl.innerHTML = "";
  updateStatus();
  setTarget(randomLetter());
  startBtn.disabled = true;
  restartBtn.disabled = false;
  startTimer();
}

function stopGame() {
  state.playing = false;
  stopTimer();
  startBtn.disabled = false;
  restartBtn.disabled = false;
  keyboardButtons.forEach((btn) => btn.classList.remove("active"));
  targetEl.textContent = "—";
  messageEl.textContent = `Tiempo finalizado. Tu puntaje fue ${state.score}.`;
}

function restartGame() {
  stopTimer();
  state.playing = false;
  startGame();
}

startBtn.addEventListener("click", () => {
  if (!state.playing) {
    startGame();
  }
});

restartBtn.addEventListener("click", () => {
  restartGame();
});

document.addEventListener("keydown", (event) => {
  handleKeyPress(event.key);
});

keyboardButtons.forEach((button) => {
  button.addEventListener("click", () => {
    handleKeyPress(button.dataset.key);
  });
});

updateStatus();

const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");
const formTime = document.getElementById("formTime");
const timerElement = document.getElementById("timer");
const timerInput = document.getElementById("timerInsert");
const submitButton = document.getElementById("submit");
const progressBar = document.getElementById("progress");

//-------- VARIÁVEIS GLOBAIS -------------------------------------

let intervalo;
let fullTime = 0;
let inicialTime = 0;

//-------- FUNÇÕES -------------------------------------

//-------- USUARIO DEFINE O TEMPO  ---------------------

formTime.addEventListener("submit", (e) => {
  e.preventDefault();

  const minutos = parseInt(timerInput.value, 10);

  if (isNaN(minutos) || minutos <= 0) {
    alert("Digite um valor válido de minutos.");
    return;
  }

  fullTime = minutos * 60;
  inicialTime = fullTime;

  updateTime();
  timerInput.value = "";

  // Desabilita input e botão "Definir"
  timerInput.disabled = true;
  submitButton.disabled = true;
});

//-------- ATUALIZAÇÃO DO TEMPO -----------------------

function updateTime() {
  if (!fullTime || fullTime <= 0) {
    timerElement.innerText = "--:--";
    updateProgress(0);
    return;
  }

  let minute = Math.floor(fullTime / 60);
  let second = fullTime % 60;

  timerElement.innerText = `${minute.toString().padStart(2, "0")}:${second
    .toString()
    .padStart(2, "0")}`;

  // Animação "pulse" no número
  if (fullTime <= 50) {
    timerElement.classList.add("updated");
    setTimeout(() => timerElement.classList.remove("updated"), 150);
  }
  // Atualiza barra de progresso
  updateProgress(fullTime / inicialTime);
}

//-------- PORCENTAGEM DA BARRA -----------------------

function updateProgress(percent) {
  progressBar.style.transform = `scaleX(${percent})`;
}

//-------- STARTAR O TIME -----------------------------

function startTime() {
  if (!inicialTime || inicialTime <= 0) {
    alert("Defina um tempo antes de iniciar.");
    return;
  }

  clearInterval(intervalo);
  intervalo = setInterval(() => {
    fullTime--;
    updateTime();

    if (fullTime <= 0) {
      clearInterval(intervalo);
      alert("Tempo finalizado!");
      fullTime = inicialTime;
      updateTime();
    }
  }, 1000);
}

//-------- PAUSAR O TIME -----------------------------

function stopTime() {
  clearInterval(intervalo);
}

//-------- RESETAR O TIME -----------------------------

function resetTime() {
  clearInterval(intervalo);
  fullTime = inicialTime;
  updateTime();

  // Reabilita input e botão "Definir"
  timerInput.disabled = false;
  submitButton.disabled = false;

  // Resetar barra de progresso
  updateProgress(1);
}

startButton.addEventListener("click", startTime);
stopButton.addEventListener("click", stopTime);
resetButton.addEventListener("click", resetTime);

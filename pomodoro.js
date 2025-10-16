const bells = new Audio("./pom.wav");
const startBtn = document.querySelector(".btn-start");
const minutesDiv = document.querySelector(".minutes");
const secondsDiv = document.querySelector(".seconds");

let myInterval;
let isRunning = false;
let isSession = true;
let totalSeconds = 25 * 60;

function updateDisplay() {
  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;
  minutesDiv.textContent = String(minutesLeft).padStart(2, "0");
  secondsDiv.textContent = String(secondsLeft).padStart(2, "0");
}

function startTimer() {
  if (!isRunning) {
    isRunning = true;
    startBtn.textContent = "stop";

    myInterval = setInterval(() => {
      totalSeconds--;
      updateDisplay();

      if (totalSeconds <= 0) {
        clearInterval(myInterval);
        bells.play();

        if (isSession) {
          isSession = false;
          totalSeconds = 5 * 60;
          startBtn.textContent = "stop";
          startTimer();
        } else {
          resetTimer();
        }
      }
    }, 1000);
  } else {
    stopTimer();
  }
}

function stopTimer() {
  clearInterval(myInterval);
  isRunning = false;
  startBtn.textContent = isSession ? "reset" : "skip";
}

function resetTimer() {
  clearInterval(myInterval);
  isRunning = false;
  isSession = true;
  totalSeconds = 25 * 60;
  updateDisplay();
  startBtn.textContent = "start";
}

function skipBreak() {
  clearInterval(myInterval);
  isRunning = false;
  isSession = true;
  totalSeconds = 25 * 60;
  updateDisplay();
  startBtn.textContent = "start";
}

startBtn.addEventListener("click", () => {
  const currentLabel = startBtn.textContent.toLowerCase();
  if (currentLabel === "start") startTimer();
  else if (currentLabel === "stop") stopTimer();
  else if (currentLabel === "reset") resetTimer();
  else if (currentLabel === "skip") skipBreak();
});

updateDisplay();
let startTime = 0;
let elapsed = 0;
let timerInterval = null;

document.getElementById("startBtn").addEventListener("click", start);
document.getElementById("stopBtn").addEventListener("click", stop);
document.getElementById("resetBtn").addEventListener("click", reset);

function start() {
  if (timerInterval) return; 
  startTime = Date.now() - elapsed;
  timerInterval = setInterval(update, 10);
}

function stop() {
  clearInterval(timerInterval);
  timerInterval = null;
  elapsed = Date.now() - startTime;
}

function reset() {
  clearInterval(timerInterval);
  elapsed = 0;
  timerInterval = null;
  document.getElementById("display").textContent = "0:00:000";
}

function update() {
  const time = Date.now() - startTime;

  const ms = time % 1000;
  const sec = Math.floor(time / 1000) % 60;
  const min = Math.floor(time / 60000);

  document.getElementById("display").textContent =
    `${min}:${sec.toString().padStart(2, "0")}.${ms.toString().padStart(3, "0")}`;
}

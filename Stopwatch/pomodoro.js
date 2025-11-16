const WORK_TIME = 25;
const BREAK_TIME = 5;

let isWork = true;
let isRunning = false;

let remainingSeconds = WORK_TIME * 60

let timerId = null;

function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = sec % 60;
    return String(minutes).padStart(2, '0') + ":" + String(seconds).padStart(2, '0');
}

function updateDisplay() {
    document.getElementById("time").textContent = formatTime(remainingSeconds);
    document.getElementById("phase").textContent = isWork ? "Work" : "Break";
}

function startTimer() {
    if (isRunning) return;
    isRunning = true;

    timerId = setInterval(() => {
        remainingSeconds--;

        if (remainingSeconds <= 0) {
            clearInterval(timerId);
            isRunning = false;

            isWork = !isWork;
            remainingSeconds = (isWork ? WORK_TIME : BREAK_TIME) * 60;

            alert(isWork
                ? "Break over, back to work!"
                : "Work end, time for break!"
            );

            updateDisplay();
        } else {
            updateDisplay();
        }
    }, 1000);
}

function pauseTimer() {
    clearInterval(timerId);
    isRunning = false;
}

function resetTimer() {
    pauseTimer();
    isWork = true;
    remainingSeconds = WORK_TIME * 60;
    updateDisplay();
}

document.getElementById("start").onclick = startTimer;
document.getElementById("pause").onclick = pauseTimer;
document.getElementById("reset").onclick = resetTimer;

updateDisplay();
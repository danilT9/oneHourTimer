// Task 1
const timer = document.getElementById("timer");
let minutes = 60
timer.textContent = minutes;
const id = setInterval(() => {
    if (minutes === 0) {
        alert("Час вийшов");
        clearInterval(id);
    };
    if (minutes === 30) {
        alert("Залишилося менше половини часу");
    };
    minutes--;
    timer.textContent = minutes;
}, 60000);


// Task 2
const secondsTimer = document.getElementById("seconds-timer");
const startBtn = document.getElementById("start");
let startButtonStatus = false;
startBtn.classList.remove("enable");
let time = 30;
secondsTimer.textContent = time;
function startSecondsTimer() {
    time = 30;
    startButtonStatus = false;
    startBtn.remove("enable");
    const id2 = setInterval(() => {
        if (time <= 10 && time >= 9.9) {
            let r1 = Math.random() * 255;
            let r2 = Math.random() * 255;
            let r3 = Math.random() * 255;
            secondsTimer.style.color = `rgb(${r1},${r2},${r3})`;
        };
        if (time <= 0) {
            time = 0;
            startButtonStatus = true;
            startBtn.classList.add("enable");
            clearInterval(id2);
        }
        time -= 0.01;
        secondsTimer.textContent = time;
    }, 10);
}
startSecondsTimer();
startBtn.addEventListener("click", e => {
    e.preventDefault();
    if (startButtonStatus) {
        startSecondsTimer();
    }
})
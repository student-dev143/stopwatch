let timerDisplay = document.querySelector(".timerDisplay")
let stopBtn = document.getElementById("stopBtn")
let startBtn = document.getElementById("startBtn")
let resetBtn = document.getElementById("resetBtn")

let elapsed = 0;
let startTimestamp = 0;

let timerId = null;

function pad(n) {
    return n < 10 ? `0${n}` : `${n}`;
}

function render(totalMs) {
    let totalCs = Math.floor(totalMs / 10);
    let minsec = totalCs % 100;
    let sec = Math.floor(totalCs / 100) % 60;
    let mint = Math.floor(totalCs / 6000);

    timerDisplay.innerText = `${pad(mint)} : ${pad(sec)} : ${pad(minsec)}`;
}

function tick() {
    render(elapsed + (Date.now() - startTimestamp));
}

startBtn.addEventListener('click', function(){
    if (timerId !== null) {
        return;
    }
    startTimestamp = Date.now();
    timerId = setInterval(tick, 10);
    startBtn.disabled = true;
})
stopBtn.addEventListener('click', function(){
    if (timerId === null) {
        return;
    }
    elapsed += Date.now() - startTimestamp;
    clearInterval(timerId);
    timerId = null;
    startBtn.disabled = false;
})
resetBtn.addEventListener('click', function(){
    clearInterval(timerId);
    timerId = null;
    elapsed = 0;
    startTimestamp = 0;
    render(0);
    startBtn.disabled = false;
})










let timerDisplay = document.querySelector(".timerDisplay")
let stopBtn = document.getElementById("stopBtn")
let startBtn = document.getElementById("startBtn")
let resetBtn = document.getElementById("resetBtn")

let minsec = 0
let sec = 0;
let mint = 0;

let timerId = null;
startBtn.addEventListener('click', function(){
    if(timerId !== null){
      clearInterval(timerId)
    }
 timerId = setInterval(startTimer,10)
})
stopBtn.addEventListener('click', function(){
      clearInterval(timerId)
})
resetBtn.addEventListener('click', function(){
   clearInterval(timerId)
   timerDisplay.innerText = `00 : 00 : 00`
   minsec = sec = mint = 0;
   
})


function startTimer(){
    minsec++
    if(minsec == 100){
        minsec = 0
        sec++
        if( sec == 60){
           sec = 0 
           mint++
        }

    }
    let minsecString = minsec < 10 ? `0${minsec}`: minsec

    let secString = sec < 10 ? `0${sec}` : sec

    let mintString = mint < 10 ? `0${mint}` : mint
   
      timerDisplay.innerHTML = `${mintString} : ${secString}:${minsecString}`
}










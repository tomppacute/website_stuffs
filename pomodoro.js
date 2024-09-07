(function () {

    const workDurationInput = document.getElementById("work-duration");
    const restDurationInput = document.getElementById("rest-duration");
    const timerTime = document.getElementById("feh-timer-time");
    const fehBody = document.body;
    const startBtn = document.getElementById("start-btn");
    const pauseBtn = document.getElementById("pause-btn");

    let workDuration = parseInt(workDurationInput.value) * 60;
    let restDuration = parseInt(restDurationInput.value) * 60;
    let remainingTime = workDuration;
    let isPaused = true;
    let isWorking = true;
    let intervalId;
 
    startBtn.addEventListener("click", () => {
        isPaused = false;
     
        fehBody.classList.add('timer-running');
     
        if (isWorking) {
           fehBody.classList.remove('timer-paused');
        }
        else {
           fehBody.classList.add('rest-mode');
           fehBody.classList.remove('timer-paused');
        }
     
        if (!intervalId) {
           intervalId = setInterval(updateTimer, 1000);
        }
     });

    window.addEventListener("load", () => {
       fehBody.classList.add('page-loaded');
    }); 

    pauseBtn.addEventListener("click", () => {
        isPaused = true;
     
        fehBody.classList.remove('timer-running');
        fehBody.classList.add('timer-paused');
     
     });
     
})(); 

function updateTimer() {

    if (!isPaused) {
       remainingTime--;
 
       if (remainingTime <= 0) {
          isWorking = !isWorking;
          remainingTime = isWorking ? workDuration : restDuration;
 
          if(!isWorking) {
             fehBody.classList.add('rest-mode');
             fehBody.classList.remove('timer-running');
          } 
          else {
             fehBody.classList.remove('rest-mode');
             fehBody.classList.remove('timer-running'); 
          }
 
          isPaused = true;
          fehBody.classList.remove('timer-work-active');
       }
 
       updateProgress();
 
       console.log(remainingTime);
 
    }
 }


function updateProgress() {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
 
    const totalDuration = isWorking ? workDuration : restDuration;
    const dashOffset = circumference * remainingTime / totalDuration;
 
    circleProgress.style.strokeDashoffset = dashOffset;
    timerTime.textContent = formatTime(remainingTime);
}
 
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
}
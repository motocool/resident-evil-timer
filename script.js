let countdown;
let totalMilliseconds = 5 * 60 * 1000; // 5 minutes default
let remainingMilliseconds = totalMilliseconds;
let isRunning = false;
let lastTime = 0;

const timeDisplay = document.getElementById('time');
const statusDisplay = document.getElementById('status');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');

function updateDisplay() {
    const totalSeconds = Math.floor(remainingMilliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const centiseconds = Math.floor((remainingMilliseconds % 1000) / 10);
    
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');
    const formattedCentiseconds = centiseconds.toString().padStart(2, '0');
    
    timeDisplay.textContent = `${formattedMinutes}:${formattedSeconds}.${formattedCentiseconds}`;
    
    if (remainingMilliseconds <= 30000 && remainingMilliseconds > 0) { // last 30 seconds
        timeDisplay.classList.add('alert');
        statusDisplay.textContent = "CRITICAL LEVEL";
    } else if (remainingMilliseconds > 30000) {
        timeDisplay.classList.remove('alert');
    }
}

function startTimer() {
    if (isRunning || remainingMilliseconds <= 0) return;
    
    isRunning = true;
    statusDisplay.textContent = "SEQUENCE ACTIVE";
    startBtn.style.color = "#fff";
    startBtn.style.background = "var(--text-dim)";
    
    lastTime = Date.now();
    
    countdown = setInterval(() => {
        const currentTime = Date.now();
        const deltaTime = currentTime - lastTime;
        lastTime = currentTime;
        
        remainingMilliseconds -= deltaTime;
        
        if (remainingMilliseconds <= 0) {
            remainingMilliseconds = 0;
            clearInterval(countdown);
            isRunning = false;
            statusDisplay.textContent = "SEQUENCE COMPLETE - DETONATION";
            timeDisplay.classList.add('alert');
            startBtn.style.color = "";
            startBtn.style.background = "";
        }
        
        updateDisplay();
    }, 10);
}

function pauseTimer() {
    if (!isRunning) return;
    
    clearInterval(countdown);
    isRunning = false;
    statusDisplay.textContent = "SEQUENCE HALTED";
    startBtn.style.color = "";
    startBtn.style.background = "";
}

function resetTimer() {
    clearInterval(countdown);
    isRunning = false;
    remainingMilliseconds = totalMilliseconds;
    statusDisplay.textContent = "STANDBY";
    timeDisplay.classList.remove('alert');
    startBtn.style.color = "";
    startBtn.style.background = "";
    updateDisplay();
}

startBtn.addEventListener('click', startTimer);
pauseBtn.addEventListener('click', pauseTimer);
resetBtn.addEventListener('click', resetTimer);

// Initial display setup
updateDisplay();
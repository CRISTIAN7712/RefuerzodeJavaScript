const timeInput = document.getElementById('timeInput');
const startBtn = document.getElementById('startBtn');
const timerDisplay = document.getElementById('timerDisplay');
let interval;

startBtn.addEventListener('click', () => {
    clearInterval(interval);
    let seconds = parseInt(timeInput.value);
    if (isNaN(seconds) || seconds <= 0) {
        timerDisplay.textContent = "Ingrese un número válido";
        timerDisplay.classList.remove('finished');
        return;
    }

    timerDisplay.textContent = seconds;
    timerDisplay.classList.remove('finished');
    timerDisplay.style.color = 'inherit';

    interval = setInterval(() => {
        seconds--;
        if (seconds <= 0) {
            clearInterval(interval);
            timerDisplay.textContent = "¡Tiempo cumplido!";
            timerDisplay.classList.add('finished');
        } else {
            timerDisplay.textContent = seconds;
        }
    }, 1000);
});

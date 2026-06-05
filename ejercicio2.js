let count = 0;
const counterEl = document.getElementById('counter');
document.getElementById('btnInc').addEventListener('click', () => {
    count++;
    counterEl.textContent = count;
});
document.getElementById('btnDec').addEventListener('click', () => {
    count--;
    counterEl.textContent = count;
});
document.getElementById('btnRes').addEventListener('click', () => {
    count = 0;
    counterEl.textContent = count;
});

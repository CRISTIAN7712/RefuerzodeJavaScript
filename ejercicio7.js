const toggleBtn = document.getElementById('toggleBtn');
const body = document.body;

// Load preference
if (localStorage.getItem('darkMode') === 'true') {
    body.classList.add('dark-mode');
}

toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const isDark = body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
});

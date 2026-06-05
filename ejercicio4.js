const searchInput = document.getElementById('searchInput');
const items = document.querySelectorAll('#techList li');
searchInput.addEventListener('input', () => {
    const filter = searchInput.value.toLowerCase();
    items.forEach(item => {
        if (item.textContent.toLowerCase().includes(filter)) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
});

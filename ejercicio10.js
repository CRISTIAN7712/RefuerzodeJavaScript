const countries = ["España", "Estados Unidos", "México", "Argentina", "Colombia", "Chile", "Perú", "Ecuador", "Venezuela", "Brasil", "Portugal", "Francia", "Alemania", "Italia", "Reino Unido", "Japón", "China", "India", "Canadá", "Australia"];
const searchInput = document.getElementById('searchInput');
const suggestionsList = document.getElementById('suggestions');

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    suggestionsList.innerHTML = '';
    
    if (query.length === 0) {
        suggestionsList.style.display = 'none';
        return;
    }

    const filtered = countries.filter(c => c.toLowerCase().includes(query));
    
    if (filtered.length > 0) {
        filtered.forEach(country => {
            const li = document.createElement('li');
            li.textContent = country;
            li.addEventListener('click', () => {
                searchInput.value = country;
                suggestionsList.style.display = 'none';
            });
            suggestionsList.appendChild(li);
        });
        suggestionsList.style.display = 'block';
    } else {
        suggestionsList.style.display = 'none';
    }
});

// Hide suggestions when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        suggestionsList.style.display = 'none';
    }
});

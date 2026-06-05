const productList = document.getElementById('productList');
const items = productList.querySelectorAll('li');

// Load favorites
let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

function updateUI() {
    items.forEach(item => {
        const id = item.getAttribute('data-id');
        if (favorites.includes(id)) {
            item.classList.add('favorited');
            item.querySelector('button').textContent = 'En Favoritos';
        } else {
            item.classList.remove('favorited');
            item.querySelector('button').textContent = 'Añadir a Favoritos';
        }
    });
}

updateUI();

productList.addEventListener('click', (e) => {
    if (e.target.classList.contains('fav-btn')) {
        const li = e.target.parentElement;
        const id = li.getAttribute('data-id');
        
        if (favorites.includes(id)) {
            favorites = favorites.filter(fav => fav !== id);
        } else {
            favorites.push(id);
        }
        
        localStorage.setItem('favorites', JSON.stringify(favorites));
        updateUI();
    }
});

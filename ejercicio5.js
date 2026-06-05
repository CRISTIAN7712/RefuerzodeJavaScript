const mainImg = document.getElementById('mainImg');
const thumbContainer = document.getElementById('thumbContainer');
thumbContainer.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG') {
        mainImg.src = e.target.getAttribute('data-full');
    }
});

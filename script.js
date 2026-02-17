const apiKey = 'DEMO_KEY';
const btnSearch = document.getElementById('btn-search');
const btnSave = document.getElementById('btn-save');
const dateInput = document.getElementById('date-input');
const imageDisplay = document.getElementById('image-display');
const favoritesList = document.getElementById('favorites-list');

// Load today's image on start
window.onload = () => {
    const today = new Date().toISOString().split('T')[0];
    fetchData(today);
    updateFavoritesUI();
};

btnSearch.addEventListener('click', () => {
    if (dateInput.value) fetchData(dateInput.value);
});

btnSave.addEventListener('click', () => {
    const date = dateInput.value || new Date().toISOString().split('T')[0];
    let favs = JSON.parse(localStorage.getItem('nasaFavs')) || [];
    if (!favs.includes(date)) {
        favs.push(date);
        localStorage.setItem('nasaFavs', JSON.stringify(favs));
        updateFavoritesUI();
    }
});

async function fetchData(date) {
    try {
        const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`);
        const data = await res.json();
        imageDisplay.innerHTML = `<img src="${data.url}" style="max-width:100%; border-radius:8px;">`;
        document.getElementById('title').textContent = data.title;
        document.getElementById('description').textContent = data.explanation;
    } catch (err) {
        console.error("Fetch error", err);
    }
}

function updateFavoritesUI() {
    let favs = JSON.parse(localStorage.getItem('nasaFavs')) || [];
    favoritesList.innerHTML = favs.map(d => `<li style="cursor:pointer; padding:5px; border-bottom:1px solid #ccc">${d}</li>`).join('');
    Array.from(favoritesList.children).forEach((li, i) => {
        li.onclick = () => fetchData(favs[i]);
    });
}
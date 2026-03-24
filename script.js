const apiKey = 'DEMO_KEY';
const btnSearch = document.getElementById('btn-search');
const btnSave = document.getElementById('btn-save');
const dateInput = document.getElementById('date-input');
const imageDisplay = document.getElementById('image-display');
const favoritesList = document.getElementById('favorites-list');

// Initial Load
window.addEventListener('DOMContentLoaded', () => {
    updateFavoritesUI();
});

btnSearch.addEventListener('click', () => {
    if (dateInput.value) fetchData(dateInput.value);
});

btnSave.addEventListener('click', () => {
    const date = dateInput.value;
    if (!date) return;
    
    let favs = JSON.parse(localStorage.getItem('nasaFavs')) || [];
    if (!favs.includes(date)) {
        favs.push(date);
        localStorage.setItem('nasaFavs', JSON.stringify(favs));
        updateFavoritesUI();
    }
});

async function fetchData(date) {
    try {
        const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`);
        const data = await response.json();
        
        // Fix: Check media type to handle videos (like the Comet ATLAS one)
        if (data.media_type === 'video') {
            imageDisplay.innerHTML = `
                <iframe src="${data.url}" 
                        frameborder="0" 
                        allowfullscreen 
                        style="width:100%; height:400px; border-radius:8px;">
                </iframe>`;
        } else {
            imageDisplay.innerHTML = `<img src="${data.url}" alt="${data.title}" style="width:100%; border-radius:8px;">`;
        }

        document.getElementById('title').textContent = data.title;
        document.getElementById('description').textContent = data.explanation;
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}

function updateFavoritesUI() {
    const favs = JSON.parse(localStorage.getItem('nasaFavs')) || [];
    favoritesList.innerHTML = favs.map(d => `<li class="fav-item" data-date="${d}">${d}</li>`).join('');

    document.querySelectorAll('.fav-item').forEach(item => {
        item.addEventListener('click', () => {
            const selectedDate = item.getAttribute('data-date');
            dateInput.value = selectedDate;
            fetchData(selectedDate);
        });
    });
}
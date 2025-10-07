document.addEventListener('DOMContentLoaded', () => {
    // --- SONG DATABASE ---
    // Add your songs here. 
    // category must be one of: 'bhajan', 'tandav', 'aarti', 'meditative'
    const songs = [
        {
            title: 'Shri Shiv Tandav Stotram',
            category: 'tandav',
            image: 'images/tandav.jpg', // Path to your image
            source: 'music/tandav.mp3'   // Path to your song file
        },
        {
            title: 'Om Namah Shivay',
            category: 'meditative',
            image: 'images/meditate.jpg',
            source: 'music/om-namah-shivay.mp3'
        },
        {
            title: 'Jai Shiv Omkara',
            category: 'aarti',
            image: 'images/aarti.jpg',
            source: 'music/jai-shiv-omkara.mp3'
        },
        {
            title: 'Mera Bhola Hai Bhandari',
            category: 'bhajan',
            image: 'images/bhola.jpg',
            source: 'music/mera-bhola.mp3'
        },
        {
            title: 'Namo Namo Shankara',
            category: 'bhajan',
            image: 'images/namo-namo.jpg',
            source: 'music/namo-namo.mp3'
        },
        {
            title: 'Mahamrityunjay Mantra',
            category: 'meditative',
            image: 'images/mantra.jpg',
            source: 'music/mahamrityunjay.mp3'
        }
    ];

    const gallery = document.getElementById('song-gallery');
    const filterButtons = document.querySelectorAll('#filter-buttons .btn');

    // --- Function to display songs ---
    const displaySongs = (songList) => {
        gallery.innerHTML = ''; // Clear the gallery first
        songList.forEach(song => {
            const card = document.createElement('div');
            card.classList.add('song-card');
            card.setAttribute('data-category', song.category); // Set category for filtering

            card.innerHTML = `
                <img src="${song.image}" alt="${song.title}">
                <div class="song-info">
                    <p class="song-title">${song.title}</p>
                    <audio controls src="${song.source}"></audio>
                </div>
            `;
            gallery.appendChild(card);
        });
    };

    // --- Filtering Logic ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Manage active button style
            document.querySelector('.btn.active').classList.remove('active');
            button.classList.add('active');

            const category = button.getAttribute('data-category');
            const songCards = document.querySelectorAll('.song-card');

            songCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // --- Initial display of all songs ---
    displaySongs(songs);
});

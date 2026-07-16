const daftarVideo = [
    {
        title: 'Embed 1',
        url: 'https://www.eporner.com/embed/pslifXTIYEo/',
        thumbnail: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 2',
        url: 'https://www.eporner.com/embed/9pzoiZR9Xck/',
        thumbnail: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 3',
        url: 'https://www.eporner.com/embed/J17YhRVtTNZ/',
        thumbnail: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 4',
        url: 'https://www.eporner.com/embed/w0MyqkT3Xd0/',
        thumbnail: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 5',
        url: 'https://www.eporner.com/embed/m7Q6PP2iTsQ/',
        thumbnail: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 6',
        url: 'https://www.eporner.com/embed/oF1q8xOnQlE/',
        thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 7',
        url: 'https://www.eporner.com/embed/xYHhVHb4EU3/',
        thumbnail: 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=300&q=80'
    },
    {
        title: 'Embed 8',
        url: 'https://www.eporner.com/embed/b9rnH1lwVkn/',
        thumbnail: 'https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=300&q=80'
    }
];

const videoGrid = document.getElementById('videoGrid');
const videoPlayer = document.getElementById('videoPlayer');
const videoTitle = document.getElementById('videoTitle');

function muatDaftarVideo() {
    daftarVideo.forEach((video, index) => {
        const kartu = document.createElement('button');
        kartu.className = 'video-card';
        kartu.type = 'button';
        kartu.innerHTML = `
            <img src="${video.thumbnail}" alt="Thumbnail ${video.title}">
            <h4>${video.title}</h4>
        `;

        kartu.addEventListener('click', () => {
            pilihVideo(index);
        });

        videoGrid.appendChild(kartu);
    });
}

function pilihVideo(index) {
    const video = daftarVideo[index];

    document.querySelectorAll('.video-card').forEach((card, cardIndex) => {
        card.classList.toggle('active', cardIndex === index);
    });

    videoPlayer.src = video.url;
    videoTitle.textContent = video.title;
}

muatDaftarVideo();
pilihVideo(0);
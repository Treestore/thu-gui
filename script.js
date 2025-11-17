// Tuyết rơi
const snowContainer = document.getElementById('snow-container');
for (let i = 0; i < 100; i++) {
    const snow = document.createElement('div');
    snow.className = 'snowflake';
    snow.innerHTML = ['❄', '❅', '❆'][Math.floor(Math.random() * 3)];
    snow.style.left = Math.random() * 100 + 'vw';
    snow.style.animationDuration = Math.random() * 5 + 5 + 's';
    snow.style.animationDelay = Math.random() * 5 + 's';
    snow.style.opacity = Math.random() * 0.7 + 0.3;
    snow.style.fontSize = Math.random() * 15 + 10 + 'px';
    snowContainer.appendChild(snow);
}

// MỞ THIỆP + HIỆN NỘI DUNG MẶT SAU
const card = document.querySelector('.card');
card.addEventListener('click', () => {
    card.classList.toggle('open');

    if (card.classList.contains('open')) {
        // BẮT BUỘC trigger lại animation
        const backElements = card.querySelectorAll('.love-title, .message, .hearts, .sign');
        backElements.forEach(el => {
            el.style.animation = 'none';
            el.offsetHeight; // Trigger reflow
            el.style.animation = null;
        });

        playMusic();
    }
});

// Nhạc nền
const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
let isPlaying = false;

function playMusic() {
    if (!isPlaying) {
        music.play().catch(e => console.log('Autoplay blocked'));
        isPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
}

musicBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (isPlaying) {
        music.pause();
        isPlaying = false;
        musicBtn.classList.remove('playing');
        musicBtn.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        music.play();
        isPlaying = true;
        musicBtn.classList.add('playing');
        musicBtn.innerHTML = '<i class="fas fa-pause"></i>';
    }
});

// Tự động bật nhạc khi tương tác
document.body.addEventListener('click', () => {
    if (!isPlaying) playMusic();
}, { once: true });
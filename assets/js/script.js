// ===== COUNTDOWN TIMER =====
function updateCountdown() {
    const targetDate = new Date('2026-01-23T00:00:00').getTime();
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    } else {
        document.getElementById('days').textContent = '🎉';
        document.getElementById('hours').textContent = '🎂';
        document.getElementById('minutes').textContent = '🥳';
        document.getElementById('seconds').textContent = '🎊';
    }
}

// Update every second
setInterval(updateCountdown, 1000);
updateCountdown();

// ===== MUSIC TOGGLE =====
let isPlaying = false;
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');
const musicIcon = document.getElementById('musicIcon');
const musicText = document.getElementById('musicText');

function toggleMusic() {
    if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicIcon.textContent = '🔇';
        musicText.textContent = 'Nyalakan Musik';
    } else {
        bgMusic.play().catch(() => {
            console.log('Autoplay blocked, user needs to click again');
        });
        musicBtn.classList.add('playing');
        musicIcon.textContent = '🎵';
        musicText.textContent = 'Musik On!';
    }
    isPlaying = !isPlaying;
}

// Set volume
if (bgMusic) {
    bgMusic.volume = 0.5;
}

// ===== CONFETTI ANIMATION =====
const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const confettiPieces = [];
const colors = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#A855F7', '#EC4899', '#FFD700'];

class Confetti {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height - canvas.height;
        this.size = Math.random() * 10 + 5;
        this.speedY = Math.random() * 3 + 1;
        this.speedX = Math.random() * 2 - 1;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
    }

    update() {
        this.y += this.speedY;
        this.x += this.speedX;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height) {
            this.y = -this.size;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size / 2);
        ctx.restore();
    }
}

// Create confetti pieces
for (let i = 0; i < 100; i++) {
    confettiPieces.push(new Confetti());
}

function animateConfetti() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    confettiPieces.forEach(confetti => {
        confetti.update();
        confetti.draw();
    });

    requestAnimationFrame(animateConfetti);
}

animateConfetti();

// Handle window resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'all 0.6s ease-out';
    observer.observe(section);
});

// Fix hero section visibility
document.querySelector('.hero-section').style.opacity = '1';
document.querySelector('.hero-section').style.transform = 'none';

// ===== EASTER EGG - CLICK ON PRABOWO =====
document.querySelectorAll('img[src*="prabowo"]').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => {
        // Create floating text
        const text = document.createElement('div');
        text.textContent = ['GEMOY! 💃', 'JOGET DULU! 🕺', 'NASI UDUK~! 🍚', 'HADIR YA! 🎉', 'MANTAP! 👍'][Math.floor(Math.random() * 5)];
        text.style.cssText = `
            position: fixed;
            top: ${event.clientY - 50}px;
            left: ${event.clientX}px;
            font-family: 'Bangers', cursive;
            font-size: 2rem;
            color: #FFE66D;
            text-shadow: 2px 2px 0 #FF6B6B;
            pointer-events: none;
            z-index: 9999;
            animation: floatUp 1.5s ease-out forwards;
        `;
        document.body.appendChild(text);

        setTimeout(() => text.remove(), 1500);
    });
});

// Add CSS animation for easter egg
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        0% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        100% {
            opacity: 0;
            transform: translateY(-100px) scale(1.5);
        }
    }
`;
document.head.appendChild(style);

// ===== PLAY SOUND ON LOAD (Optional - commented out) =====
// You can uncomment this if you want to add party sound
/*
const audio = new Audio('assets/party-sound.mp3');
audio.volume = 0.3;
document.body.addEventListener('click', () => {
    audio.play().catch(() => {});
}, { once: true });
*/

console.log('🎂 Selamat Ulang Tahun Ega Ramzian! 🎉');
console.log('Made with ❤️ dan banyak meme Prabowo 🤣');

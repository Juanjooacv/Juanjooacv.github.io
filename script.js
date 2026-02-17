// Contador regresivo
function updateCountdown() {
    const weddingDate = new Date('April 04, 2026 17:30:00').getTime();
    const now = new Date().getTime();
    const timeLeft = weddingDate - now;

    if (timeLeft < 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        document.querySelector('.countdown .section-subtitle').textContent = "¡Hoy es el gran día!";
        return;
    }

    const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (daysEl.textContent !== days.toString().padStart(2, '0')) {
        daysEl.style.transform = 'scale(1.2)';
        setTimeout(() => daysEl.style.transform = 'scale(1)', 300);
    }
    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');

    adjustCountdownForMobile();
}

function adjustCountdownForMobile() {
    const container = document.querySelector('.countdown-container');
    const items = document.querySelectorAll('.countdown-item');
    if (window.innerWidth <= 992) {
        const containerWidth = container.offsetWidth;
        const itemsWidth = Array.from(items).reduce((total, item) => total + item.offsetWidth, 0);
        if (itemsWidth > containerWidth) {
            const scale = containerWidth / itemsWidth * 0.9;
            items.forEach(item => item.style.transform = `scale(${scale})`);
        } else {
            items.forEach(item => item.style.transform = 'scale(1)');
        }
    } else {
        items.forEach(item => item.style.transform = 'scale(1)');
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);
window.addEventListener('load', adjustCountdownForMobile);
window.addEventListener('resize', adjustCountdownForMobile);

// Animaciones al scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.detail-card, .timeline-content, .regalo-card-single, .rsvp-form, .drive-container, .location-header');
    elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.85) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
}

document.querySelectorAll('.detail-card, .timeline-content, .regalo-card-single, .rsvp-form, .drive-container, .location-header').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);

// RSVP con WhatsApp
function encodeForWhatsApp(text) {
    return encodeURIComponent(text).replace(/'/g, "%27").replace(/"/g, "%22");
}

document.getElementById('rsvpForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const guests = document.getElementById('guests').value;
    const attendance = document.querySelector('input[name="attendance"]:checked').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !guests || !attendance) {
        alert('Por favor completa todos los campos obligatorios.');
        return;
    }

    // CAMBIA ESTE NÚMERO POR EL TUYO (código de país + número, sin +)
    const phoneNumber = "8683697842";

    const messageText = `🎉 *Confirmación de Asistencia a la Boda de Mariela & Luis* 🎉\n\n👤 *Nombre:* ${name}\n👥 *Número de asistentes:* ${guests}\n✅ *Asistencia:* ${attendance}\n💌 *Mensaje:* ${message || 'Sin mensaje'}\n\n💖 ¡Gracias por confirmar!`;

    const whatsappURL = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeForWhatsApp(messageText)}`;
    window.open(whatsappURL, '_blank');

    const btn = document.querySelector('.submit-btn');
    btn.innerHTML = '<i class="fas fa-check"></i> Confirmado';
    btn.style.backgroundColor = '#d4af37';
    btn.disabled = true;
    setTimeout(() => {
        btn.innerHTML = 'Confirmar Asistencia';
        btn.style.backgroundColor = '';
        btn.disabled = false;
        document.getElementById('rsvpForm').reset();
    }, 3000);
});

// Música
const musicToggle = document.getElementById('musicToggle');
let isPlaying = false;
let audio = null;

function createAudio() {
    audio = new Audio('musica/cancion.mp3');
    audio.loop = true;
    audio.volume = 0.4;
    audio.addEventListener('error', () => {
        console.warn('No se pudo cargar la música, pero la invitación funciona igual.');
    });
}

musicToggle.addEventListener('click', () => {
    if (!audio) createAudio();
    if (isPlaying) {
        audio.pause();
        musicToggle.classList.remove('playing');
        musicToggle.innerHTML = '<i class="fas fa-music"></i>';
    } else {
        audio.play().catch(() => {});
        musicToggle.classList.add('playing');
        musicToggle.innerHTML = '<i class="fas fa-pause"></i>';
    }
    isPlaying = !isPlaying;
});

// Scroll suave
document.getElementById('scrollDown').addEventListener('click', () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
});

// Parallax suave
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) hero.style.transform = `translateY(${window.pageYOffset * 0.05}px)`;
});

// Efectos hover
document.querySelectorAll('.detail-card, .regalo-card-single').forEach(card => {
    card.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-10px) scale(1.02)'; });
    card.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0) scale(1)'; });
});

// Lightbox para la galería
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');
const closeBtn = document.querySelector('.lightbox-close');

document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', function() {
        const src = this.dataset.src;
        const alt = this.querySelector('img').alt;
        lightboxImg.src = src;
        lightboxCaption.textContent = alt;
        lightbox.style.display = 'block';
    });
});

closeBtn.addEventListener('click', () => {
    lightbox.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = 'none';
    }
});

// Efectos botones
document.querySelectorAll('.drive-btn, .directions-btn').forEach(btn => {
    btn.addEventListener('mouseenter', function() { this.style.transform = 'translateY(-5px) scale(1.05)'; });
    btn.addEventListener('mouseleave', function() { this.style.transform = 'translateY(0) scale(1)'; });
});

// Cambiar título al cambiar de pestaña
let originalTitle = document.title;
document.addEventListener('visibilitychange', () => {
    document.title = document.hidden ? "💍 ¡Vuelve a nuestra boda!" : originalTitle;
});

// Animaciones al cargar
window.addEventListener('load', () => {
    console.log("%c 💍 Mariela & Luis 💍", "color: #8B7355; font-size: 18px; font-family: 'Dancing Script', cursive;");
    document.querySelectorAll('.timeline-item').forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        }, 300 + i * 200);
    });

    document.querySelectorAll('.cloud-icon').forEach((icon, i) => {
        icon.style.opacity = '0';
        icon.style.transform = 'translateY(20px)';
        icon.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        setTimeout(() => {
            icon.style.opacity = '1';
            icon.style.transform = 'translateY(0)';
        }, 500 + i * 150);
    });
});
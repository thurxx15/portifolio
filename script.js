// Header sticky
window.addEventListener("scroll", () => {
    document.querySelector("header")
        .classList.toggle("sticky", window.scrollY > 40);
});

// Menu mobile
const mobileMenu = document.getElementById("mobile-menu");
const navList = document.querySelector(".nav-list");

mobileMenu.addEventListener("click", () => {
    navList.classList.toggle("active");
});

document.querySelectorAll(".nav-list a").forEach(link => {
    link.addEventListener("click", () => {
        navList.classList.remove("active");
    });
});

// Typing
const typingText = document.querySelector(".typing-text span");
const words = ["Full Stack", "Front-end", "Back-end", "de Software"];

let w = 0, c = 0, del = false;

function typeEffect() {
    let word = words[w];

    typingText.textContent = del
        ? word.substring(0, --c)
        : word.substring(0, ++c);

    let speed = del ? 80 : 120;

    if (!del && c === word.length) {
        speed = 1200;
        del = true;
    } else if (del && c === 0) {
        del = false;
        w = (w + 1) % words.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

document.addEventListener("DOMContentLoaded", typeEffect);

// Reveal scroll
const elements = document.querySelectorAll('.skill-card, .project-card, .about-text');

elements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = '0.5s';
});

window.addEventListener('scroll', () => {
    elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 80) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
});

// CANVAS OTIMIZADO
const canvas = document.getElementById('hero-canvas');
const ctx = canvas.getContext('2d');
const hero = document.querySelector('.hero');

let particles = [];
let mouse = { x: null, y: null, radius: 120 };

function resize() {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
}
resize();
window.addEventListener('resize', resize);

hero.addEventListener('mousemove', e => {
    const r = hero.getBoundingClientRect();
    mouse.x = e.clientX - r.left;
    mouse.y = e.clientY - r.top;
});

hero.addEventListener('mouseleave', () => {
    mouse.x = null;
    mouse.y = null;
});

class Particle {
    constructor(x, y, dx, dy, size) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.size = size;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = '#9d4edd';
        ctx.fill();
    }

    update() {
        if (this.x < 0 || this.x > canvas.width) this.dx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.dy *= -1;

        this.x += this.dx;
        this.y += this.dy;

        this.draw();
    }
}

function init() {
    particles = [];

    let count = Math.min(80, (canvas.width * canvas.height) / 9000);

    for (let i = 0; i < count; i++) {
        particles.push(new Particle(
            Math.random() * canvas.width,
            Math.random() * canvas.height,
            (Math.random() - 0.5) * 0.5,
            (Math.random() - 0.5) * 0.5,
            Math.random() * 2 + 1
        ));
    }
}

function connect() {
    let max = 120;

    for (let a = 0; a < particles.length; a++) {
        for (let b = a + 1; b < particles.length; b++) {

            let dx = particles[a].x - particles[b].x;
            let dy = particles[a].y - particles[b].y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < max) {
                ctx.strokeStyle = `rgba(157,78,221,${1 - dist / max})`;
                ctx.lineWidth = 0.7;

                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(particles[b].x, particles[b].y);
                ctx.stroke();
            }
        }

        if (mouse.x) {
            let dx = particles[a].x - mouse.x;
            let dy = particles[a].y - mouse.y;
            let dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < mouse.radius) {
                ctx.strokeStyle = `rgba(157,78,221,${1 - dist / mouse.radius})`;
                ctx.lineWidth = 1;

                ctx.beginPath();
                ctx.moveTo(particles[a].x, particles[a].y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.stroke();
            }
        }
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => p.update());
    connect();
}

init();
animate();

window.addEventListener('resize', () => {
    resize();
    init();
});